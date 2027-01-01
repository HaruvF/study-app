const { JSDOM } = require('jsdom'),
  fs = require('fs'),
  assert = require('node:assert/strict')
function browser(data = {}, db) {
  const w = new JSDOM('<main></main>', { url: 'https://study.test', runScripts: 'dangerously' }).window
  w.scrollTo = () => {}
  w.confirm = () => true
  w.StudyDB = db
  Object.assign(w.localStorage, data)
  w.addEventListener('error', (e) => {
    throw e.error
  })
  for (const [, n] of fs.readFileSync('web/index.html', 'utf8').matchAll(/src="(.+?)"/g)) {
    let s = w.document.createElement('script')
    s.textContent = fs.readFileSync('web/' + n, 'utf8')
    w.document.body.append(s)
  }
  return w
}
let w = browser(),
  run = (s) => w.eval(s),
  text = () => w.document.querySelector('main').textContent
assert.match(text(), /Study Today/)
w.today()
w.launch('today')
assert.equal(run('running().ids.length'), 30)
w.solution()
w.finishStep(false)
assert.equal(run('Object.values(M.recall)[0]'), 1)
w.returnHome()
w.dashboard()
w.analytics()
w.tracker()
w.manage()
w.settings()
const one = (id) => w.begin([id], 'target')
const step = () => run('running().step')
const click = (selector) => w.document.querySelector(selector).click()
const tomorrow = 24 * 3600000,
  base = Date.parse('2026-02-01T10:00:00Z')
