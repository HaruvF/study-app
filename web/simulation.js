// Simulation results count toward concept evidence but do not create FSRS ratings.
let mockTimer
function examSetup(s = courses.indexOf(course)) {
  if (profile.mock) return mockPage()
  show(
    'examSetup',
    back +
      `<h1>Exam simulation</h1>
 <p>Single-answer questions, unseen first within each topic. The timer continues if you leave. Feedback appears after submission.</p>
 ${selectBox('subject', 'Subject', optionsFor(courses.map((c) => c.name)), s, 'examSetup(+this.value)')}
 <form onsubmit="startMock();return false">
 <div class="grid"><label>Questions<input id="amount" type="number" min="1" max="500" required value="30"></label>
 <label>Minutes<input id="minutes" type="number" min="1" max="360" required value="45"></label></div>
 <h2>Topic weights</h2><small>Use 0 to exclude a topic. Twice the weight requests twice as many questions, subject to availability.</small>
 ${courses[s].topics.map((t, i) => `<label>${esc(t.title)}<input type="number" class="weight" min="0" max="100" required value="1"></label>`).join('')}
 <p id="mockError" role="alert"></p><button class="primary">Start timer</button></form>`,
  )
}
function sampleExam(s, weights, count) {
  const buckets = weights.map((weight, t) => ({
    weight,
    n: 0,
    qs: shuffle(
      Object.values(bank).filter(
        (q) => q.s === s && q.t === t && q.correct.length === 1 && !['Explain', 'Recall'].includes(q.format),
      ),
    ).sort((a, b) => Number(M.attempted.has(a.id)) - Number(M.attempted.has(b.id))),
  }))
  const ids = []
  while (ids.length < count) {
    const best = buckets
      .filter((b) => b.weight && b.qs.length)
      .sort((a, b) => b.weight / (b.n + 0.5) - a.weight / (a.n + 0.5))[0]
    if (!best) break
    ids.push(best.qs.shift().id)
    best.n++
  }
  return shuffle(ids)
}
function startMock() {
  if (profile.mock) return
  const weights = [...document.querySelectorAll('.weight')].map((x) => Number(x.value))
  const ids = sampleExam(+field('subject'), weights, +field('amount'))
  if (ids.length !== +field('amount')) {
    document.getElementById('mockError').textContent =
      'Only ' + ids.length + ' eligible questions. Reduce the count or include more topics.'
    return
  }
  const start = Date.now()
  profile.mock = {
    sid: 'test-' + start,
    start,
    until: start + 60000 * Number(field('minutes')),
    k: 0,
    rows: ids.map((id) => ({ id, order: shuffle(bank[id].options.map((_, i) => i)), out: [] })),
  }
  if (commit()) mockPage()
}
function mockTick() {
  if (screen !== 'mock' || !profile.mock) {
    clearInterval(mockTimer)
    return
  }
  const seconds = Math.ceil((profile.mock.until - Date.now()) / 1000)
  if (seconds <= 0) return submitMock()
  document.getElementById('remaining').textContent =
    Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
}
function mockPage() {
  clearInterval(mockTimer)
  const m = profile.mock
  if (!m) return
  const row = m.rows[m.k],
    q = bank[row.id]
  show(
    'mock',
    `<header>${btn('‹ Leave · clock runs', 'returnHome()', 'plain')}<span id="remaining"></span></header>
 <em>Question ${m.k + 1} of ${m.rows.length}</em><h2>${esc(q.prompt)}</h2>
 ${row.order.map((i, n) => `<div class="optionRow"><button class="choice ${row.pick === i ? 'chosen' : ''} ${row.out.includes(i) ? 'struck' : ''}" aria-pressed="${row.pick === i}" onclick="mockEdit('pick',${i})"><b>${'ABCDEFGH'[n]}</b>${esc(q.options[i])}</button>${eliminateButton(row, i, n, 'mockCut')}</div>`).join('')}
 ${btn(row.flag ? '★ Remove flag' : '☆ Flag for review', "mockEdit('flag')")}
 <div class="grid">${btn('Previous', "mockEdit('go'," + Math.max(0, m.k - 1) + ')')}${btn('Next', "mockEdit('go'," + Math.min(m.rows.length - 1, m.k + 1) + ')', 'primary')}</div>
 <p>${m.rows.filter((r) => r.pick == null).length} unanswered · ${m.rows.filter((r) => r.flag).length} flagged</p>
 <div class="examNav">${m.rows.map((r, i) => btn(i + 1 + (r.flag ? ' ★' : '') + (r.pick != null ? ' ✓' : ''), "mockEdit('go'," + i + ')', m.k === i ? 'chosen' : '')).join('')}</div>
 ${btn('Submit exam', 'submitMock()', 'primary')}`,
  )
  startClock()
  mockTimer = setInterval(mockTick, 1000)
  mockTick()
}
function mockCut(i) {
  mockEdit('cut', i)
}
function mockEdit(action, i) {
  const m = profile.mock
  if (!m || Date.now() >= m.until) return mockTick()
  const r = m.rows[m.k]
  if ((action === 'pick' || action === 'cut') && !r.order.includes(i)) return
  if (action === 'go' && !m.rows[i]) return
  accountTime()
  if (action === 'pick' && !r.out.includes(i)) {
    r.first ??= i
    r.pick = i
  }
  if (action === 'cut' && r.pick !== i) toggleOut(r, i)
  if (action === 'flag') r.flag = !r.flag
  if (action === 'go') m.k = i
  if (commit()) mockPage()
}
function submitMock() {
  const m = profile.mock
  if (!m) return
  if (Date.now() < m.until && !confirm('Submit now? Unanswered questions count as missed.')) return
  accountTime()
  clearInterval(mockTimer)
  const time = Math.min(Date.now(), m.until)
  const events = m.rows.map((r, k) => {
    const q = bank[r.id],
      ok = q.correct.includes(r.pick),
      skip = r.pick == null
    return {
      id: r.id,
      sid: m.sid,
      token: m.sid + '-' + k,
      time,
      studyDay: day(time),
      mode: 'simulation',
      practiceOnly: true,
      fresh: !M.attempted.has(r.id),
      skip,
      ok,
      answer: skip ? '' : q.options[r.pick],
      picks: skip ? [] : [r.pick],
      format: q.format,
      d: q.d,
      tags: q.tags,
      ms: r.ms || 0,
      firstPick: r.first,
      flag: !!r.flag,
      out: r.out,
      conf: 0,
      links: q.links?.[r.pick] ? [q.links[r.pick]] : [],
      end: k === m.rows.length - 1,
    }
  })
  delete profile.mock
  if (commit(events)) summaryPage(m.sid)
}
function examAnalysis(events) {
  const changed = events.filter((e) => !e.skip && e.firstPick !== e.picks[0])
  const improved = changed.filter((e) => e.ok).length
  const lost = changed.filter((e) => bank[e.id].correct.includes(e.firstPick)).length
  const topics = unique(events.map((e) => bank[e.id].t))
  const s = bank[events[0].id].s
  return `<section class="card"><em>Exam score · unanswered count as missed</em>
 <h2>${events.filter((e) => e.ok).length} / ${events.length} · ${pct(ratio(events))}</h2>
 <p>${changed.length} changes · ${improved} gained · ${lost} lost · ${events.filter((e) => e.flag).length} flagged</p>
 ${spark(
   topics.map((t) => {
     const list = events.filter((e) => bank[e.id].t === t)
     return [courses[s].topics[t].title, ratio(list), list.length]
   }),
 )}
 ${changed.map((e) => '<p>' + esc(bank[e.id].options[e.firstPick]) + ' → ' + esc(e.answer) + ' · ' + (e.ok ? 'Correct' : 'Incorrect') + '</p>').join('')}</section>`
}
