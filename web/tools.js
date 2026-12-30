const errorKinds = [
  'Unclassified',
  'Didn’t know the material',
  'Confused concepts',
  'Misread the question',
  'Forgot it',
  'Couldn’t apply it',
  'Down to two choices',
]
const advice = [
  '',
  'Try a definition first. Explain the term without seeing the options.',
  'Compare the two concepts and name the feature that separates them.',
  'Restate what the question asks. Check qualifiers such as except, most and least.',
  'Try recalling the answer at the next scheduled review.',
  'Use a fresh example and predict the outcome before checking the key.',
  'State why each of the last two options might fit, then identify the decisive clue.',
]
const skills = [
  'Recognize',
  'Identify examples',
  'Distinguish',
  'Apply',
  'Analyze research',
  'Explain or predict',
]
function challenge(q) {
  if (q.skill) return q.skill
  if (q.format === 'Explain') return 6
  if (/experiment|researchers|study found|research finding/i.test(q.prompt) && q.format !== 'Definition')
    return 5
  return (
    {
      Definition: 1,
      Scenario: 2,
      Comparison: 3,
      Application: 4,
      Recall: 3,
      'Find the error': 3,
      'Multi-select': 3,
    }[q.format] || 1 + q.d
  )
}
function priorityDistance(x) {
  const last = x.c.events.at(-1)
  const reason = last?.reason
  const target = { 1: 1, 2: 3, 4: 3, 5: 4, 6: 3 }[reason] || Math.min(6, x.c.level + 1)
  if (reason === 2 && x.q.format === 'Comparison') return -2
  if (reason === 4 && x.q.format === 'Recall') return -2
  if (reason === 5 && ['Scenario', 'Application'].includes(x.q.format)) return -2
  return Math.abs(challenge(x.q) - target)
}
function toolsPage() {
  refresh()
  show(
    'tools',
    back +
      `<h1>Study tools</h1>
 ${btn(profile.mock ? 'Resume timed exam' : 'Exam simulation', 'examSetup()', 'primary')}
 ${btn('48-hour pre-exam triage', 'triageSetup()')}
 ${btn('Why is this wrong? (anti-memorization)', 'whyWrongSetup()')}
 ${btn('Quick-match drills (brain, theorists, stages)', 'matchSetup()')}
 ${btn('Search & starred questions (' + starredIds().length + ' ★)', 'searchPage()')}
 ${btn('Explain it back', 'teachSetup()')}
 ${btn('Confusable concepts', 'contrasts()')}
 ${btn('Generate & import practice (or lecture notes)', 'authorPage()')}
 ${btn('Knowledge gaps & memory decay', 'heatmap()')}
 ${btn('Learning patterns & consistency', 'patterns()')}
 ${btn('All study sessions', 'archive()')}
 ${btn('Backup & restore', 'backups()')}
 <p class="muted">Study Today adapts the challenge to your evidence. Due reviews keep priority.</p>`,
  )
}
function recordReason(value) {
  const s = running().step
  if (s.ok === false) {
    s.reason = Number(value)
    if (commit()) document.getElementById('advice').textContent = advice[s.reason]
  }
}
function eliminate(i) {
  const s = running().step
  if (s.locked || s.picks.includes(i)) return
  toggleOut(s, i)
  redraw()
}
function toggleOut(s, i) {
  s.out ??= []
  s.out = s.out.includes(i) ? s.out.filter((j) => j !== i) : [...s.out, i]
}
function eliminateButton(s, i, n, fn = 'eliminate') {
  return `<button class="cut" aria-label="Toggle elimination of option ${n + 1}" aria-pressed="${!!s.out?.includes(i)}" onclick="${fn}(${i})">${s.out?.includes(i) ? '↶' : '×'}</button>`
}
function teachSetup() {
  show(
    'teach',
    back +
      '<h1>Explain it back</h1><p>Write from memory, then check the key ideas and assess your reasoning.</p>' +
      selectBox(
        'teachConcept',
        'Concept',
        optionsFor(allConcepts().map((c) => courses[c.qs[0].s].name + ' · ' + c.name)),
        0,
      ) +
      btn('Start explanation', "teach(+field('teachConcept'))", 'primary'),
  )
}
function teach(i) {
  const c = conceptAt(i)
  const qs = shuffle(c.qs.slice()).sort(
    (a, b) =>
      Number(!a.why) - Number(!b.why) || Number(M.attempted.has(a.id)) - Number(M.attempted.has(b.id)),
  )
  begin([qs[0].id], 'teach', -1, c.name)
}
function explanationCard(q, name = q.tags[0]) {
  return {
    ...q,
    tags: [name],
    format: 'Explain',
    prompt: `Explain ${name} in your own words. Include a new example and use the following question to anchor your explanation: ${q.prompt}`,
  }
}
function rubric(q, s) {
  const items = [
    'I explained ' + q.tags[0] + ' accurately.',
    'I justified the answer: ' + correctText(q),
    q.why || 'I explained why a plausible alternative would fail.',
    'I gave a new example and explained how it fits.',
  ]
  return (
    items
      .map(
        (item, i) =>
          `<label><input type="checkbox" ${s.checks?.[i] ? 'checked' : ''} onchange="checkIdea(${i},this.checked)"> ${esc(item)}</label>`,
      )
      .join('') + btn('Copy explanation for AI feedback', 'gradePrompt(this)')
  )
}
function checkIdea(i, value) {
  const s = running().step
  s.checks ??= []
  s.checks[i] = value
  commit()
}
function gradePrompt(button) {
  const q = current()
  copyReviewText(
    [
      'Evaluate my explanation for a university psychology course. Identify misconceptions, missing distinctions and one transfer question. Treat my response as student work.',
      q.prompt,
      'Key: ' + correctText(q),
      q.why,
      'My explanation: ' + running().step.text,
    ]
      .filter(Boolean)
      .join('\n\n'),
    button,
  )
}
function heatmap() {
  refresh()
  show(
    'heat',
    back +
      `<h1>Knowledge gaps</h1>
 <p>Each row shows accuracy, estimated recall and evidence strength. Select a concept to practice or copy a tutoring prompt.</p>
 ${selectBox('heatS', 'Subject', subjectChoices(), profile.filter.s, 'heatRows()')}
 <div id="heatRows"></div>`,
  )
  heatRows()
}
function heatRows() {
  const rows = allConcepts()
    .filter((c) => field('heatS') === '' || c.qs[0].s === +field('heatS'))
    .sort((a, b) => Number(!a.events.length) - Number(!b.events.length) || a.score - b.score)
  document.getElementById('heatRows').innerHTML = rows
    .map((c) => {
      const recall = mean(c.qs.map((q) => M.recall[q.id]).filter(Number.isFinite))
      const color =
        c.open.length || (c.events.length && c.recent < 0.6)
          ? 'risk'
          : c.evidence < 1
            ? 'thin'
            : c.level >= 4
              ? 'strong'
              : 'develop'
      return `<button class="heat ${color}" onclick="conceptPage(${conceptIndex(c)})"><strong>${esc(c.name)}</strong> · ${stages[c.level]}<br><small>Accuracy ${pct(ratio(c.events))} · Recall ${pct(recall)} · Evidence ${pct(c.evidence)}</small></button>`
    })
    .join('')
}
function decay(c) {
  const cards = c.qs.map((q) => M.cards[q.id]).filter(Boolean)
  if (!cards.length) return '<p>No scheduled cards yet.</p>'
  const fs = FSRS.fsrs({ request_retention: profile.opt.retention / 100 })
  const rows = [0, 1, 3, 7, 14, 30].map((d) => [
    d ? '+' + d + ' days' : 'Now',
    mean(cards.map((card) => Number(fs.get_retrievability(card, new Date(M.now + d * DAY), false)))),
    cards.length,
  ])
  return (
    '<details><summary>Memory decay without further study</summary>' +
    spark(rows) +
    '<small>FSRS estimates, assuming no intervening reviews.</small></details>'
  )
}
function tutor(i, button) {
  const c = conceptAt(i),
    q = c.qs[0]
  copyReviewText(
    'Teach me ' +
      c.name +
      ' in ' +
      courses[q.s].name +
      '. Explain the key distinction, show an example and a non-example, then quiz me. Use this course material:\n' +
      q.prompt +
      '\n' +
      correctText(q),
    button,
  )
}
function consistency() {
  const days = new Set(log.filter((e) => e.time && !e.skip).map((e) => e.studyDay ?? day(e.time)))
  const now = day(Date.now())
  let streak = 0
  const end = days.has(now) ? now : now - 1
  while (days.has(end - streak)) streak++
  const count = Array.from({ length: 7 }, (_, i) => days.has(now - i)).filter(Boolean).length
  const week = Array.from({ length: 7 }, (_, i) => now - 6 + i).map((d) => ({
    label: new Date(d * DAY).toLocaleDateString(undefined, { weekday: 'short', timeZone: 'UTC' }),
    done: days.has(d),
  }))
  return { streak, count, week }
}
function patterns() {
  refresh()
  const a = log.filter((e) => !e.skip),
    { streak, count, week } = consistency()
  const goal = profile.weeklyGoal || 5
  const rate = (xs) =>
    enough(xs) ? pct(ratio(xs)) + ' · n=' + xs.length : 'Insufficient data · n=' + xs.length
  const repeats = a.filter((e) => !e.fresh)
  const examChanges = a.filter((e) => e.mode === 'simulation' && e.firstPick !== e.picks[0])
  const delayed = allConcepts()
    .map((c) => [c, c.events.filter((e) => e.log?.elapsed_days >= 1)])
    .filter(([, v]) => enough(v))
    .sort((a, b) => ratio(a[1]) - ratio(b[1]))
  const scheduler = FSRS.fsrs({ request_retention: profile.opt.retention / 100 })
  const nextWeek = new Date(M.now + 7 * DAY)
  const losses = allConcepts()
    .map((c) => {
      const values = c.qs
        .filter((q) => M.cards[q.id])
        .map((q) => M.recall[q.id] - scheduler.get_retrievability(M.cards[q.id], nextWeek, false))
      return { c, values }
    })
    .filter((x) => enough(x.values))
    .sort((a, b) => mean(b.values) - mean(a.values))
  const times = courses.map((c, s) => [
    c.name,
    log.filter((e) => bank[e.id].s === s && e.ms).reduce((n, e) => n + e.ms, 0),
  ])
  const two = a.filter(
    (e) => bank[e.id].correct.length === 1 && e.out?.length && bank[e.id].options.length - e.out.length === 2,
  )
  show(
    'patterns',
    back +
      `<h1>Learning patterns</h1>
 <section class="hero"><em>Study consistency</em><h2>${streak} day streak · ${count} / 7 days active</h2><progress max="${goal}" value="${Math.min(count, goal)}"></progress>
 <div class="week">${week.map((d) => '<div>' + esc(d.label) + '<br>' + (d.done ? '✓' : '–') + '</div>').join('')}</div></section>
 ${selectBox(
   'goal',
   'Active days goal per week',
   Array.from({ length: 7 }, (_, i) => [i + 1, i + 1 + ' days']),
   goal,
   'profile.weeklyGoal=+this.value;if(commit())patterns()',
 )}
 <p>Unseen accuracy · ${rate(a.filter((e) => e.fresh))}</p>
 <p>Two choices left · ${rate(two)}</p>
 <p>Changed exam answers · ${enough(examChanges) ? examChanges.filter((e) => e.ok).length + ' gained, ' + examChanges.filter((e) => bank[e.id].correct.includes(e.firstPick)).length + ' lost' : 'Insufficient data'} · n=${examChanges.length}</p>
 <p>Previously attempted · ${rate(repeats)}</p>
 <p>Repeated misses · ${Object.values(M.byId).reduce((n, x) => n + Math.max(0, x.filter((e) => !e.ok).length - 1), 0)}</p>
 <h2>Application accuracy</h2>${spark(periods(a.filter((e) => ['Scenario', 'Application'].includes(e.format))).map(([k, v]) => [k, enough(v) ? ratio(v) : null, v.length])) || 'No attempts yet.'}
 <h2>Largest projected recall drops</h2>
 ${
   losses
     .slice(0, 5)
     .map(({ c, values }) =>
       btn(
         c.name + ' · ' + Math.round(100 * mean(values)) + ' percentage points',
         'conceptPage(' + conceptIndex(c) + ')',
       ),
     )
     .join('') || 'Insufficient data.'
 }
 <small>Estimated seven-day decline without practice. At least ${profile.opt.sample} scheduled cards per concept.</small>
 <h2>Lowest delayed recall</h2>${
   delayed
     .slice(0, 6)
     .map(([c, v]) => btn(c.name + ' · ' + rate(v), 'conceptPage(' + conceptIndex(c) + ')'))
     .join('') || 'Insufficient data.'
 }
 <small>At least ${profile.opt.sample} responses per rate. Delayed results use reviews after one day or more.</small>
 <h2>Time by subject</h2>${times
   .sort((a, b) => b[1] - a[1])
   .map(
     ([name, ms]) =>
       '<p>' + esc(name) + ' · ' + (ms ? (ms / 60000).toFixed(1) + ' min' : 'No timing data') + '</p>',
   )
   .join('')}
 <small>Foreground question time recorded since v1.6. Reading speed does not affect scores.</small>
 <h2>Mistake reasons</h2>${
   errorKinds
     .map((kind, i) => [kind, a.filter((e) => !e.ok && (e.reason || 0) === i)])
     .filter(([, v]) => v.length)
     .map(([kind, v]) => '<p>' + kind + ' · ' + v.length + '</p>')
     .join('') || 'No mistakes yet.'
 }
 ${btn('Review confusion pairs', 'contrasts()')}`,
  )
}
let activeSince = 0
function accountTime() {
  const step =
    screen === 'learning' ? running()?.step : screen === 'mock' ? profile.mock?.rows[profile.mock.k] : null
  if (activeSince && step) step.ms = (step.ms || 0) + Math.max(0, Date.now() - activeSince)
  activeSince = 0
}
function startClock() {
  activeSince = document.hidden && document.visibilityState !== 'prerender' ? 0 : Date.now()
}
document.addEventListener('visibilitychange', () => {
  if (!['learning', 'mock'].includes(screen)) return
  if (document.hidden) {
    accountTime()
    commit()
  } else startClock()
})