const clock = (n) => {
  w.Date.now = () => base + n * tomorrow
  w.refresh()
}
w = browser()
clock(0)
assert.equal(run('Object.values(bank).filter(q=>!q.tags.length).length'), 0)
assert.equal(run('log.length'), 0)
w.document.querySelector('button.lime').click()
assert.equal(run('running().mode'), 'today')
assert.equal(run('new Set(running().ids).size'), 30)
w.returnHome()
run("profile.opt.confidence='Required'")
one('2.x1')
w.pick(1)
assert(!text().includes('Correct answer'))
w.judge(0)
assert.equal(step().revealed, false)
w.document.dispatchEvent(new w.KeyboardEvent('keydown', { key: '4' }))
assert.equal(step().rating, 1)
assert.match(text(), /Potential misconception/)
w = browser({ ...w.localStorage })
clock(0)
w.resumeStudy('adaptive')
assert.equal(step().rating, 1)
w.finishStep(false)
w.finishStep(false)
assert.equal(run('log.length'), 1)
assert.equal(run('M.issues.size'), 1)
assert.equal(run('M.cards["2.x1"].reps'), 1)
assert.equal(run('plan(M,[bank["2.x1"]]).length'), 0)
clock(1)
assert.equal(run('forecast(M,[bank["2.x1"]]).overdue'), 1)
assert.equal(run('plan(M,[bank["2.x2"],bank["2.x1"]])[0]'), '2.x1')
one('2.x1')
w.pick(1)
w.judge(3)
w.finishStep(false)
assert.equal(run('[...M.pairs.values()][0].count'), 2)
w.tracker()
assert.match(text(), /Negative punishment vs Negative reinforcement/)
function respond(id, index, conf) {
  one(id)
  w.pick(index)
  w.judge(conf)
  w.finishStep(false)
}
respond('2.x1', 0, 3)
assert.equal(run('[...M.issues.values()][0].status'), 'Reviewing')
clock(2)
respond('2.x4', 0, 3)
assert.equal(run('[...M.issues.values()][0].status'), 'Improving')
clock(3)
respond('2.105', 0, 4)
assert.equal(run('[...M.issues.values()][0].status'), 'Resolved')
assert.equal(run('log.at(-1).chosen'), 3)
clock(4)
one('2.105')
w.pick(0)
w.judge(4)
assert.equal(step().rating, 4)
w.rate(3)
w.finishStep(false)
assert.equal(run('log.at(-1).rating'), 3)
assert.equal(run('log.at(-1).suggestion'), 4)
one('2.x8')
w.pick(0)
w.pick(3)
w.pick(2)
w.pick(5)
w.lockStep()
w.judge(1)
assert.equal(step().rating, 2)
assert.equal(step().ok, true)
w.finishStep(false)
assert(!run('exact(bank["2.x8"],[0,2,3,4])'))
one('2.x10')
w.draft(' central executive. ')
w.lockFree()
w.judge(3)
assert.equal(step().ok, true)
w.finishStep(false)
one('2.x12')
w.draft('Removing the buzzer increases buckling.')
w.lockFree()
w.judge(3)
assert.equal(step().ok, undefined)
w.selfMark(true)
w.finishStep(false)
run("profile.opt.confidence='Disabled';profile.opt.recall=true")
one('2.x2')
assert(!w.document.querySelector('.choice'))
w.draft('test')
w.revealChoices()
w.assisted(true)
w.pick(1)
assert.equal(step().rating, 1)
assert.equal(step().ok, true)
w.finishStep(false)
assert.equal(run('log.at(-1).notes'), 'test')
w.dashboard()
w.conceptPage(0)
w.analytics()
w.tracker()
w.archive()
w.settings()
w.document.getElementById('name').value = 'Other'
w.newUser()
assert.equal(run('log.length'), 0)
assert.equal(run('M.issues.size'), 0)
w.changeUser(0)
assert(run('log.length') > 0)
w.manage()
w.document.getElementById('names').value = 'One, Two'
w.document.querySelectorAll('.assignment input')[0].checked = true
w.document.querySelectorAll('.assignment input')[1].checked = true
w.assign()
assert.equal(run('bank["0.0"].tags.join()'), 'One,Two')
assert.equal(run('bank["0.1"].tags.join()'), 'One,Two')
console.log(
  'Confidence, formats, overrides, due dates, recovery, pairs, resolution, profiles and bulk edits passed',
)
w = browser({
  'studyV2-1': JSON.stringify({
    last: { 0: 1, 1: 0 },
    history: [
      { ids: [0], answers: [0], date: base + tomorrow, t: 0 },
      { ids: [1], answers: [-1], date: base, t: 0 },
    ],
    active: {
      ids: [1, 2],
      options: [
        [1, -1, -2, -3],
        [2, -1, -2, -3],
      ],
      answers: [1],
      t: 0,
      pick: null,
    },
  }),
})
assert.equal(run('log[0].id'), '0.1')
assert.equal(run('Object.keys(M.cards).length'), 0)
assert.equal(run('M.attempted.size'), 2)
w.quiz()
w.selectAnswer(2)
w.answer(false)
assert.equal(JSON.parse(w.localStorage['studyV2-1']).history.length, 3)
w.returnHome()
w.start(0, 10)
for (let i = 0; i < 10; i++) {
  w.pick(0)
  w.judge(3)
  w.finishStep(false)
}
w.returnHome()
w.historyView()
w.review(0)
assert.match(text(), /10 correct/)
assert.equal(JSON.parse(w.localStorage['studyV2-1']).history.length, 3)
assert.equal(run('state.history.length'), 4)
assert.equal(run('log.length'), 14)
console.log('Legacy migration, pause, manual creation, scoring and projection passed')
w = browser()
clock(0)
assert.equal(run('plan(M,[]).length'), 0)
assert.equal(run('plan(M,[bank["0.1"]]).length'), 1)
run('profile.opt.newLimit=0')
assert.equal(run('plan(M,Object.values(bank)).length'), 0)
run('profile.opt.newLimit=30')
w.today()
w.document.getElementById('examName').value = 'Cognition'
w.document.getElementById('date').value = '2026-02-03'
w.document.getElementById('examS').value = '2'
w.examTopics()
w.document.getElementById('examT').value = '4'
w.addExam()
assert.match(text(), /3 days including today/)
w.launch('exam', 0)
assert(run('running().ids.every(id=>bank[id].t===4&&bank[id].s===2)'))
one('2.x1')
w.pick(0)
w.judge(3)
w.rate(4)
w.finishStep(false)
const due = run('+M.cards["2.x1"].due')
clock(1)
assert.equal(run('plan(M,[bank["2.x1"]],"exam",2).length'), 1)
w.begin(['2.x1'], 'exam')
w.pick(0)
w.judge(3)
w.finishStep(false)
assert.equal(run('log.at(-1).practiceOnly'), true)
assert.equal(run('+M.cards["2.x1"].due'), due)
const zone = process.env.TZ
process.env.TZ = 'America/New_York'
assert.equal(w.day('2026-03-09T04:15Z') - w.day('2026-03-08T05:15Z'), 1)
const ny = w.day('2026-01-01T01:00Z')
process.env.TZ = 'Asia/Jerusalem'
assert.equal(w.day('2026-01-01T01:00Z'), ny + 1)
if (zone) process.env.TZ = zone
else delete process.env.TZ
const qs = run('[bank["2.x1"],bank["2.x6"],bank["2.x4"]]')
const ev = (i, ok = true) => ({
  id: qs[i % 3].id,
  sid: 's' + i,
  time: base + tomorrow * i,
  format: qs[i % 3].format,
  d: qs[i % 3].d,
  ok,
  rating: ok ? 3 : 1,
})
const level = (events) => w.mastery(events, qs, run('defaults')).level
assert.equal(level([]), 0)
assert.equal(level(Array(10).fill(ev(0))), 1)
assert.equal(level([ev(0), ev(1), ev(2)]), 4)
assert.equal(level([ev(0), ev(1), ev(2), ev(15)]), 5)
assert(level([ev(0), ev(1), ev(2), ev(15), ev(16, false)]) < 4)
assert.equal(
  run(
    'model(bank,[{id:"0.0",time:1000,rating:3},{id:"0.0",time:2000000,rating:4}],defaults,Date.now()).cards["0.0"].reps',
  ),
  2,
)
console.log(
  'Empty and small pools, exam practice, timezone and DST, mastery progression, regression and replay passed',
)
const db = {
  rev: 0,
  events: [],
  data: 'null',
  profile() {
    return this.data
  },
  page(user, after, through) {
    return JSON.stringify(this.events.filter((e) => e.seq > after && e.seq <= through).slice(0, 1))
  },
  commit(user, rev, data, token, id, time, event) {
    if (rev !== this.rev) return false
    this.rev++
    this.data = data
    if (token) this.events.push(JSON.parse(event))
    return true
  },
}
w = browser({}, db)
w.begin(['2.x1', '2.x2'], 'today')
w.pick(0)
w.judge(4)
const stale = browser({}, db)
stale.resumeStudy('adaptive')
w.finishStep(false)
stale.finishStep(false)
assert.equal(db.events.length, 1)
assert.match(stale.document.querySelector('main').textContent, /Could not save/)
w.pick(1)
w.judge(4)
w.finishStep(false)
w = browser({}, db)
assert.equal(run('log.length'), 2)
assert.equal(run('Object.keys(profile.sessions).length'), 0)
console.log('Concurrent stale submissions and paged recovery passed')
w = browser()
w.dashboard()
w.conceptPage(0)
w.variation(0)
for (const [id, value] of Object.entries({
  prompt: 'How would you apply this concept?',
  options: 'Right\nWrong',
  why: 'Course notes',
  type: 4,
}))
  w.document.getElementById(id).value = value
