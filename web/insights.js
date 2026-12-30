const attemptedEvents = (events) => events.filter((e) => !e.skip)
const allConcepts = () => [...M.concepts.values()]
const conceptAt = (i) => allConcepts()[i]
const conceptIndex = (c) => allConcepts().indexOf(c)
const conceptButton = (c) =>
  btn(c.name + ' · ' + stages[c.level] + ' · ' + pct(c.score), 'conceptPage(' + conceptIndex(c) + ')')
function practice(indices) {
  refresh()
  const qs = unique(indices.flatMap((i) => conceptAt(i).qs))
  begin(
    plan(M, qs, indices.length === 1 ? 'target' : 'interleave'),
    indices.length === 1 ? 'target' : 'interleave',
  )
}
function spark(rows) {
  return rows
    .map(
      ([
        label,
        r,
        n,
      ]) => `<div class="row"><span>${esc(label)}</span><small>${r == null ? 'Insufficient data' : pct(r)} · n=${n}</small></div>
 ${r == null ? '' : `<progress aria-label="${esc(label)}" max="1" value="${r}"></progress>`}`,
    )
    .join('')
}
function metrics(events) {
  const a = calibration(events)
  return (
    spark(a.bins.map((v, i) => [confidence[i + 1], enough(v) ? ratio(v) : null, v.length])) +
    `<p>High-confidence errors · ${enough(a.high) ? pct(a.over) : 'Insufficient data'} (n=${a.high.length})</p>
 <p>Low-confidence correct · ${enough(a.low) ? pct(a.under) : 'Insufficient data'} (n=${a.low.length})</p>
 <small>Observed accuracy only. No probability is assigned to a confidence label. At least ${profile.opt.sample} unassisted responses per group.</small>`
  )
}
function periods(events) {
  const byMonth = new Map()
  for (const e of events) {
    if (!e.time) continue
    const month = new Date((e.studyDay ?? day(e.time)) * DAY).toISOString().slice(0, 7)
    if (!byMonth.has(month)) byMonth.set(month, [])
    byMonth.get(month).push(e)
  }
  return [...byMonth].slice(-6)
}
function analytics() {
  const a = calibration(log)
  const frequent = [...M.issues.values()].sort((a, b) => b.count - a.count).slice(0, 5)
  show(
    'analytics',
    back +
      `<h1>Confidence</h1><section class="card"><em>Accuracy by confidence</em>${metrics(log)}</section>
 <h2>Calibration over time</h2><p>Monthly high-confidence errors signal possible overconfidence. Low-confidence successes suggest underconfidence.</p>
 ${
   periods(a.rated)
     .map(
       ([month, list]) =>
         '<details><summary>' +
         month +
         ' · ' +
         list.length +
         ' rated</summary>' +
         metrics(list) +
         '</details>',
     )
     .join('') || 'No rated answers yet.'
 }
 <h2>Frequent misconceptions</h2>${frequent.map((i) => '<p>' + esc(i.concept.name) + ' · ' + i.count + ' × · ' + i.status + '</p>').join('') || 'None detected.'}
 ${btn('Resolved · ' + [...M.issues.values()].filter((i) => i.status === 'Resolved').length, 'tracker(true)')}
 ${btn('All misconceptions', 'tracker()', 'primary')}`,
  )
}
function dashboard() {
  refresh()
  const cs = allConcepts(),
    studied = cs.filter((c) => c.events.length).sort((a, b) => a.score - b.score)
  const events = attemptedEvents(log),
    fresh = events.filter((e) => e.fresh)
  const dist = stages.map((name, i) => [name, cs.filter((c) => c.level === i).length])
  show(
    'dashboard',
    back +
      `<h1>Concepts</h1><section class="hero"><em>${studied.length} / ${cs.length} introduced</em>
 <div class="grid">${dist.map(([label, n]) => '<span>' + label + ' · ' + n + '</span>').join('')}</div></section>
 ${btn('Assign concepts & difficulty', 'manage()')}
 <details><summary>Weakest and strongest</summary><h2>Weakest</h2>${studied.slice(0, 4).map(conceptButton).join('') || 'No attempts yet.'}
 <h2>Strongest</h2>${studied.slice(-4).reverse().map(conceptButton).join('')}</details>
 <details><summary>Progress & formats</summary><p>Unseen accuracy · ${pct(ratio(fresh))} (n=${fresh.length})</p>
 ${spark(periods(events).map(([month, a]) => [month, ratio(a), a.length]))}
 <h2>By format</h2>${spark(
   formats
     .map((name) => [name, events.filter((e) => e.format === name)])
     .filter(([, a]) => a.length)
     .map(([name, a]) => [name, ratio(a), a.length]),
 )}</details>
 <h2>Explore</h2><input aria-label="Search concepts" placeholder="Search concepts" id="search" oninput="listConcepts()">
 ${selectBox('courseFilter', 'Subject', subjectChoices(), '', 'listConcepts()')}
 ${selectBox('level', 'Evidence', [['', 'All concepts'], ['review', 'Due or unresolved'], ['thin', 'Insufficient evidence'], ...optionsFor(stages)], '', 'listConcepts()')}
 <div id="concepts"></div>`,
  )
  listConcepts()
}
function listConcepts() {
  const term = field('search').toLowerCase(),
    level = field('level'),
    s = field('courseFilter')
  document.getElementById('concepts').innerHTML =
    allConcepts()
      .filter(
        (c) =>
          c.name.toLowerCase().includes(term) &&
          (s === '' || c.qs[0].s === +s) &&
          (level === '' ||
            String(c.level) === level ||
            (level === 'review' && (c.due || c.open.length)) ||
            (level === 'thin' && (c.evidence < 1 || !c.applied || !c.varied))),
      )
      .map(
        (c) =>
          conceptButton(c) +
          '<small>' +
          esc(courses[c.qs[0].s].name) +
          ' · Topic ' +
          (c.qs[0].t + 1) +
          ' · ' +
          c.due +
          ' due</small>',
      )
      .join('') || 'No matching concepts.'
}
function conceptPage(i) {
  const c = conceptAt(i),
    q = c.qs[0]
  const related = allConcepts()
    .filter((x) => x.qs[0].s === q.s && x.qs[0].t === q.t)
    .map(conceptIndex)
  const primary = c.qs.filter((q) => labelKey(q) === c.key)
  show(
    'concept',
    back +
      `<em>${esc(courses[q.s].name)} · Topic ${q.t + 1}</em><h1>${esc(c.name)}</h1>
 <section class="hero"><em>${stages[c.level]} · ${pct(c.score)} mastery</em><h2>${c.unique} / ${primary.length} distinct attempted</h2>
 <p>${c.events.length} attempts · ${c.days} successful days · ${c.sessions} successful sessions</p><small>Evidence · ${pct(c.evidence)} · ${c.due} due</small>
 ${btn('Practice this concept', 'practice([' + i + '])', 'lime')}</section>
 ${typeof diagramFor === 'function' ? diagramFor(c.name) : ''}
 ${typeof conceptHookFor === 'function' ? `<div class="hookBox"><label>Personal concept memory hook<input maxlength="240" placeholder="Add a mnemonic or core distinction for ${esc(c.name)}..." value="${esc(conceptHookFor(c.key))}" onchange="saveConceptHook('${c.key.replaceAll("'", "\\'")}',this.value)"></label></div>` : ''}
 ${decay(c)}
 ${btn('Explain it back', 'teach(' + i + ')')}${btn('Copy tutoring prompt', 'tutor(' + i + ',this)')}
 ${btn('Generate more practice', 'authorPage(' + i + ')')}
 ${btn('Add a variation', 'variation(' + i + ')')}
 ${btn('Interleave this chapter', 'practice([' + related.join(',') + '])')}
 <p>First attempts · ${pct(c.first)} · Latest ten · ${pct(c.recent)} · Unseen · ${pct(c.unseen)}</p>
 <p>Next challenge · ${skills[c.level]}</p>
 <p>Last successful recall · ${c.last ? when(c.last) : 'None dated'}</p>
 <p>Successful formats · ${c.kinds.join(', ') || 'None'}<br>Difficulty · ${c.diff.map((d) => levels[d]).join(', ') || 'None'}</p>
 <small>Only primary assignments earn evidence. Secondary assignments expand practice. ${!c.applied ? 'Application evidence still needed.' : ''} ${!c.varied ? 'Try another difficulty.' : ''}</small>
 <details><summary>Confidence</summary>${metrics(c.events)}</details>
 ${btn(c.open.length + ' open misconceptions', 'tracker(false,' + i + ')')}
 ${btn('All concepts', 'dashboard()')}`,
  )
}
function tracker(resolved = false, index = -1) {
  const issues = [...M.issues.values()]
    .filter((i) => (!resolved || i.status === 'Resolved') && (index < 0 || i.concept === conceptAt(index)))
    .sort((a, b) => b.latest.time - a.latest.time)
  const pairs = [...M.pairs.values()].filter((x) => x.count >= 2)
  show(
    'tracker',
    back +
      `<h1>${resolved ? 'Resolved' : 'Misconceptions'}</h1>
 <p>High-confidence errors are signals to investigate. Resolution requires successful recall on two separate days at least 24 hours after detection.</p>
 <h2>Confusion pairs</h2>${
   pairs
     .map((p) => {
       const cs = p.keys.map((k) => M.concepts.get(k))
       return btn(
         cs.map((c) => c.name).join(' vs ') + ' · ' + p.count + ' errors',
         'practice([' + cs.map(conceptIndex).join(',') + '])',
       )
     })
     .join('') || '<small>No repeated mapped confusions yet.</small>'
 }
 ${
   issues
     .map((issue) => {
       const e = issue.latest,
         q = bank[e.id]
       return `<article class="card"><em>${issue.status} · ${issue.count} × · ${confidence[e.conf]}</em>
  <h2>${esc(issue.concept.name)}</h2><small>${when(e.time)}</small><p>${esc(e.prompt || q.prompt)}</p>
  <p class="bad">Selected — ${esc(e.answer)}</p><p class="good">Key — ${esc(e.correct || correctText(q))}</p>
  <p>${esc(e.explanation || q.why || 'The original bank supplies an answer key only.')}</p>
  <label>My explanation<textarea maxlength="900" onchange="explainIssue('${e.token}',this.value)">${esc(profile.notes?.[e.token] || '')}</textarea></label>
  <details><summary>${issue.follow.length} later attempts</summary>${issue.follow.map((r) => '<p>' + when(r.time) + ' · ' + (r.ok ? 'Correct' : 'Incorrect') + ' · ' + esc(bank[r.id].prompt) + '</p>').join('')}</details>
  ${btn('Practice variations', 'practice([' + conceptIndex(issue.concept) + '])')}</article>`
     })
     .join('') || '<p>No matching misconceptions.</p>'
 }`,
  )
}
function manage() {
  const s = fieldIf('editS') ?? String(courses.indexOf(course))
  const t = document.getElementById('editor')?.dataset.s === s ? field('editT') : ''
  show(
    'manage',
    back +
      `<h1>Question assignments</h1><div id="editor" data-s="${s}">${filters('edit', { s, t })}</div>
 <small>Choose one or more questions. Assignments apply to this profile, including its previous attempts. Original questions stay intact.</small>
 <label>Primary concept, then optional secondary concepts<input id="names" maxlength="200" placeholder="Comma-separated · leave blank to keep"></label>
 ${selectBox('difficulty', 'Difficulty', [['', 'Keep existing'], ...optionsFor(levels)], '')}
 ${selectBox('kind', 'Original question format', [['', 'Keep existing'], ...formats.slice(0, 5).map((x) => [x, x]), ['Find the error', 'Find the error']], '')}
 ${btn('Apply to selected', 'assign()', 'primary')}
 <input placeholder="Search questions" aria-label="Search questions" oninput="filterRows(this.value)">
 <label><input type="checkbox" onchange="document.querySelectorAll('.assignment:not([hidden]) input').forEach(x=>x.checked=this.checked)"> Select visible</label>
 ${filtered({ s, t })
   .map(
     (q) =>
       `<label class="assignment card"><input type="checkbox" value="${q.id}">${esc(q.prompt)}<br><small>${esc(q.tags.join(', '))} · ${q.format} · ${levels[q.d]}</small></label>`,
   )
   .join('')}`,
  )
}
function fieldIf(id) {
  return document.getElementById(id)?.value
}
function filterRows(value) {
  document
    .querySelectorAll('.assignment')
    .forEach((row) => (row.hidden = !row.textContent.toLowerCase().includes(value.toLowerCase())))
}
function assign() {
  const tags = unique(
    field('names')
      .split(',')
      .map((x) => x.trim())
      .filter(Boolean),
  )
  for (const el of document.querySelectorAll('.assignment input:checked')) {
    const id = el.value,
      patch = (profile.tags[id] ??= {})
    if (tags.length) patch.tags = tags
    if (field('difficulty') !== '') patch.d = Number(field('difficulty'))
    if (field('kind') && !id.includes('x')) patch.format = field('kind')
  }
  if (commit()) {
    refresh()
    manage()
  }
}
function archive() {
  const sessions = new Map()
  for (const e of log) if (!e.legacy) sessions.set(e.sid, e)
  show(
    'archive',
    back +
      '<h1>Study sessions</h1>' +
      ([...sessions.values()]
        .reverse()
        .map((e) =>
          btn(when(e.time) + ' · ' + e.mode + (e.end ? '' : ' · partial'), "summaryPage('" + e.sid + "')"),
        )
        .join('') || 'No new sessions yet. Older quizzes are in course history.'),
  )
}
function summaryPage(sid) {
  refresh()
  const events = log.filter((e) => e.sid === sid),
    a = attemptedEvents(events),
    fresh = a.filter((e) => e.fresh)
  const first = unique(a.map((e) => e.id)).map((id) => M.byId[id][0])
  const before = model(
    bank,
    log.filter((e) => e.sid !== sid && e.time <= events[0].time),
    profile.opt,
    events[0].time,
  )
  const after = model(
    bank,
    log.filter((e) => e.time <= events[events.length - 1].time),
    profile.opt,
    events[events.length - 1].time,
  )
  const cs = unique(a.map((e) => after.concepts.get(labelKey(bank[e.id]))))
  const issues = [...after.issues.values()]
  const improved = cs.filter((c) => c.score > before.concepts.get(c.key).score)
  const weak = cs.filter((c) => c.level < 3 || c.open.length)
  const list = (xs) => esc(xs.map((c) => c.name).join(', ') || 'None')
  const mistakes = a.filter((e) => !e.ok)
  const focus =
    mistakes.find((e) => e.conf >= 3 && !e.help) ||
    mistakes[0] ||
    a.find((e) => weak.includes(after.concepts.get(labelKey(bank[e.id])))) ||
    a[0] ||
    events[0]
  const concept = M.concepts.get(labelKey(bank[focus.id]))
  const canPractice = plan(M, concept.qs, 'target').length > 0
  show(
    'summary',
    back +
      `<h1>Session review</h1><section class="hero"><em>${a.length} answered · ${events.length - a.length} skipped</em>
 <div class="big">${pct(ratio(events[0].mode === 'simulation' ? events : a))}</div><p>First ever on these items · ${pct(ratio(first))}<br>Previously unseen · ${pct(ratio(fresh))} (n=${fresh.length})</p></section>
 ${events[0].mode === 'simulation' ? examAnalysis(events) : ''}
 <p>New misconceptions · ${issues.filter((i) => i.first.sid === sid).length} · Resolved · ${issues.filter((i) => i.resolved?.sid === sid).length}</p>
 <p>Improved · ${list(improved)}</p><p>Further study · ${list(weak)}</p>
 <details><summary>Confidence calibration</summary>${metrics(a)}</details>
 ${forecastText(M, Object.values(bank))}
 ${btn('Recommended · Copy AI prompt for ' + concept.name, "copyConcept('" + focus.token + "',this)", 'primary')}
 ${canPractice ? btn('Practice ' + concept.name, 'practice([' + conceptIndex(concept) + '])') : btn('Study Today', 'today()')}
 ${events[0].manual ? btn('New manual quiz', 'openCourse(' + bank[events[0].id].s + ');setup(' + events[0].topic + ')') : ''}
 ${mistakes.length ? btn('Copy mistakes for AI', "copySession('" + sid + "',this)") : ''}
 ${events
   .map((e) => {
     const q = bank[e.id],
       card = e.card
     return `<article class="card"><em>${e.skip ? 'Skipped' : e.ok ? 'Correct' : 'Incorrect'} · ${confidence[e.conf]}</em>
  <p>${esc(q.prompt)}</p><p>Your answer — ${esc(e.answer)}</p>
 ${e.reason ? '<p>' + errorKinds[e.reason] + '</p>' : ''}
 ${e.out?.length ? '<small>Eliminated · ' + esc(e.out.map((i) => q.options[i]).join(' · ')) + '</small>' : ''}<p class="good">Correct — ${esc(correctText(q))}</p>
  <p>${esc(q.why || '')}</p>
  ${e.mode === 'teach' ? '<p>Checklist · ' + (e.checks || []).filter(Boolean).length + ' / 4</p>' : ''}
  ${e.flag ? '<p>★ Flagged for review</p>' : ''}
  ${
    e.skip
      ? ''
      : `<small>${e.help ? 'Assisted · ' : ''}${ratings[e.chosen || 0]} · ${e.mode === 'simulation' ? 'Exam simulation' : e.practiceOnly ? 'Extra exam practice' : when(card?.due)}</small>
  <details><summary>Review record</summary><pre>${esc(JSON.stringify(e, null, 2))}</pre></details>`
  }</article>`
   })
   .join('')}`,
  )
}
function copyConcept(token, button) {
  const e = log.find((event) => event.token === token)
  const q = bank[e.id]
  const subject = courses[q.s]
  const text = [
    `I'm a university psychology student studying ${subject.name} (${subject.topics[q.t].title}). Please explain ${q.tags[0]} to me in plain language, then give a precise university-level definition.`,
    'Question: ' + q.prompt,
    e.skip ? 'I skipped this question.' : 'My response: ' + e.answer,
    'Answer key: ' + correctText(q),
    q.why && 'Course explanation: ' + q.why,
    'Walk me through the reasoning behind the key. If my response was wrong, explain the distinction I missed. Give me a new example and a contrasting non-example.',
    'Finish with one unfamiliar application question. Wait for my answer before giving feedback.',
  ]
    .filter(Boolean)
    .join('\n\n')
  return copyReviewText(text, button)
}
function copySession(sid, button) {
  const text = [
    'Explain each error and give a memory tip.',
    ...log
      .filter((e) => e.sid === sid && !e.skip && !e.ok)
      .map(
        (e) =>
          bank[e.id].prompt + '\nMy answer: ' + e.answer + '\nCorrect answer: ' + correctText(bank[e.id]),
      ),
  ].join('\n\n')
  return copyReviewText(text, button)
}
async function copyReviewText(text, button) {
  try {
    if (window.StudyClipboard) window.StudyClipboard.copy(text)
    else await navigator.clipboard.writeText(text)
    button.textContent = 'Copied ✓ Paste into AI'
  } catch {
    const area = document.createElement('textarea')
    area.setAttribute('aria-label', 'Copy this text manually')
    area.value = text
    button.replaceWith(area)
    area.select()
  }
}

