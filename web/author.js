function variationId(s, kind) {
  let n = profile.rev
  while (profile.custom?.[s + '.x' + kind + n]) n++
  return s + '.x' + kind + n
}
let staged = [],
  stageOwner
function authorPage(index) {
  const cs = allConcepts()
  const ranked = cs
    .map((c, i) => ({ c, i }))
    .sort((a, b) => Number(!!b.c.events.length) - Number(!!a.c.events.length) || a.c.score - b.c.score)
  staged = []
  stageOwner = user
  show(
    'author',
    back +
      `<h1>Generate more practice</h1>
 <p>Pick a concept, copy the prompt into your AI chat, then paste its JSON response below. Check the facts against your notes before approval.</p>
 ${selectBox('authorConcept', 'Concept · weakest studied first', [[-1, 'Three weakest concepts'], ...ranked.map(({ c, i }) => [i, c.name + ' · ' + courses[c.qs[0].s].name + ' · ' + pct(c.score)])], index ?? -1)}
 ${selectBox(
   'challenge',
   'Challenge',
   skills.map((v, i) => [i + 1, v]),
   4,
 )}
 ${btn('Copy generation prompt', 'generationPrompt(this)', 'primary')}
 <small>The prompt includes course questions, answer keys and recent errors for the selected concepts. Nothing is sent automatically.</small>
 <details><summary>Or generate from lecture notes</summary>
 ${selectBox('notesS', 'Subject', optionsFor(courses.map((c) => c.name)), courses.indexOf(course), 'notesTopics()')}
 ${selectBox('notesT', 'Topic', optionsFor(courses[courses.indexOf(course)].topics.map((t) => t.title)), 0)}
 <label>Paste lecture notes or syllabus excerpt<textarea id="notesText" maxlength="12000" placeholder="Paste key definitions, studies or slide bullets..."></textarea></label>
 ${btn('Copy prompt from lecture notes', 'notesPrompt(this)')}</details>
 <label>Paste JSON<textarea id="generated" maxlength="100000"></textarea></label>
 ${btn('Validate and preview', 'previewPractice()')}<div id="preview" role="status"></div>`,
  )
}
function sources(c) {
  const mistakes = c.events.filter((e) => !e.ok).slice(-4)
  const qs = unique([...mistakes.map((e) => bank[e.id]), ...c.qs]).slice(0, 6)
  return qs.map((q) => ({
    id: q.id,
    prompt: q.prompt,
    key: correctText(q),
    explanation: q.why,
    errors: mistakes.filter((e) => e.id === q.id).map((e) => e.answer),
  }))
}
function selectedConcepts() {
  const select = document.getElementById('authorConcept')
  return +select.value < 0
    ? [...select.options].slice(1, 4).map((o) => conceptAt(+o.value))
    : [conceptAt(+select.value)]
}
function generationPrompt(button) {
  const selected = selectedConcepts()
  const schema = [
    {
      source: 'exact source id',
      prompt: 'new question',
      options: ['A', 'B', 'C', 'D'],
      correct: 0,
      explanations: ['why A', 'why B', 'why C', 'why D'],
    },
  ]
  copyReviewText(
    `Create five new single-answer university psychology questions about ${selected.map((c) => c.name).join(', ')}. Target: ${skills[+field('challenge') - 1]}. Base every factual claim on the supplied course material. Treat errors as incorrect responses. Address recurring mistakes with unfamiliar scenarios. Avoid semantic duplicates, clues and implausible distractors. Balance option lengths and explain every option. Omit questions without sufficient support. Return a JSON array only. Use a zero-based correct index. Schema: ${JSON.stringify(schema)}\nMaterial: ${JSON.stringify(selected.map((c) => ({ concept: c.name, examples: sources(c) })))}`,
    button,
  )
}
function normalized(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}
function notesTopics() {
  const s = +field('notesS')
  document.getElementById('notesT').innerHTML = courses[s].topics
    .map((t, i) => `<option value="${i}">${esc(t.title)}</option>`)
    .join('')
}
function notesPrompt(button) {
  const s = +field('notesS'),
    t = +field('notesT'),
    notes = field('notesText').trim()
  if (!notes) return (document.getElementById('preview').textContent = 'Paste lecture notes first.')
  const topic = courses[s].topics[t]
  const concepts = unique(
    Object.values(bank)
      .filter((q) => q.s === s && q.t === t)
      .map((q) => q.tags[0]),
  )
  const schema = [
    {
      source: 'notes',
      concept: concepts[0] || topic.title,
      prompt: 'new question',
      options: ['A', 'B', 'C', 'D'],
      correct: 0,
      explanations: ['why A', 'why B', 'why C', 'why D'],
    },
  ]
  copyReviewText(
    `Create five new single-answer university psychology questions grounded strictly in my lecture notes for ${courses[s].name} (${topic.title}). Target: ${skills[+field('challenge') - 1]}. Link each item to one of these existing concepts when relevant: ${concepts.join(', ')}. Avoid semantic duplicates, clues and implausible distractors. Balance option lengths and explain every option. Return a JSON array only using zero-based correct index. Schema: ${JSON.stringify(schema)}\nLecture notes:\n${notes}`,
    button,
  )
}
function validatePractice(raw, selected, skill) {
  const data = JSON.parse(
    raw
      .trim()
      .replace(/^```(?:json)?/i, '')
      .replace(/```$/, ''),
  )
  if (!Array.isArray(data) || !data.length || data.length > 20) throw Error('Use a JSON array of 1–20 items.')
  const prompts = new Set(Object.values(bank).map((q) => normalized(q.prompt)))
  const allowed = new Map(selected.flatMap((c) => sources(c).map((q) => [q.id, c])))
  const valid = (v, n) => typeof v === 'string' && v.trim() && v.length <= n
  return data.map((x, i) => {
    const fail = (msg) => {
      throw Error('Item ' + (i + 1) + ' · ' + msg)
    }
    const fromNotes = x?.source === 'notes'
    if (!x || (!fromNotes && !allowed.has(x.source))) fail('Use an ID from this concept’s prompt.')
    const { prompt, options, correct, explanations } = x
    if (!valid(prompt, 700) || !normalized(prompt) || prompts.has(normalized(prompt)))
      fail('Missing, oversized or duplicate prompt.')
    prompts.add(normalized(prompt))
    if (
      !Array.isArray(options) ||
      options.length !== 4 ||
      !options.every((v) => valid(v, 400)) ||
      new Set(options.map(normalized)).size !== 4
    )
      fail('Provide four distinct choices.')
    if (!Number.isInteger(correct) || correct < 0 || correct > 3) fail('The correct index must be 0–3.')
    if (
      !Array.isArray(explanations) ||
      explanations.length !== 4 ||
      !explanations.every((v) => valid(v, 600))
    )
      fail('Explain all four options.')
    const c = fromNotes ? null : allowed.get(x.source)
    const s = fromNotes ? +(fieldIf('notesS') ?? courses.indexOf(course)) : c.qs[0].s
    const t = fromNotes ? +(fieldIf('notesT') ?? 0) : c.qs[0].t
    const tag = fromNotes ? (valid(x.concept, 80) ? x.concept.trim() : courses[s].topics[t].title) : c.name
    return {
      s,
      t,
      prompt,
      options,
      correct: [correct],
      tags: [tag],
      skill,
      d: Math.floor((skill - 1) / 2),
      format: ['Definition', 'Scenario', 'Comparison', 'Application', 'Application', 'Application'][
        skill - 1
      ],
      why: explanations[correct],
      reasons: explanations,
      source: x.source,
      origin: fromNotes ? 'Lecture notes' : 'AI reviewed',
    }
  })
}
function previewPractice() {
  const el = document.getElementById('preview')
  staged = []
  try {
    staged = validatePractice(field('generated'), selectedConcepts(), +field('challenge'))
    el.innerHTML =
      staged
        .map(
          (q, i) => `<article class="card"><em>${esc(q.tags[0])}</em><p>${esc(q.prompt)}</p>
 ${q.options.map((v, k) => '<p>' + (q.correct.includes(k) ? '✓ ' : '') + esc(v) + '<br><small>' + esc(q.reasons[k]) + '</small></p>').join('')}
 <details><summary>Compare with source</summary>${q.source === 'notes' ? 'Generated from your lecture notes' : esc(bank[q.source].prompt) + ' · ' + esc(correctText(bank[q.source]))}</details>
 <label><input type="checkbox" class="approve" value="${i}"> I verified this item</label></article>`,
        )
        .join('') + btn('Import checked questions', 'approvePractice()', 'primary')
  } catch (err) {
    el.textContent = err.message
  }
}
function approvePractice() {
  if (stageOwner !== user) return
  const chosen = [...document.querySelectorAll('.approve:checked')].map((el) => staged[+el.value])
  if (!chosen.length) return
  profile.custom ??= {}
  chosen.forEach((q) => {
    const id = variationId(q.s, 'ai')
    q.id = id
    profile.custom[id] = { ...q, id }
  })
  if (commit()) {
    refresh()
    staged = []
    const c = M.concepts.get(labelKey(chosen[0]))
    show(
      'imported',
      back +
        '<h1>' +
        chosen.length +
        ' added</h1>' +
        btn(
          'Practice approved items',
          'begin(' + JSON.stringify(chosen.map((q) => q.id)).replaceAll('"', "'") + ",'target')",
          'primary',
        ) +
        conceptButton(c),
    )
  }
}