w.saveVariation(0)
w = browser({ ...w.localStorage })
const custom = run('Object.values(profile.custom)[0]')
assert.equal(custom.format, 'Application')
assert.equal(run('bank["' + custom.id + '"].why'), 'Course notes')
w.settings()
w.document.getElementById('retention').value = 93
w.document.getElementById('length').value = 20
w.updateSettings()
w.document.getElementById('dailyS').value = 2
w.saveFilters()
w.document.getElementById('dailyT').value = 5
w.saveFilters()
w.launch('interleave')
assert(run('running().ids.every(id=>bank[id].s===2&&bank[id].t===5)'))
assert.equal(run('running().ids.length'), 20)
assert(run('new Set(running().ids.slice(0,4).map(id=>bank[id].tags[0])).size') >= 3)
one('2.x1')
click('.choice')
assert(!text().includes('Correct answer'))
click('#controls .grid button')
click('#controls .primary')
assert.equal(run('log.at(-1).params.request_retention'), 0.93)
assert.equal(run('usage(M).newLeft'), 29)
w.today()
w.dashboard()
w.listConcepts()
w.analytics()
assert.match(text(), /Insufficient data/)
assert.equal(run('calibration([{conf:4,ok:false},{conf:1,ok:true}]).under'), 1)
assert.equal(run('calibration([{conf:4,ok:false},{conf:1,ok:true}]).over'), 1)
console.log(
  'Variation authoring, filters, interleaving, DOM controls, configurable retention and calibration passed',
)
w = browser()
w.start(0, 10)
w.solution()
w.finishStep(false)
for (let i = 1; i < 10; i++) w.finishStep(true)
w.returnHome()
w.historyView()
w.review(0)
assert.match(text(), /Revealed solution/)
assert.match(text(), /9 skipped/)
console.log('Revealed solution and skip history passed')

w = browser()
let promptText = ''
w.StudyClipboard = { copy: (value) => (promptText = value) }
w.begin(['2.x8', '2.x1'], 'today')
w.finishStep(true)
w.pick(1)
w.judge(4)
w.finishStep(false)
const recommendation = '[onclick^="copyConcept"]'
assert.match(w.document.querySelector(recommendation).textContent, /Negative reinforcement/)
click(recommendation)
assert.match(promptText, /explain Negative reinforcement/)
assert.match(promptText, /My response: Negative punishment/)
assert.match(promptText, /Answer key: Negative reinforcement/)
assert.match(promptText, /Wait for my answer/)
assert(!promptText.includes('Baddeley'))
assert.match(text(), /Session review/)
assert(!text().includes('undefined'))
assert.equal(run('log.length'), 2)
one('2.x2')
w.finishStep(true)
click(recommendation)
assert.match(promptText, /I skipped this question/)
one('2.x4')
w.pick(0)
w.judge(3)
w.finishStep(false)
click(recommendation)
assert.match(promptText, /runner stretches/)
console.log('AI recommendation clipboard, correct answers and skipped sessions passed')

