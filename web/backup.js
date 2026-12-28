let pendingRestore,
  backupBusy = false
function backupRecord(i, name) {
  const id = String(i),
    db = window.StudyDB
  const saved = JSON.parse(db ? db.profile(id) : localStorage.getItem('learn-' + id))
  const events = saved?.events || []
  if (db && saved) {
    let cursor = 0
    while (cursor < saved.profile.rev) {
      const page = JSON.parse(db.page(id, cursor, saved.profile.rev))
      if (!page.length) break
      events.push(...page)
      cursor = page.at(-1).seq
    }
  }
  const prefix = i ? 'learner-' + i + '-' : ''
  return {
    name,
    profile: saved?.profile,
    events,
    legacy: courses.map((_, s) => JSON.parse(localStorage.getItem(prefix + 'studyV2-' + (s + 1)) || 'null')),
    course: Number(localStorage.getItem(prefix + 'currentCourse') || 0),
  }
}
function backupJSON() {
  return JSON.stringify({
    schema: 'study-1.6',
    time: Date.now(),
    learners: profiles().map((name, i) => backupRecord(i, name)),
  })
}
function backupReminder() {
  if (!log.length && !profile.custom && !window.StudyFiles?.enabled()) return ''
  const last = Number(localStorage.lastBackup || 0)
  if (Date.now() - last < 7 * DAY) return ''
  if (
    window.StudyFiles?.enabled() &&
    !backupBusy &&
    Date.now() - Number(localStorage.backupTry || 0) > 3600000
  ) {
    localStorage.backupTry = Date.now()
    backupBusy = true
    window.StudyFiles.weekly(backupJSON())
  }
  return btn(last ? 'Weekly backup due' : 'Back up study progress', 'backups()', 'plain')
}
function backups(message = '') {
  const files = window.StudyFiles
  show(
    'backup',
    back +
      `<h1>Backup & restore</h1><p role="status">${esc(message)}</p>
 <p>One plain JSON file contains all local profiles, notes, custom questions, settings, sessions and review history. Keep it private.</p>
 <p>Last export · ${localStorage.lastBackup ? when(+localStorage.lastBackup) : 'None'}</p>
 ${btn('Export all profiles', 'exportStudy()', 'primary')}
 ${
   files
     ? btn(
         files.enabled() ? 'Disable weekly backups' : 'Choose weekly backup folder',
         files.enabled() ? 'StudyFiles.disable();backups()' : 'StudyFiles.choose()',
       ) +
       '<small>With a folder selected, the app saves a new dated file when you return home after seven days. Older files stay in the folder.</small>'
     : ''
 }
 <h2>Restore a backup</h2><p>Restore trusted files only. This adds separate profiles and keeps current data.</p>
 ${files ? btn('Choose file', 'StudyFiles.open()') : '<input type="file" accept=".json" onchange="this.files[0].text().then(previewRestore)">'}
 <div id="restore"></div>`,
  )
}
function exportStudy() {
  const raw = backupJSON()
  if (window.StudyFiles) return window.StudyFiles.save(raw)
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([raw], { type: 'application/json' }))
  a.download = 'Study-' + dateInput(Date.now()) + '.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  backupResult('saved')
}
function backupResult(status) {
  backupBusy = false
  if (status === 'loaded') return previewRestore(StudyFiles.read())
  if (status === 'folder') {
    backupBusy = true
    StudyFiles.weekly(backupJSON())
    return
  }
  if (['weekly', 'saved'].includes(status)) localStorage.lastBackup = Date.now()
  if (screen === 'backup')
    backups(
      {
        failed: 'File operation failed. Check folder permissions and file size.',
        saved: 'Backup exported.',
        weekly: 'Weekly backup saved.',
        cancelled: 'Cancelled.',
      }[status] || '',
    )
}
function requireValid(value) {
  if (!value) throw Error('Invalid backup')
}
function validateBackup(raw) {
  const data = JSON.parse(raw, (key, value) => {
    requireValid(!['__proto__', 'prototype', 'constructor'].includes(key))
    return value
  })
  requireValid(data.schema === 'study-1.6' && Array.isArray(data.learners) && data.learners.length)
  for (const record of data.learners) {
    const { name, profile: p, events, legacy, course } = record
    requireValid(
      typeof name === 'string' &&
        Number.isInteger(course) &&
        courses[course] &&
        Array.isArray(events) &&
        Array.isArray(legacy) &&
        legacy.length === courses.length,
    )
    for (const [s, old] of legacy.entries())
      if (old) {
        requireValid(Array.isArray(old.history) && old.last)
        for (const quiz of [...old.history, old.active].filter(Boolean)) {
          requireValid(
            Number.isInteger(quiz.t) &&
              quiz.ids.every((id) => Number.isInteger(id) && catalog[s + '.' + id]) &&
              quiz.answers.every((j) => j === null || Number.isInteger(j)),
          )
          if (quiz.options) requireValid(quiz.options.every((row) => row.every(Number.isInteger)))
        }
      }
    if (!p) {
      requireValid(!events.length)
      continue
    }
    requireValid(p.opt && p.tags && p.sessions && p.filter && Array.isArray(p.exams))
    const checkId = (id) => typeof id === 'string' && /^\d+\.[a-zA-Z0-9-]+$/.test(id)
    const safe = (v) => typeof v === 'string' && /^[a-zA-Z0-9-]+$/.test(v)
    requireValid(!p.weeklyGoal || (Number.isInteger(p.weeklyGoal) && p.weeklyGoal >= 1 && p.weeklyGoal <= 7))
    for (const [id, q] of Object.entries(p.custom || {}))
      requireValid(!catalog[id] && /^[0-4]\.x(ai|local)/.test(id) && id === q.id)
    for (const patch of Object.values(p.tags))
      requireValid(Object.keys(patch).every((k) => ['tags', 'format', 'd'].includes(k)))
    const qs = { ...catalog, ...p.custom }
    for (const [id, base] of Object.entries(qs)) {
      const q = (qs[id] = { ...base, ...p.tags[id] })
      requireValid(
        checkId(id) &&
          id === q.id &&
          Number.isInteger(q.s) &&
          Number.isInteger(q.t) &&
          courses[q.s]?.topics[q.t] &&
          formats.includes(q.format) &&
          Number.isInteger(q.d) &&
          levels[q.d] &&
          Array.isArray(q.tags) &&
          q.tags.length &&
          q.tags.every((x) => typeof x === 'string') &&
          typeof q.prompt === 'string' &&
          q.options.every((x) => typeof x === 'string') &&
          q.correct.length &&
          q.correct.every((i) => Number.isInteger(i) && q.options[i]),
      )
    }
    for (const [key, [, min, max]] of Object.entries(ranges))
      requireValid(Number.isInteger(p.opt[key]) && p.opt[key] >= min && p.opt[key] <= max)
    for (const f of [p.filter, ...p.exams]) {
      requireValid(
        (f.s === '' || (/^\d+$/.test(f.s) && courses[f.s])) &&
          (f.t === '' || (/^\d+$/.test(f.t) && courses[f.s]?.topics[f.t])),
      )
      if (f.date != null) requireValid(/^\d{4}-\d{2}-\d{2}$/.test(f.date) && typeof f.name === 'string')
    }
    for (const a of Object.values(p.sessions)) {
      requireValid(
        Array.isArray(a.ids) &&
          typeof a.step.text === 'string' &&
          a.step.order.every((i) => typeof qs[a.ids[a.k]].options[i] === 'string'),
      )

      requireValid(
        safe(a.sid) &&
          Number.isInteger(a.k) &&
          a.ids[a.k] &&
          a.ids.every((id) => checkId(id) && qs[id]) &&
          a.step.order.every(Number.isInteger) &&
          a.step.picks.every(Number.isInteger) &&
          Number.isInteger(a.topic),
      )
    }
    if (p.mock)
      requireValid(
        Number.isFinite(p.mock.until) &&
          Array.isArray(p.mock.rows) &&
          safe(p.mock.sid) &&
          Number.isInteger(p.mock.k) &&
          p.mock.rows[p.mock.k] &&
          p.mock.rows.every(
            (r) =>
              checkId(r.id) && qs[r.id] && r.order.every(Number.isInteger) && r.out.every(Number.isInteger),
          ),
      )
    const tokens = new Set()
    for (const e of events) {
      requireValid(
        safe(e.sid) &&
          safe(e.token) &&
          !tokens.has(e.token) &&
          Number.isFinite(e.time) &&
          checkId(e.id) &&
          qs[e.id] &&
          formats.includes(e.format) &&
          Number.isInteger(e.d) &&
          (!e.manual || Number.isInteger(e.topic)) &&
          (!e.reason || Number.isInteger(e.reason)) &&
          typeof e.answer === 'string',
      )
      requireValid(
        e.picks.every(Number.isInteger) &&
          (!e.out || e.out.every(Number.isInteger)) &&
          (!e.ms || Number.isFinite(e.ms)) &&
          (!e.card ||
            (Number.isFinite(Date.parse(e.card.due)) && Number.isFinite(Date.parse(e.card.last_review)))),
      )
      tokens.add(e.token)
    }
    model(qs, events, p.opt, Date.now())
  }
  return data
}
function previewRestore(raw) {
  pendingRestore = null
  try {
    const data = validateBackup(raw)
    pendingRestore = data
    backups()
    document.getElementById('restore').innerHTML =
      '<p>' +
      esc(when(data.time)) +
      ' · ' +
      data.learners.length +
      ' profiles · ' +
      data.learners.reduce((n, x) => n + x.events.length, 0) +
      ' review records</p>' +
      btn('Restore as new profiles', 'restoreBackup()', 'primary')
  } catch {
    backups('Cannot restore this file. Check that it is a valid Study v1.6 backup.')
  }
}
function restoreBackup() {
  if (!pendingRestore) return
  const names = profiles(),
    first = names.length
  try {
    for (const { name, profile: p, events, legacy, course } of pendingRestore.learners) {
      const id = String(names.length),
        prefix = 'learner-' + id + '-'
      if (p) {
        p.rev = Math.max(1, events.length)
        events.forEach((e, i) => (e.seq = i + 1))
        if (window.StudyDB)
          requireValid(StudyDB.batch(id, 0, JSON.stringify({ profile: p }), JSON.stringify(events)))
        else localStorage.setItem('learn-' + id, JSON.stringify({ profile: p, events }))
      }
      legacy.forEach((old, i) => {
        if (old) localStorage.setItem(prefix + 'studyV2-' + (i + 1), JSON.stringify(old))
      })
      localStorage.setItem(prefix + 'currentCourse', course)
      names.push(name + ' · restored ' + id)
      localStorage.setItem('learnNames', JSON.stringify(names))
    }
    pendingRestore = null
    changeUser(first)
    backups('Restored. Switch profiles in Settings.')
  } catch {
    backups('Restore incomplete. Check free space. Existing profiles are unchanged.')
  }
}
