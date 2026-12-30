function selectBox(id, label, values, value, change = '') {
  return `<label>${esc(label)}<select id="${id}" onchange="${change}">${values.map(([v, name]) => `<option value="${v}" ${String(v) === String(value) ? 'selected' : ''}>${esc(name)}</option>`).join('')}</select></label>`
}
const optionsFor = (values) => values.map((v, i) => [i, v])
const subjectChoices = () => [['', 'All subjects'], ...optionsFor(courses.map((c) => c.name))]
function filters(prefix, f) {
  const topics = f.s === '' ? [] : courses[f.s].topics.map((t) => t.title)
  const action = prefix === 'daily' ? 'saveFilters()' : prefix === 'exam' ? 'examTopics()' : 'manage()'
  return (
    selectBox(prefix + 'S', 'Subject', subjectChoices(), f.s, action) +
    selectBox(
      prefix + 'T',
      'Chapter / topic',
      [['', 'All chapters'], ...optionsFor(topics)],
      f.t,
      prefix === 'daily' ? action : prefix === 'edit' ? 'manage()' : '',
    ) +
    (prefix === 'daily'
      ? selectBox('dailyD', 'Difficulty', [['', 'All difficulties'], ...optionsFor(levels)], f.d, action)
      : '')
  )
}
function filtered(f = profile.filter) {
  return Object.values(bank).filter(
    (q) =>
      (f.s === '' || q.s === +f.s) &&
      (f.t === '' || q.t === +f.t) &&
      (f.d == null || f.d === '' || q.d === +f.d),
  )
}
function saveFilters() {
  const s = field('dailyS')
  profile.filter = { s, t: s === profile.filter.s ? field('dailyT') : '', d: field('dailyD') }
  if (commit()) today()
}
function dailyButton() {
  const a = profile.sessions.adaptive
  return a
    ? btn('Resume · ' + a.k + ' / ' + a.ids.length, "resumeStudy('adaptive')", 'lime')
    : btn('Study Today →', "launch('today')", 'lime')
}
function studyHome() {
  const manual = 'manual' + courses.indexOf(course)
  const qs = filtered(),
    f = forecast({ ...M, now: Date.now() }, qs)
  const scope = profile.filter
  const name = scope.s === '' ? 'All subjects' : courses[scope.s].name
  const fast = Boolean(profile.opt.fastFlow)
  return `<section class="hero"><em>${esc(profiles()[user])} · Adaptive practice</em><h2>${f.due} due now · ${f.newCount} unseen</h2>
 <small>${esc(name)}${scope.t === '' ? '' : ' · Topic ' + (+scope.t + 1)}${scope.d === '' ? '' : ' · ' + levels[scope.d]}</small>${dailyButton()}
 <div class="row">${btn('⚡ 5-question sprint', "launch('sprint')", 'plain')}${btn(fast ? '⚡ Fast flow: ON' : '⚡ Fast flow: OFF', 'toggleFastFlow()', 'plain')}</div>
 <div class="row">${btn('Schedule & exams', 'today()', 'plain')}${btn('Settings', 'settings()', 'plain')}</div></section>
 <div class="grid">${btn('Concepts', 'dashboard()')}${btn('Confidence', 'analytics()')}${btn('Misconceptions', 'tracker()')}${btn('Search & ★ (' + starredIds().length + ')', 'searchPage()')}</div>
 ${btn('Study tools · exams, triage, match & insights', 'toolsPage()')}
 ${profile.triage?.queue?.length ? btn('Resume 48h triage · ' + profile.triage.queue.length + ' left', 'triagePage()', 'primary') : ''}
 ${profile.mock ? btn('Resume timed exam', 'examSetup()', 'primary') : ''}
 ${backupReminder()}
 ${profile.sessions[manual] ? btn('Resume manual quiz', "resumeStudy('" + manual + "')", 'primary') : ''}`
}
function launch(mode, index) {
  refresh()
  const exam = profile.exams[index],
    qs = filtered(exam || profile.filter)
  const days = exam ? examStats(M, qs, exam.date).days : Infinity
  if (days === 0) return today()
  begin(plan(M, qs, mode, days), mode)
}
function forecastText(m, qs) {
  const f = forecast(m, qs)
  return `<section class="card"><em>Review forecast</em><h2>${f.overdue} overdue · ${f.today} today</h2>
 <p>${f.tomorrow} tomorrow · ${f.week} next 7 days · ${f.month} next 30 days</p>
 <small>Future windows start tomorrow. Counts include each card’s next due date only.</small>
 <p>${f.due} due now including overdue · ${f.newCount} unseen</p>
 <p>Estimated recall · ${pct(f.recall)}</p><small>Mean FSRS retrievability for scheduled cards. This is a memory estimate, not an exam prediction.</small>
 ${Number.isFinite(f.next) ? '<p>Next review · ' + when(f.next) + '</p>' : ''}</section>`
}
function today() {
  refresh()
  const qs = filtered(),
    ids = plan(M, qs),
    u = usage(M),
    f = forecast(M, qs)
  show(
    'today',
    back +
      `<h1>Study Today</h1><section class="hero"><em>Daily goal · all subjects</em>
 <h2>${u.done} completed · goal ${profile.opt.length}</h2>
 <progress value="${Math.min(u.done, profile.opt.length)}" max="${profile.opt.length}"></progress>
 <p>${ids.length} ready · about ${Math.ceil(ids.length * 0.75)} min</p>
 <small>At 45 seconds each · ${u.newLeft} new and ${u.reviewLeft} reviews left under daily limits</small>
 ${dailyButton()}</section>
 ${filters('daily', profile.filter)}
 ${btn('Interleaved practice', "launch('interleave')")}${btn('Session length & settings', 'settings()')}
 ${forecastText(M, qs)}
 <p>Backlog after next plan · ${f.due - ids.filter((id) => M.cards[id] && +M.cards[id].due <= M.now).length} due</p>
 <small>Due reviews come first. Unscheduled practice has a one-day cooldown. Daily limits reset at local midnight.</small>
 ${btn('Timed exam simulation', 'examSetup()')}<h2>Exam preparation</h2>${profile.exams.map(examCard).join('')}
 <form onsubmit="addExam();return false"><label>Exam name<input id="examName" required maxlength="80"></label>
 <label>Exam date<input type="date" id="date" required min="${dateInput(Date.now())}"></label>
 ${filters('exam', { s: profile.filter.s, t: profile.filter.t })}<button class="primary">Add exam</button></form>`,
  )
}
function examTopics() {
  const s = field('examS')
  document.getElementById('examT').innerHTML =
    '<option value="">All chapters</option>' +
    (s === ''
      ? ''
      : courses[s].topics.map((t, i) => `<option value="${i}">${esc(t.title)}</option>`).join(''))
}
function addExam() {
  profile.exams.push({ name: field('examName'), date: field('date'), s: field('examS'), t: field('examT') })
  profile.exams.sort((a, b) => a.date.localeCompare(b.date))
  if (commit()) today()
}
function removeExam(i) {
  profile.exams.splice(i, 1)
  if (commit()) today()
}
function examCard(exam, i) {
  const qs = filtered(exam),
    x = examStats(M, qs, exam.date)
  return `<article class="card"><em>${exam.date} · ${x.days} days including today</em>
 <h2>${esc(exam.name)}</h2><small>${esc(exam.s === '' ? 'All subjects' : courses[exam.s].name)} · ${esc(exam.t === '' ? 'All chapters' : courses[exam.s].topics[exam.t].title)}</small>
 ${
   x.days
     ? `<p>${x.workload} unscheduled or due by exam · about ${Math.ceil(x.workload / x.days)} per day before repeats</p>
 <p>Estimated readiness · ${pct(x.readiness)}</p><small>Average of current recall and concept score per card. Unscheduled cards count as zero. Not a predicted grade.</small>
 <details><summary>${x.risks.length} topics below 70%</summary>${x.risks.map((name) => '<p>' + esc(name) + '</p>').join('')}</details>
 <p>Extra practice leaves future review dates intact. During the last three days the cooldown drops to 12 hours.</p>
 ${btn('Practice for exam', "launch('exam'," + i + ')', 'primary')}
 ${btn('48-hour exam triage', "startTriage('" + exam.s + "')")}`
     : 'Exam date passed'
 }
 ${btn('Remove', 'removeExam(' + i + ')', 'plain')}</article>`
}
const ranges = {
  length: ['Session length', 1, 500],
  retention: ['Desired retention (%)', 70, 97],
  newLimit: ['Daily new limit', 0, 1000],
  reviewLimit: ['Daily review limit', 0, 2000],
  variations: ['Distinct successes', 2, 20],
  days: ['Separate days and sessions', 2, 30],
  delay: ['Minimum span (days)', 1, 90],
  accuracy: ['Mastery threshold (%)', 70, 100],
  sample: ['Minimum analytics sample', 10, 100],
}
function setting(id) {
  const [label, min, max] = ranges[id]
  return `<label>${label}<input id="${id}" type="number" required min="${min}" max="${max}" value="${profile.opt[id]}"></label>`
}
function settings() {
  show(
    'settings',
    back +
      `<h1>Study settings</h1>
 ${selectBox('user', 'Local profile', optionsFor(profiles()), user, 'changeUser(this.value)')}
 <details><summary>Add a learner</summary><label>Name<input maxlength="40" id="name"></label>${btn('Create profile', 'newUser()')}<small>Profiles share this device. They are separate study records without passwords.</small></details>
 <form onsubmit="updateSettings();return false">
 ${setting('length')}<div class="grid ratings">${[10, 20, 30, 50].map((n) => `<button type="button" onclick="document.getElementById('length').value=${n}">${n}</button>`).join('')}</div>
 ${['retention', 'newLimit', 'reviewLimit'].map(setting).join('')}
 ${selectBox(
   'policy',
   'Confidence before feedback',
   ['Required', 'Optional', 'Disabled'].map((x) => [x, x]),
   profile.opt.confidence,
 )}
 <label><input type="checkbox" id="adapt" ${profile.opt.adapt !== false ? 'checked' : ''}> Adapt challenge to mastery and mistake reasons</label>
 <label><input type="checkbox" id="recall"  ${profile.opt.recall ? 'checked' : ''}> Recall before recognition</label>
 <label><input type="checkbox" id="fastFlow" ${profile.opt.fastFlow ? 'checked' : ''}> Fast flow (fewer taps · auto-accept suggested rating)</label>
 <label><input type="checkbox" id="autoRead" ${profile.opt.autoRead ? 'checked' : ''}> Read questions aloud automatically</label>
 <label><input type="checkbox" id="remind" ${profile.opt.remind ? 'checked' : ''}> Daily review notification (Android)</label>
 <label>Reminder time<input type="time" id="remindTime" value="${esc(profile.opt.remindTime || '20:00')}"></label>
 <p><small>Use number keys for choices, confidence and ratings. Enter confirms or advances. Disabled confidence restores immediate feedback.</small></p>
 <details><summary>Mastery and evidence thresholds</summary>${Object.keys(ranges).slice(4).map(setting).join('')}
 <p>Score uses 65% latest success per question and 35% success over the last ten attempts. Evidence scales this from 40% to 100% as distinct successes, sessions and days accumulate. Guesses, assisted answers and Again do not count as successful recalls.</p>
 <p>Mastered also needs successful application, delayed recall and two difficulties when available. Maintained requires another day and at least 14 days or twice the minimum span.</p></details>
 <button class="primary">Save settings</button></form>
 ${btn('Backup & restore', 'backups()')}
 ${btn('Manage question concepts', 'manage()')}`,
  )
}
function updateSettings() {
  for (const id of Object.keys(ranges)) profile.opt[id] = Number(field(id))
  profile.opt.confidence = field('policy')
  profile.opt.adapt = document.getElementById('adapt').checked
  profile.opt.recall = document.getElementById('recall').checked
  profile.opt.fastFlow = document.getElementById('fastFlow').checked
  profile.opt.autoRead = document.getElementById('autoRead').checked
  profile.opt.remind = document.getElementById('remind').checked
  profile.opt.remindTime = field('remindTime') || '20:00'
  if (commit()) {
    syncReminder()
    today()
  }
}