w = browser()
w.toolsPage()
assert.match(text(), /Exam simulation/)
one('2.x1')
w.eliminate(3)
w.eliminate(2)
w.pick(2)
assert(!step().locked)
w.pick(1)
w.judge(4)
w.recordReason('2')
w.finishStep(false)
assert.equal(run('log.at(-1).reason'), 2)
assert.equal(run('log.at(-1).out.length'), 2)
w.patterns()
assert.match(text(), /Confused concepts/)
assert.match(text(), /Two choices left/)
w.heatmap()
assert.match(text(), /Negative reinforcement/)
const nrIndex = run('conceptIndex(M.concepts.get(labelKey(bank["2.x1"])))')
w.conceptPage(nrIndex)
assert.match(text(), /Memory decay/)
w.teach(nrIndex)
w.draft('A consequence is removed and the behavior increases.')
w.lockFree()
w.judge(3)
assert.match(text(), /I gave a new example/)
w.checkIdea(0, true)
w.StudyClipboard = { copy: (v) => (promptText = v) }
click('[onclick^="gradePrompt"]')
assert.match(promptText, /A consequence is removed/)
w.selfMark(true)
w.finishStep(false)
assert.equal(run('log.at(-1).format'), 'Explain')
assert.equal(run('log.at(-1).checks[0]'), true)
w.contrasts()
w.pairDrill(0)
assert.equal(run('running().ids.length'), 2)
for (let i = 0; i < 2; i++) {
  w.pick(run('current().correct[0]'))
  w.judge(3)
  w.finishStep(false)
}
assert.equal(run('log.at(-1).ok'), true)
assert.equal(run("priorityDistance({q:{format:'Comparison'},c:{level:1,events:[{reason:2}]}})"), -2)
w.authorPage(nrIndex)
click('[onclick^="generationPrompt"]')
assert.match(promptText, /Negative reinforcement/)
const generated = {
  source: run('sources(conceptAt(' + nrIndex + '))[0].id'),
  prompt: 'What process increases a response by removing a stimulus?',
  options: ['A', 'B', 'C', 'D'],
  correct: 1,
  explanations: ['a', 'b', 'c', 'd'],
}
const paste = (rows) => {
  w.document.getElementById('generated').value = JSON.stringify(rows)
  w.previewPractice()
}
paste([generated, generated])
assert.match(text(), /duplicate prompt/)
paste([{ ...generated, correct: 7 }])
assert.match(text(), /correct index/)
paste([{ ...generated, source: 'unknown' }])
assert.match(text(), /Use an ID/)
paste([generated])
assert.equal(run('Object.keys(profile.custom||{}).length'), 0)
click('.approve')
w.approvePractice()
assert.equal(run('Object.values(profile.custom)[0].correct[0]'), 1)
click('button.primary')
w.pick(1)
w.judge(3)
w.finishStep(false)
assert.equal(run('log.at(-1).ok'), true)
console.log(
  'Mistake reasons, elimination, analytics, decay, explain-back, contrasts and reviewed imports passed',
)

w.examSetup(2)
w.document.getElementById('amount').value = '6'
const weights = w.document.querySelectorAll('.weight')
weights.forEach((x, i) => (x.value = i === 0 ? 2 : i === 1 ? 1 : 0))
w.startMock()
assert.equal(run('profile.mock.rows.filter(r=>bank[r.id].t===0).length'), 4)
assert.equal(run('new Set(profile.mock.rows.map(r=>r.id)).size'), 6)
let keyIndex = run('bank[profile.mock.rows[0].id].correct[0]')
w.mockEdit('pick', 99)
assert.equal(run('profile.mock.rows[0].pick'), undefined)
w.mockEdit('pick', run('profile.mock.rows[0].order').find((v) => v !== keyIndex))
w.mockEdit('flag')
w.mockEdit('pick', keyIndex)
assert(!text().includes('Correct answer'))
w.mockEdit('go', 1)
w.returnHome()
w = browser({ ...w.localStorage })
w.examSetup()
assert.equal(run('profile.mock.k'), 1)
assert(run('profile.mock.rows[0].flag'))
w.mockEdit('pick', run('bank[profile.mock.rows[1].id].correct[0]'))
const numBefore = run('log.length')
w.submitMock()
assert.equal(run('log.length'), numBefore + 6)
assert.match(text(), /1 gained/)
assert.match(text(), /2 \/ 6/)
assert(run('log.slice(-6).every(e=>!e.rating)'))
w.examSetup(0)
w.startMock()
run('profile.mock.until=Date.now()-1')
w.mockTick()
assert.equal(run('profile.mock'), undefined)
assert.match(text(), /Exam score/)
console.log('Exam weights, saved flags, answer changes, withheld feedback and timeout passed')

