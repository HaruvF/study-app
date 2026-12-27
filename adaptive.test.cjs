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