function variation(i) {
  const c = conceptAt(i)
  show(
    'variation',
    back +
      `<h1>Add a variation</h1><p>${esc(c.name)} · saved privately in this profile</p>
 <form onsubmit="saveVariation(${i});return false">
 ${selectBox('type', 'Format', optionsFor(formats), 0, 'variationFields()')}
 ${selectBox('depth', 'Difficulty', optionsFor(levels), 1)}
 <label>Prompt<textarea id="prompt" required maxlength="700"></textarea></label>
 <label><span id="answerLabel">Options · one per line, correct option first</span>
 <textarea id="options" required maxlength="1800"></textarea></label>
 <label id="multiCount" hidden>Number of correct options at the top<input id="count" type="number" value="2" min="2" max="7"></label>
 <label>Explanation<textarea id="why" required maxlength="1000"></textarea></label>
 <label>Secondary concepts<input id="secondary" maxlength="200" placeholder="Comma-separated"></label>
 <p id="invalid" role="alert"></p><button class="primary">Save variation</button></form>`,
  )
}
function variationFields() {
  const type = formats[field('type')]
  document.getElementById('multiCount').hidden = type !== 'Multi-select'
  document.getElementById('answerLabel').textContent =
    type === 'Recall'
      ? 'Accepted answers · one per line'
      : type === 'Explain'
        ? 'Model answer for self-assessment'
        : type === 'Multi-select'
          ? 'Options · one per line, all correct options first'
          : 'Options · one per line, correct option first'
}
function saveVariation(i) {
  const c = conceptAt(i),
    { s, t } = c.qs[0],
    format = formats[field('type')],
    prompt = field('prompt').trim(),
    why = field('why').trim()
  const text = field('options').trim()
  const options =
    format === 'Explain'
      ? [text]
      : text
          .split('\n')
          .map((x) => x.trim())
          .filter(Boolean)
  const count = format === 'Multi-select' ? +field('count') : 1
  const invalid = (msg) => (document.getElementById('invalid').textContent = msg)
  if (!prompt || !why || !text) return invalid('Fill in the prompt, answers and explanation.')
  if (Object.values(bank).some((q) => q.prompt.toLowerCase() === prompt.toLowerCase()))
    return invalid('This prompt already exists.')
  if (
    options.length > 8 ||
    new Set(options.map((x) => x.toLowerCase())).size !== options.length ||
    (!['Explain', 'Recall'].includes(format) && options.length <= count)
  )
    return invalid('Use up to eight distinct options and include at least one incorrect choice.')
  const id = variationId(s, 'local')
  profile.custom ??= {}
  profile.custom[id] = {
    id,
    s,
    t,
    d: +field('depth'),
    prompt,
    options,
    format,
    why,
    correct: Array.from({ length: count }, (_, k) => k),
    tags: unique([
      c.name,
      ...field('secondary')
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean),
    ]),
  }
  if (commit()) {
    refresh()
    conceptPage(i)
  }
}

function explainIssue(token, text) {
  profile.notes ??= {}
  profile.notes[token] = text
  commit()
}