one('2.x2')
w.pick(1)
w.returnHome()
const savedBackup = w.backupJSON()
assert.throws(() => w.validateBackup('{"schema":"bad"}'))
const invalid = JSON.parse(savedBackup)
invalid.learners[0].events[0].token = "' onclick='bad"
assert.throws(() => w.validateBackup(JSON.stringify(invalid)))
w.validateBackup(savedBackup)
w.previewRestore(savedBackup)
assert.match(text(), /Restore as new profiles/)
const rowsBefore = run('log.length')
w.restoreBackup()
assert.equal(run('user'), '1')
assert.equal(run('log.length'), rowsBefore)
assert.equal(run('Object.keys(profile.custom).length'), 1)
w.resumeStudy('adaptive')
assert.equal(step().locked, true)
w.judge(2)
w.finishStep(false)
w.changeUser(0)
assert.equal(run('log.length'), rowsBefore)
assert(run('profile.sessions.adaptive'))
console.log('Backup format validation, separate restore and paused session recovery passed')

// Exercise the native bridge contract as well as the localStorage fallback.
const nativeStore = {
  profiles: new Map(),
  rows: new Map(),
  profile(id) {
    return this.profiles.get(id) || 'null'
  },
  page(id, after, through) {
    return JSON.stringify((this.rows.get(id) || []).filter((e) => e.seq > after && e.seq <= through))
  },
  commit(id, rev, data, token, q, time, event) {
    return this.batch(id, rev, data, token ? '[' + event + ']' : '[]')
  },
  batch(id, rev, data, raw) {
    if ((JSON.parse(this.profile(id))?.profile.rev || 0) !== rev) return false
    const batch = JSON.parse(raw)
    assert.equal(JSON.parse(data).profile.rev, rev + Math.max(1, batch.length))
    this.profiles.set(id, data)
    this.rows.set(id, [...(this.rows.get(id) || []), ...batch])
    return true
  },
}
w = browser(
  {
    'studyV2-1': JSON.stringify({ last: { 0: 1 }, history: [{ ids: [0], answers: [0], date: base, t: 0 }] }),
  },
  nativeStore,
)
let weeklyFile = ''
w.StudyFiles = {
  enabled: () => true,
  weekly: (json) => {
    weeklyFile = json
  },
}
w.returnHome()
assert.equal(JSON.parse(weeklyFile).learners[0].legacy[0].history.length, 1)
w.backupResult('weekly')
assert(w.localStorage.lastBackup)
w.examSetup(2)
w.document.getElementById('amount').value = '3'
w.startMock()
w.mockEdit('pick', 0)
w.submitMock()
assert.equal(nativeStore.rows.get('0').length, 3)
w.settings()
w.document.getElementById('name').value = 'Second learner'
w.newUser()
one('2.x1')
w.pick(0)
w.judge(3)
w.finishStep(false)
w.patterns()
const goal = w.document.getElementById('goal')
goal.value = '4'
goal.dispatchEvent(new w.Event('change'))
assert.equal(run('profile.weeklyGoal'), 4)
const allProfiles = w.backupJSON()
w.previewRestore(allProfiles)
w.restoreBackup()
assert.equal(run('user'), '2')
assert.equal(run('log.length'), 4)
w.changeUser(3)
assert.equal(run('log.length'), 1)
assert.equal(run('profile.weeklyGoal'), 4)
assert.equal(run('M.cards["2.x1"].reps'), 1)
w.authorPage()
w.StudyClipboard = { copy: (value) => (promptText = value) }
w.generationPrompt(w.document.querySelector('button.primary'))
assert.equal(JSON.parse(promptText.split('Material: ')[1]).length, 3)
console.log(
  'Native batch contract, weekly export, multi-profile restore, legacy data, goals and generation prompt passed',
)

