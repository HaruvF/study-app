// Android provides an atomic compare-and-swap and an append-only event log.
// The localStorage fallback supports standalone web use and DOM tests.
let user, profile, log, bank, M
const BASE_COURSES = courses.length
function syncCustomCourses() {
  courses.length = BASE_COURSES
  for (const c of profile?.courses || [])
    courses.push({ name: c.name, topics: c.topics.map((t) => ({ title: t.title, items: [] })), custom: true })
}
const profiles = () => JSON.parse(localStorage.getItem('learnNames') || '["My profile"]')
const profilePrefix = () => (user === '0' ? '' : 'learner-' + user + '-')
const localCourse = (i) => profilePrefix() + 'studyV2-' + (i + 1)
function legacyEvents() {
  const events = []
  courses.forEach((_, s) => {
    const old = JSON.parse(localStorage.getItem(localCourse(s)) || '{}')
    const quizzes = [...(old.history || [])].reverse()
    if (old.active) quizzes.push(old.active)
    quizzes.forEach((a, i) =>
      a.answers.forEach((j, k) => {
        const num = a.ids[k],
          id = s + '.' + num,
          q = catalog[id]
        if (!q) return
        events.push({
          id,
          time: a.date || 0,
          sid: 'legacy-' + s + '-' + i,
          legacy: true,
          skip: j === null,
          answer: j === null ? '' : q.options[j < 0 ? -j : 0],
          ok: j === num,
          format: q.format,
          d: q.d,
        })
      }),
    )
  })
  events.sort((a, b) => (a.time || Infinity) - (b.time || Infinity))
  const seen = new Set()
  for (const e of events) {
    e.fresh = !seen.has(e.id)
    if (!e.skip) seen.add(e.id)
  }
  return events
}
function refresh(now = Date.now()) {
  syncCustomCourses()
  bank = {}
  for (const q of Object.values({ ...catalog, ...profile.custom }))
    bank[q.id] = { ...q, ...profile.tags[q.id] }
  M = model(bank, log, profile.opt, now)
}
function loadProfile() {
  user = localStorage.getItem('learner') || '0'
  const db = window.StudyDB
  const saved = JSON.parse(db ? db.profile(user) : localStorage.getItem('learn-' + user))
  profile = saved?.profile || {
    rev: 0,
    opt: { ...defaults },
    sessions: {},
    tags: {},
    exams: [],
    filter: { s: '', t: '', d: '' },
  }
  log = legacyEvents()
  if (db) {
    let after = 0
    while (after < profile.rev) {
      const page = JSON.parse(db.page(user, after, profile.rev))
      if (!page.length) break
      log.push(...page)
      after = page[page.length - 1].seq
    }
  } else log.push(...(saved?.events || []))
  log.sort((a, b) => a.time - b.time)
  refresh()
}
function commit(event) {
  const rev = profile.rev
  const rows = Array.isArray(event) ? event : event ? [event] : []
  profile.rev += Math.max(rows.length, 1)
  rows.forEach((row, i) => (row.seq = rev + i + 1))
  try {
    const db = window.StudyDB
    if (db) {
      if (
        Array.isArray(event)
          ? !db.batch(user, rev, JSON.stringify({ profile }), JSON.stringify(rows))
          : !db.commit(
              user,
              rev,
              JSON.stringify({ profile }),
              event?.token || '',
              event?.id || '',
              event?.time || 0,
              JSON.stringify(event || {}),
            )
      )
        throw Error('Stale revision')
    } else {
      const k = 'learn-' + user,
        old = JSON.parse(localStorage.getItem(k))
      if ((old?.profile.rev || 0) !== rev) throw Error('Stale revision')
      const events = old?.events || []
      events.push(...rows)
      localStorage.setItem(k, JSON.stringify({ profile, events }))
    }
  } catch (error) {
    loadProfile()
    show(
      'conflict',
      '<h2>Could not save this change</h2><p>Another window may have saved first, or storage may be full. Your last saved answers are intact.</p><button onclick="location.reload()">Reload saved progress</button>',
    )
    return false
  }
  if (event) {
    log.push(...rows)
    refresh()
  }
  return true
}
function changeUser(i) {
  localStorage.setItem('learner', String(i))
  loadProfile()
  openCourse(Number(localStorage.getItem(profilePrefix() + 'currentCourse') || 0))
}
function newUser() {
  const name = field('name').trim(),
    names = profiles()
  if (!name || names.includes(name)) return
  names.push(name)
  localStorage.setItem('learnNames', JSON.stringify(names))
  changeUser(names.length - 1)
}
// Fold immutable new records into the old course UI, leaving original history untouched.
function projection(s, old) {
  const quizzes = new Map()
  for (const e of log) {
    if (e.legacy || !bank[e.id] || bank[e.id].s !== s || e.id.includes('x')) continue
    const n = Number(e.id.split('.')[1])
    old.last[n] = e.skip ? 2 : +e.ok
    if (!e.manual) continue
    if (!quizzes.has(e.sid)) quizzes.set(e.sid, { sid: e.sid, ids: [], answers: [], t: e.topic })
    const a = quizzes.get(e.sid)
    a.ids.push(n)
    a.answers.push(e.skip ? null : e.ok ? n : -(e.picks[0] ?? 4))
    if (e.end) a.date = e.time
  }
  old.history.unshift(...[...quizzes.values()].filter((a) => a.date).reverse())
  return old
}
loadProfile()