{
  w = browser()
  clock(0)
  for (let i = 0; i < 5; i++) {
    w.openCourse(i)
    assert(w.document.querySelector('[onclick="courseMistakes()"]'))
  }
  w.openCourse(0)
  w.courseMistakes()
  assert.equal(w.document.querySelectorAll('article').length, 0)
  assert(!w.document.querySelector('[onclick^="retryCourseMistakes"]'))
  assert(!w.document.querySelector('[onclick^="copyCourseMistakes"]'))
  // Answer 0.0 wrong, 0.1 wrong then correct, 0.2 wrong then skipped, and 2.x1 wrong in another course
  respond('0.0', 1, 3)
  respond('0.1', 1, 2)
  respond('0.1', 0, 3)
  respond('0.2', 2, 2)
  one('0.2')
  w.finishStep(true)
  respond('2.x1', 1, 3)
  w.openCourse(0)
  assert(w.document.querySelector('[onclick="courseMistakes()"]').textContent.includes('2 where last answer was wrong'))
  const courseCopyBtn = w.document.querySelector('[onclick="copyCourseMistakes(this,-1)"]')
  assert(courseCopyBtn && courseCopyBtn.textContent.includes('2 currently wrong'))
  let directCopied = ''
  w.StudyClipboard = { copy: (value) => (directCopied = value) }
  w.copyCourseMistakes(courseCopyBtn, -1)
  assert(directCopied.includes(run('bank["0.0"].prompt')) && directCopied.includes(run('bank["0.2"].prompt')) && !directCopied.includes(run('bank["0.1"].prompt')))
  w.courseMistakes()
  assert.equal(w.document.querySelectorAll('article').length, 2)
  let aiPrompt = ''
  w.StudyClipboard = { copy: (value) => (aiPrompt = value) }
  w.copyCourseMistakes(w.document.querySelector('[onclick^="copyCourseMistakes"]'))
  assert(aiPrompt.includes(run('courses[0].name')))
  assert(aiPrompt.includes(run('bank["0.0"].prompt')))
  assert(aiPrompt.includes(run('bank["0.2"].prompt')))
  assert(!aiPrompt.includes(run('bank["0.1"].prompt')))
  assert(!aiPrompt.includes(run('bank["2.x1"].prompt')))
  assert(aiPrompt.includes('My last answer:'))
  assert(aiPrompt.includes('Correct answer:'))
  w.retryCourseMistakes()
  assert.equal(run('running().mode'), 'retry')
  assert.deepEqual(new Set(run('running().ids')), new Set(['0.0', '0.2']))
  for (let k = 0; k < 2; k++) {
    w.pick(0)
    w.judge(3)
    w.finishStep(false)
  }
  w.openCourse(0)
  assert(w.document.querySelector('[onclick="courseMistakes()"]').textContent.includes('No incorrect questions'))
  w.openCourse(2)
  assert(w.document.querySelector('[onclick="courseMistakes()"]').textContent.includes('1 where last answer was wrong'))
  w.courseMistakes()
  assert.equal(w.document.querySelectorAll('article').length, 1)
  assert(text().includes(run('bank["2.x1"].prompt')))
  console.log('Adaptive course incorrect questions list, skip handling, retry and AI prompt passed')
}

{
  w = browser()
  clock(0)
  // 1. 5-question sprint
  w.launch('sprint')
  assert.equal(run('running().mode'), 'sprint')
  assert.equal(run('running().ids.length'), 5)
  w.returnHome()

  // 2. Fast flow, personal memory hooks, schematic SVG diagrams, TTS & Starred
  let spoken = [],
    stopped = 0
  w.StudySpeech = { speak: (t) => spoken.push(t), stop: () => stopped++ }
  w.toggleFastFlow()
  assert.equal(run('profile.opt.fastFlow'), true)
  one('2.x1')
  assert(!w.document.querySelector('figure.diagram'))
  assert(!w.document.querySelector('.hookBox'))
  w.readCurrentQuestion()
  assert.equal(spoken.length, 1)
  w.toggleStar('2.x1')
  assert.equal(run('isStarred("2.x1")'), true)
  w.pick(1)
  w.judge(3)
  assert(w.document.querySelector('figure.diagram svg'))
  assert(w.document.querySelector('.hookBox'))
  assert(text().includes('tap to override'))
  w.saveHook('2.x1', 'Negative = remove something aversive')
  assert.equal(run('hookFor("2.x1")'), 'Negative = remove something aversive')
  w.finishStep(false)
  assert(stopped >= 1)

  // 3. Search & practice starred
  w.searchPage(true)
  assert.equal(w.document.querySelectorAll('article').length, 1)
  w.practiceStarred()
  assert.deepEqual([...run('running().ids')], ['2.x1'])
  w.returnHome()

  // 4. 48-hour pre-exam triage (leaves FSRS log untouched)
  const logBefore = run('log.length')
  w.startTriage('2')
  assert(run('profile.triage.queue.length') >= 1)
  const firstId = run('profile.triage.queue[0].id')
  w.triageReveal()
  w.triageMark(false)
  assert.equal(run('profile.triage.queue.at(-1).id'), firstId)
  while (run('profile.triage && profile.triage.queue.length')) {
    w.triageReveal()
    w.triageMark(true)
  }
  assert.equal(run('log.length'), logBefore)

  // 5. Why is this wrong? drill
  w.startWhyWrong('2')
  assert.equal(run('whyState.items.length'), 10)
  w.revealWhyWrong()
  w.markWhyWrong(true)
  assert.equal(run('whyState.score'), 1)

  // 6. Quick-match drill
  w.startMatch(0)
  for (let p = 0; p < 5; p++) {
    w.pickMatch('L', p)
    w.pickMatch('R', p)
  }
  assert(text().includes('5 / 5 matched'))

  // 7. Weak-spot study guide prompt & topic filter in courseMistakes
  let guideText = ''
  w.StudyClipboard = { copy: (t) => (guideText = t) }
  w.openCourse(2)
  w.courseMistakes()
  w.copyWeakGuide(2, w.document.querySelector('[onclick^="copyWeakGuide"]'))
  assert(guideText.includes('1-page revision sheet'))
  assert(guideText.includes(run('courses[2].name')))

  // 8. Lecture notes -> Quiz JSON importer
  w.authorPage()
  w.document.getElementById('notesText').value = 'Hippocampus consolidates episodic memories.'
  let notesPromptText = ''
  w.StudyClipboard = { copy: (t) => (notesPromptText = t) }
  w.notesPrompt(w.document.querySelector('[onclick="notesPrompt(this)"]'))
  assert(notesPromptText.includes('Hippocampus consolidates episodic memories.'))
  w.document.getElementById('generated').value = JSON.stringify([
    {
      source: 'notes',
      concept: 'Memory consolidation',
      prompt: 'Which brain structure consolidates new episodic memories?',
      options: ['Hippocampus', 'Cerebellum', 'Medulla', 'Pons'],
      correct: 0,
      explanations: [
        'Hippocampus consolidates episodic memories.',
        'Cerebellum coordinates movement.',
        'Medulla regulates autonomic functions.',
        'Pons relays signals and regulates sleep.',
      ],
    },
  ])
  w.previewPractice()
  w.document.querySelector('.approve').checked = true
  w.approvePractice()
  assert(run('Object.values(bank).some(q => q.origin === "Lecture notes")'))

  // 9. Daily reminder Android bridge
  let reminderCall = null
  w.StudyNotify = { schedule: (en, h, m, due) => (reminderCall = { en, h, m, due }) }
  w.settings()
  w.document.getElementById('remind').checked = true
  w.document.getElementById('remindTime').value = '20:30'
  w.updateSettings()
  assert.deepEqual(
    { en: reminderCall.en, h: reminderCall.h, m: reminderCall.m },
    { en: true, h: 20, m: 30 },
  )
  console.log(
    'Sprint, fast flow, memory hooks, SVG diagrams, starred search, triage, why-wrong, match, weak guide, notes import, TTS and reminders passed',
  )

  // Verify every single question in the catalog has a substantive explanation,
  // Evolution has 180 questions (18 topics), memory tips are populated and displayed,
  // and "Why this answer is correct" shows only on wrong answers.
  assert.equal(run('courses[4].topics.length'), 18)
  assert.equal(run('courses[4].topics.reduce((n,t)=>n+t.items.length,0)'), 180)
  const allBank = run('Object.values(bank)')
  assert.equal(allBank.filter((q) => !q.why || q.why.trim().length < 20).length, 0)
  const withTips = allBank.filter((q) => q.tip && q.tip.trim().length > 10)
  assert(withTips.length >= 500)
  const tipId = withTips[0].id
  one(tipId)
  w.pick(1)
  w.judge(2)
  assert(w.document.querySelector('.whyBox'))
  assert(w.document.querySelector('.whyBox').textContent.includes('Why this answer is correct'))
  assert(w.document.querySelector('.tipBox'))
  w.finishStep(false)
  one('0.1')
  w.pick(0)
  w.judge(3)
  assert(!w.document.querySelector('.whyBox'))
  w.finishStep(false)
  console.log('All 845+ explanations, memory tips and 180 Evolution questions passed')

  // 10. Verify 100% concept mastery coverage (Application/Scenario + multi-difficulty)
  const gapCount = run(`(() => {
    const byC = new Map();
    for (const q of Object.values(catalog)) {
      const k = q.s + '/' + q.t + '/' + q.tags[0];
      if (!byC.has(k)) byC.set(k, []);
      byC.get(k).push(q);
    }
    let gaps = 0;
    for (const qs of byC.values()) {
      const hasApp = qs.some(q => q.format === 'Application' || q.format === 'Scenario');
      const diffs = new Set(qs.map(q => q.d)).size;
      if (!hasApp || diffs < 2) gaps++;
    }
    return gaps;
  })()`)
  assert.equal(gapCount, 0)

  // 11. Bottom navigation bar & Stats hub
  w.home()
  assert(w.document.querySelector('nav.bottomNav'))
  w.statsHub()
  assert(w.document.querySelector('nav.bottomNav'))
  assert(text().includes('Progress & stats'))

  // 12. Haptics, Ask AI why my pick was wrong, and swipe-to-next
  let ticks = 0,
    errs = 0,
    whyPickCopied = ''
  w.StudyHaptics = { tick: () => ticks++, error: () => errs++ }
  w.StudyClipboard = { copy: (t) => (whyPickCopied = t) }
  w.begin(['0.0', '0.1'], 'target')
  assert(!w.document.querySelector('nav.bottomNav'))
  w.pick(1)
  w.judge(3)
  assert.equal(errs, 1)
  const whyPickBtn = w.document.querySelector('[onclick="copyWhyMyPickWrong(this)"]')
  assert(whyPickBtn)
  w.copyWhyMyPickWrong(whyPickBtn)
  assert(whyPickCopied.includes('The option I picked:') && whyPickCopied.includes('WRONG'))
  // Simulate swipe left to advance
  const mkTouch = (type, x, y) => {
    const ev = new w.Event(type)
    ev.touches = type === 'touchstart' ? [{ clientX: x, clientY: y }] : []
    ev.changedTouches = [{ clientX: x, clientY: y }]
    return ev
  }
  w.document.dispatchEvent(mkTouch('touchstart', 260, 200))
  w.document.dispatchEvent(mkTouch('touchend', 120, 205))
  assert.equal(run('running().k'), 1)
  w.pick(0)
  w.judge(3)
  assert.equal(ticks, 1)
  w.finishStep(false)

  // 13. All 6 new SVG diagrams match properly
  for (const probe of [
    'action potential depolarization',
    'left ventricle pulmonary artery',
    'hypothalamus pituitary thyroid negative feedback',
    'meiosis haploid gametes crossing over',
    'classical conditioning Pavlov UCS',
    'Bronfenbrenner microsystem macrosystem',
  ]) {
    assert(run('diagramFor(' + JSON.stringify(probe) + ')').includes('<svg'))
  }

  // 14. Exam cheat sheet export & copy
  w.openCourse(0)
  w.cheatSheet(0)
  let sheetCopied = ''
  w.StudyClipboard = { copy: (t) => (sheetCopied = t) }
  w.copyCheatSheet(0, w.document.querySelector('[onclick^="copyCheatSheet"]'))
  assert(sheetCopied.includes('Personal Exam Cheat Sheet') && sheetCopied.includes('Last Answer Incorrect'))

  // 15. Custom courses & profile isolation
  w.newCoursePage()
  w.document.getElementById('courseName').value = 'Social Psychology'
  w.document.getElementById('courseTopics').value = 'Social Cognition\nGroup Dynamics'
  w.createCourse()
  assert.equal(run('courses.length'), 6)
  assert.equal(run('course.name'), 'Social Psychology')
  w.addCourseQuestionPage(5)
  w.document.getElementById('cqConcept').value = 'Cognitive dissonance'
  w.document.getElementById('cqPrompt').value = 'What produces cognitive dissonance?'
  w.document.getElementById('cqOpts').value = 'Inconsistency between beliefs and actions\nHigh sleep quality\nRandom noise\nPure reflex'
  w.document.getElementById('cqWhy').value = 'Festinger defined dissonance as tension from conflicting cognitions.'
  w.saveCourseQuestion(5)
  assert(run('Object.values(bank).some(q => q.s === 5 && q.tags[0] === "Cognitive dissonance")'))
  // Switch to new learner -> custom courses are profile-isolated
  w.settings()
  w.document.getElementById('name').value = 'Isolation check'
  w.newUser()
  assert.equal(run('courses.length'), 5)

  // 16. In-app GitHub Releases update checker
  assert.equal(run('compareSemver("v1.13", "1.12")'), 1)
  assert.equal(run('compareSemver("v1.12", "1.12")'), 0)
  assert.equal(run('compareSemver("v1.9", "1.12")'), -3)
  let openedUrl = ''
  w.StudyApp = { version: () => '1.12', openUrl: (u) => (openedUrl = u) }
  w.fetch = async () => ({
    ok: true,
    json: async () => ({
      tag_name: 'v1.13',
      body: 'New features',
      html_url: 'https://github.com/HaruvF/study-app/releases/tag/v1.13',
      assets: [{ name: 'Study.apk', browser_download_url: 'https://github.com/HaruvF/study-app/releases/download/v1.13/Study.apk' }],
    }),
  })
  w.settings()
  w.checkUpdate(w.document.querySelector('[onclick="checkUpdate(this)"]')).then(() => {
    assert(w.document.getElementById('updateStatus').textContent.includes('Update available · v1.13'))
    w.openReleaseUrl('https://github.com/HaruvF/study-app/releases/download/v1.13/Study.apk')
    assert.equal(openedUrl, 'https://github.com/HaruvF/study-app/releases/download/v1.13/Study.apk')
    console.log(
      '100% concept mastery coverage, bottom nav, haptics, swipe, why-my-pick, 11 SVG diagrams, cheat sheet, custom courses and update checker passed',
    )
  })
}
