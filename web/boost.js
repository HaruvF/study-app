// High-leverage study tools: personal memory hooks, schematic concept diagrams,
// 48-hour pre-exam triage, why-is-this-wrong drills, global search & starred
// bookmarks, rapid psychology matching decks, weak-spot AI study guide,
// read-aloud TTS and local daily reminders.

function hookFor(id) {
  return profile.hooks?.[id] || ''
}
function conceptHookFor(key) {
  return profile.conceptHooks?.[key] || ''
}
function saveHook(id, text) {
  profile.hooks ??= {}
  const clean = text.trim()
  if (clean) profile.hooks[id] = clean
  else delete profile.hooks[id]
  commit()
}
function saveConceptHook(key, text) {
  profile.conceptHooks ??= {}
  const clean = text.trim()
  if (clean) profile.conceptHooks[key] = clean
  else delete profile.conceptHooks[key]
  commit()
}
function hookBox(q) {
  const key = labelKey(q),
    qHook = hookFor(q.id),
    cHook = conceptHookFor(key)
  return `<div class="hookBox">
 ${cHook ? `<p><small>Concept hook (${esc(q.tags[0])}) — ${esc(cHook)}</small></p>` : ''}
 <label>Personal memory hook · hidden until feedback<input maxlength="240" placeholder="Add a 1-line mnemonic or rule of thumb..." value="${esc(qHook)}" onchange="saveHook('${q.id}',this.value)"></label></div>`
}

// Schematic inline SVG diagrams for high-yield psychology frameworks.
// Shown only after answering (in feedback) or on concept pages so exam-style
// text-only retrieval is preserved.
const DIAGRAMS = [
  {
    match: /operant|reinforcement|punishment|skinner/i,
    title: 'Operant conditioning matrix',
    svg: `<svg viewBox="0 0 320 148" role="img" aria-label="Operant conditioning 2 by 2 matrix">
 <rect x="82" y="24" width="114" height="56" rx="8" fill="rgba(56,135,96,.16)" stroke="currentColor" stroke-opacity=".35"/>
 <rect x="200" y="24" width="114" height="56" rx="8" fill="rgba(175,64,46,.14)" stroke="currentColor" stroke-opacity=".35"/>
 <rect x="82" y="84" width="114" height="56" rx="8" fill="rgba(56,135,96,.16)" stroke="currentColor" stroke-opacity=".35"/>
 <rect x="200" y="84" width="114" height="56" rx="8" fill="rgba(175,64,46,.14)" stroke="currentColor" stroke-opacity=".35"/>
 <g fill="currentColor" font-size="11" text-anchor="middle" font-family="system-ui,sans-serif">
  <text x="139" y="15" font-weight="700">Reinforcement (↑)</text>
  <text x="257" y="15" font-weight="700">Punishment (↓)</text>
  <text x="40" y="55" font-weight="700">Add (+)</text>
  <text x="40" y="115" font-weight="700">Remove (−)</text>
  <text x="139" y="48" font-weight="700">Positive Reinf.</text><text x="139" y="64" opacity=".8">Add pleasant</text>
  <text x="257" y="48" font-weight="700">Positive Punish.</text><text x="257" y="64" opacity=".8">Add aversive</text>
  <text x="139" y="108" font-weight="700">Negative Reinf.</text><text x="139" y="124" opacity=".8">Remove aversive</text>
  <text x="257" y="108" font-weight="700">Negative Punish.</text><text x="257" y="124" opacity=".8">Remove pleasant</text>
 </g></svg>`,
  },
  {
    match: /lobe|cortex|broca|wernicke|cerebellum|hippocampus|amygdala|frontal|parietal|occipital|temporal/i,
    title: 'Brain lobes & key functions',
    svg: `<svg viewBox="0 0 320 144" role="img" aria-label="Schematic map of brain lobes">
 <path d="M40,92 C36,42 78,18 134,18 L138,74 L48,96 Z" fill="rgba(56,135,96,.18)" stroke="currentColor" stroke-opacity=".4"/>
 <path d="M134,18 C186,16 226,28 242,56 L192,76 L138,74 Z" fill="rgba(225,178,68,.2)" stroke="currentColor" stroke-opacity=".4"/>
 <path d="M242,56 C272,68 274,102 246,112 L206,102 L192,76 Z" fill="rgba(175,64,46,.16)" stroke="currentColor" stroke-opacity=".4"/>
 <path d="M84,92 L192,76 L206,108 C176,120 116,118 84,104 Z" fill="rgba(88,119,105,.2)" stroke="currentColor" stroke-opacity=".4"/>
 <ellipse cx="222" cy="122" rx="30" ry="14" fill="rgba(120,120,120,.2)" stroke="currentColor" stroke-opacity=".4"/>
 <g fill="currentColor" font-size="10.5" text-anchor="middle" font-family="system-ui,sans-serif">
  <text x="88" y="48" font-weight="700">Frontal</text><text x="88" y="61" opacity=".8">Exec · Broca</text>
  <text x="182" y="45" font-weight="700">Parietal</text><text x="182" y="58" opacity=".8">Touch · Space</text>
  <text x="242" y="88" font-weight="700">Occipital</text><text x="242" y="100" opacity=".8">Vision</text>
  <text x="148" y="99" font-weight="700">Temporal</text><text x="148" y="111" opacity=".8">Hear · Wernicke</text>
  <text x="222" y="126" font-weight="700">Cerebellum</text>
 </g></svg>`,
  },
  {
    match: /neuron|synap|axon|dendrite|myelin|action potential|neurotransmitter|dopamine|serotonin/i,
    title: 'Neuron signal pathway',
    svg: `<svg viewBox="0 0 320 96" role="img" aria-label="Neuron signal direction from dendrites to synapse">
 <g fill="none" stroke="currentColor" stroke-width="2">
  <path d="M22,26 L44,44 M18,46 L44,46 M22,66 L44,48"/>
  <circle cx="58" cy="46" r="14" fill="rgba(56,135,96,.18)"/>
  <line x1="72" y1="46" x2="232" y2="46"/>
  <rect x="92" y="37" width="32" height="18" rx="6" fill="rgba(225,178,68,.24)"/>
  <rect x="134" y="37" width="32" height="18" rx="6" fill="rgba(225,178,68,.24)"/>
  <rect x="176" y="37" width="32" height="18" rx="6" fill="rgba(225,178,68,.24)"/>
  <path d="M232,46 L252,32 M232,46 L254,46 M232,46 L252,60"/>
  <path d="M276,28 C268,40 268,52 276,64" stroke-dasharray="3 3"/>
 </g>
 <g fill="currentColor" font-size="10" text-anchor="middle" font-family="system-ui,sans-serif">
  <text x="32" y="84">Dendrites</text><text x="58" y="24">Soma</text>
  <text x="150" y="24">Myelin + Axon (→)</text><text x="246" y="84">Terminals</text>
  <text x="292" y="50" font-weight="700">Synapse</text>
 </g></svg>`,
  },
  {
    match: /working memory|short-term|long-term|sensory memory|baddeley|atkinson|encoding|consolidation|phonological/i,
    title: 'Memory flow model',
    svg: `<svg viewBox="0 0 320 92" role="img" aria-label="Sensory to working to long term memory model">
 <g stroke="currentColor" stroke-opacity=".45">
  <rect x="8" y="22" width="76" height="44" rx="8" fill="rgba(88,119,105,.15)"/>
  <rect x="114" y="14" width="96" height="60" rx="8" fill="rgba(225,178,68,.22)"/>
  <rect x="238" y="22" width="74" height="44" rx="8" fill="rgba(56,135,96,.2)"/>
  <path d="M84,44 L112,44 M210,36 L236,36 M236,54 L210,54" fill="none" stroke-width="2"/>
 </g>
 <g fill="currentColor" font-size="10" text-anchor="middle" font-family="system-ui,sans-serif">
  <text x="46" y="42" font-weight="700">Sensory</text><text x="46" y="55" opacity=".8">ms–sec</text>
  <text x="162" y="34" font-weight="700">Working / STM</text><text x="162" y="48" opacity=".8">Central Exec</text><text x="162" y="61" opacity=".8">Loop + Sketchpad</text>
  <text x="275" y="42" font-weight="700">Long-Term</text><text x="275" y="55" opacity=".8">Unlimited</text>
  <text x="98" y="36" font-size="9">Attn</text><text x="224" y="28" font-size="9">Encode</text><text x="224" y="68" font-size="9">Retrieve</text>
 </g></svg>`,
  },
  {
    match: /piaget|sensorimotor|preoperational|concrete operational|formal operational|assimilation|accommodation|object permanence/i,
    title: 'Piaget’s cognitive stages',
    svg: `<svg viewBox="0 0 320 90" role="img" aria-label="Piaget four stages of cognitive development">
 <g stroke="currentColor" stroke-opacity=".4">
  <rect x="6" y="18" width="72" height="54" rx="8" fill="rgba(88,119,105,.15)"/>
  <rect x="84" y="18" width="74" height="54" rx="8" fill="rgba(225,178,68,.18)"/>
  <rect x="164" y="18" width="74" height="54" rx="8" fill="rgba(56,135,96,.18)"/>
  <rect x="244" y="18" width="70" height="54" rx="8" fill="rgba(56,135,96,.28)"/>
 </g>
 <g fill="currentColor" font-size="9.5" text-anchor="middle" font-family="system-ui,sans-serif">
  <text x="42" y="34" font-weight="700">Sensorimotor</text><text x="42" y="48" opacity=".8">0–2 yrs</text><text x="42" y="61" opacity=".8">Obj. perm.</text>
  <text x="121" y="34" font-weight="700">Preoperat.</text><text x="121" y="48" opacity=".8">2–7 yrs</text><text x="121" y="61" opacity=".8">Egocentrism</text>
  <text x="201" y="34" font-weight="700">Concrete Op.</text><text x="201" y="48" opacity=".8">7–11 yrs</text><text x="201" y="61" opacity=".8">Conservation</text>
  <text x="279" y="34" font-weight="700">Formal Op.</text><text x="279" y="48" opacity=".8">12+ yrs</text><text x="279" y="61" opacity=".8">Abstract</text>
 </g></svg>`,
  },
]
function diagramFor(source) {
  const text =
    typeof source === 'string'
      ? source
      : [source.prompt, ...(source.tags || []), source.why || ''].join(' ')
  const hit = DIAGRAMS.find((d) => d.match.test(text))
  return hit
    ? `<figure class="diagram"><figcaption>${esc(hit.title)}</figcaption>${hit.svg}</figure>`
    : ''
}

// Starred / high-yield bookmarks & global search
const isStarred = (id) => Boolean(profile.starred?.[id])
function toggleStar(id, el) {
  profile.starred ??= {}
  if (profile.starred[id]) delete profile.starred[id]
  else profile.starred[id] = Date.now()
  if (commit() && el) {
    const on = isStarred(id)
    el.textContent = on ? '★' : '☆'
    el.setAttribute('aria-pressed', String(on))
  }
}
function starredIds(s = '') {
  return Object.keys(profile.starred || {}).filter((id) => bank[id] && (s === '' || bank[id].s === +s))
}
function practiceStarred(s = '') {
  const ids = shuffle(starredIds(s))
  if (!ids.length) return searchPage(true)
  begin(ids, 'starred')
}
function searchPage(onlyStarred = false) {
  refresh()
  show(
    'search',
    back +
      `<h1>Search & starred</h1>
 <p class="muted">Find any question across all courses and star high-yield exam items.</p>
 <input id="qSearch" aria-label="Search questions" placeholder="Search questions, answers or concepts..." oninput="renderSearch()">
 ${selectBox('qCourse', 'Subject', subjectChoices(), '', 'renderSearch()')}
 <label><input type="checkbox" id="qStar" ${onlyStarred ? 'checked' : ''} onchange="renderSearch()"> Starred only (${starredIds().length})</label>
 <div id="qActions"></div><div id="qResults"></div>`,
  )
  renderSearch()
}
function renderSearch() {
  const term = (fieldIf('qSearch') || '').trim().toLowerCase(),
    s = fieldIf('qCourse') ?? '',
    only = Boolean(document.getElementById('qStar')?.checked)
  const stars = starredIds(s)
  document.getElementById('qActions').innerHTML = stars.length
    ? btn('Practice ' + stars.length + ' starred question' + (stars.length === 1 ? '' : 's') + ' →', `practiceStarred('${s}')`, 'primary')
    : ''
  const matches = Object.values(bank).filter((q) => {
    if (s !== '' && q.s !== +s) return false
    if (only && !isStarred(q.id)) return false
    if (!term) return only
    return (
      q.prompt.toLowerCase().includes(term) ||
      q.options.some((o) => o.toLowerCase().includes(term)) ||
      q.tags.some((t) => t.toLowerCase().includes(term))
    )
  })
  const shown = matches.slice(0, 60)
  document.getElementById('qResults').innerHTML = !term && !only
    ? `<p class="muted">Type a keyword to search ${Object.keys(bank).length} questions, or check “Starred only”.</p>`
    : shown.length
      ? `<p class="muted">Showing ${shown.length} of ${matches.length} matching questions.</p>` +
        shown
          .map(
            (q) =>
              `<article class="card"><div class="row"><em>${esc(courses[q.s].name)} · Topic ${q.t + 1}</em><button class="iconBtn" aria-label="Star question" aria-pressed="${isStarred(q.id)}" onclick="toggleStar('${q.id}',this)">${isStarred(q.id) ? '★' : '☆'}</button></div>` +
              `<p><strong>${esc(q.prompt)}</strong></p><p class="good">${esc(correctText(q))}</p>` +
              (hookFor(q.id) ? `<small>Hook — ${esc(hookFor(q.id))}</small>` : '') +
              `</article>`,
          )
          .join('')
      : '<p>No matching questions.</p>'
}

// 48-hour pre-exam triage mode (loop until cleared, leaves FSRS intact)
function triageCandidates(s = '') {
  const qs = Object.values(bank).filter((q) => s === '' || q.s === +s)
  const urgent = [],
    seen = new Set()
  const add = (q, tag) => {
    if (!q || seen.has(q.id)) return
    seen.add(q.id)
    urgent.push({ id: q.id, tag })
  }
  for (const issue of M.issues.values())
    if (issue.status !== 'Resolved' && (s === '' || bank[issue.latest.id]?.s === +s))
      add(bank[issue.latest.id], 'Open misconception')
  for (const q of qs) {
    const last = M.byId[q.id]?.at(-1)
    if (last && !last.ok) add(q, 'Last answer wrong')
  }
  for (const q of qs
    .filter((q) => M.cards[q.id] && Number.isFinite(M.recall[q.id]))
    .sort((a, b) => M.recall[a.id] - M.recall[b.id])) {
    if (urgent.length >= 25) break
    add(q, 'Low recall · ' + pct(M.recall[q.id]))
  }
  for (const id of starredIds(s)) {
    if (urgent.length >= 30) break
    add(bank[id], 'Starred')
  }
  return urgent.slice(0, 30)
}
function triageSetup(s = String(courses.indexOf(course))) {
  refresh()
  const active = profile.triage
  show(
    'triageSetup',
    back +
      `<h1>48-hour exam triage</h1>
 <p>Rapid cram loop pulling only open misconceptions, incorrect last answers, lowest-recall cards and starred items. Leaves long-term FSRS dates untouched.</p>
 ${active?.queue?.length ? btn('Resume triage · ' + active.queue.length + ' left', 'triagePage()', 'primary') : ''}
 ${selectBox('triageS', 'Subject', subjectChoices(), s)}
 ${btn('Start triage loop →', "startTriage(field('triageS'))", 'lime')}`,
  )
}
function startTriage(s = '') {
  refresh()
  const queue = triageCandidates(s)
  if (!queue.length)
    return show(
      'empty',
      back +
        '<h1>No urgent triage cards</h1><p>No open misconceptions, incorrect answers or low-recall cards found for this scope.</p>' +
        btn('Study Today', 'today()'),
    )
  profile.triage = { s, queue, cleared: 0, total: queue.length, revealed: false }
  if (commit()) triagePage()
}
function triagePage() {
  const t = profile.triage
  if (!t || !t.queue.length)
    return show(
      'triageDone',
      back +
        '<h1>Triage cleared</h1><section class="hero"><em>48-hour cram complete</em><h2>' +
        (t?.cleared || 0) +
        ' cards cleared</h2><p>Your FSRS schedule was left intact.</p></section>' +
        btn('Back to course', 'returnHome()', 'primary'),
    )
  const item = t.queue[0],
    q = bank[item.id]
  show(
    'triage',
    `<header>${btn('‹ Exit triage', 'returnHome()', 'plain')}${t.cleared} cleared · ${t.queue.length} left</header>
 <div class="track"><i style="width:${(100 * t.cleared) / Math.max(1, t.total)}%"></i></div>
 <p><em>${esc(item.tag)} · ${esc(courses[q.s].name)}</em></p>
 <h2>${esc(q.prompt)}</h2>
 ${
   t.revealed
     ? `<section class="card"><p class="good"><strong>${esc(correctText(q))}</strong></p><p>${esc(q.why || '')}</p>${q.tip ? `<div class="tipBox"><em>💡 Memory tip</em><p>${esc(q.tip)}</p></div>` : ''}${diagramFor(q)}${hookBox(q)}</section>
 <div class="grid">${btn('Still shaky · re-queue', 'triageMark(false)')}${btn('Got it · clear ✓', 'triageMark(true)', 'primary')}</div>`
     : btn('Reveal answer', 'triageReveal()', 'primary')
 }`,
  )
}
function triageReveal() {
  if (!profile.triage) return
  profile.triage.revealed = true
  if (commit()) triagePage()
}
function triageMark(gotIt) {
  const t = profile.triage
  if (!t || !t.queue.length) return
  const head = t.queue.shift()
  if (gotIt) t.cleared++
  else t.queue.push(head)
  t.revealed = false
  if (!t.queue.length) delete profile.triage
  if (commit()) triagePage()
}

// "Why is this wrong?" anti-memorization drill
let whyState = null
function whyWrongSetup() {
  refresh()
  show(
    'whySetup',
    back +
      `<h1>Why is this wrong?</h1>
 <p>Break verbatim answer memorization: inspect a plausible distractor from an existing question and explain why it is incorrect before checking the key.</p>
 ${selectBox('whyS', 'Subject', subjectChoices(), String(courses.indexOf(course)))}
 ${btn('Start 10-question drill →', "startWhyWrong(field('whyS'))", 'primary')}`,
  )
}
function startWhyWrong(s = '') {
  refresh()
  const mcqs = Object.values(bank).filter(
    (q) => (s === '' || q.s === +s) && q.options.length >= 2 && q.options.length > q.correct.length,
  )
  // Prefer questions already answered correctly so we break surface memorization
  const familiar = shuffle(mcqs.filter((q) => M.byId[q.id]?.some((e) => e.ok)))
  const rest = shuffle(mcqs.filter((q) => !M.byId[q.id]?.some((e) => e.ok)))
  const picked = familiar.concat(rest).slice(0, 10)
  if (!picked.length) return whyWrongSetup()
  whyState = {
    items: picked.map((q) => {
      const distractors = q.options.map((_, i) => i).filter((i) => !q.correct.includes(i))
      const d = distractors[Math.floor(Math.random() * distractors.length)]
      return { id: q.id, d }
    }),
    k: 0,
    revealed: false,
    score: 0,
    note: '',
  }
  whyWrongPage()
}
function whyWrongPage() {
  if (!whyState) return whyWrongSetup()
  if (whyState.k >= whyState.items.length)
    return show(
      'whyDone',
      back +
        `<h1>Drill complete</h1><section class="hero"><em>Why is this wrong?</em><h2>${whyState.score} / ${whyState.items.length}</h2><p>Explaining why distractors fail deepens conceptual discrimination.</p></section>` +
        btn('Another drill', 'whyWrongSetup()', 'primary') +
        btn('Back to course', 'returnHome()'),
    )
  const cur = whyState.items[whyState.k],
    q = bank[cur.id]
  show(
    'whyWrong',
    `<header>${btn('‹ Exit', 'returnHome()', 'plain')}${whyState.k + 1} / ${whyState.items.length}</header>
 <div class="track"><i style="width:${(100 * whyState.k) / whyState.items.length}%"></i></div>
 <p><em>${esc(courses[q.s].name)} · Topic ${q.t + 1}</em></p>
 <h2>${esc(q.prompt)}</h2>
 <article class="card"><em class="bad">Incorrect option</em><p><strong>${esc(q.options[cur.d])}</strong></p>
 <p class="muted">Why is this option wrong, and what makes the true answer right?</p></article>
 ${
   !whyState.revealed
     ? `<label>Your reasoning (optional)<textarea maxlength="600" oninput="whyState.note=this.value">${esc(whyState.note)}</textarea></label>` +
       btn('Reveal key & explanation', 'revealWhyWrong()', 'primary')
     : `<section class="card"><p class="good"><strong>Correct answer — ${esc(correctText(q))}</strong></p>
 ${q.reasons?.[cur.d] ? `<p class="bad">Why distractor fails — ${esc(q.reasons[cur.d])}</p>` : ''}
 ${q.why ? `<p>${esc(q.why)}</p>` : ''}
 ${q.tip ? `<div class="tipBox"><em>💡 Memory tip</em><p>${esc(q.tip)}</p></div>` : ''}
 ${diagramFor(q)}${hookBox(q)}</section>
 <div class="grid">${btn('Wasn’t sure', 'markWhyWrong(false)')}${btn('I knew why ✓', 'markWhyWrong(true)', 'primary')}</div>`
 }`,
  )
}
function revealWhyWrong() {
  if (!whyState) return
  whyState.revealed = true
  whyWrongPage()
}
function markWhyWrong(ok) {
  if (!whyState) return
  if (ok) whyState.score++
  whyState.k++
  whyState.revealed = false
  whyState.note = ''
  whyWrongPage()
}

// High-yield psychology quick-match decks
const MATCH_DECKS = [
  {
    name: 'Brain regions & functions',
    pairs: [
      ['Hippocampus', 'Consolidates new explicit memories'],
      ['Amygdala', 'Emotional salience and fear conditioning'],
      ['Broca’s area', 'Speech production (left frontal)'],
      ['Wernicke’s area', 'Language comprehension (left temporal)'],
      ['Cerebellum', 'Motor coordination and balance'],
      ['Prefrontal cortex', 'Executive control and planning'],
      ['Occipital lobe', 'Primary visual processing'],
      ['Hypothalamus', 'Homeostasis, hunger and endocrine link'],
    ],
  },
  {
    name: 'Classic theorists & concepts',
    pairs: [
      ['Pavlov', 'Classical conditioning of reflexes'],
      ['Skinner', 'Operant conditioning & schedules'],
      ['Bandura', 'Observational social learning (Bobo doll)'],
      ['Piaget', 'Stages of cognitive development'],
      ['Vygotsky', 'Zone of proximal development'],
      ['Bowlby', 'Attachment theory & internal working models'],
      ['Wundt', 'First psychology lab & introspection'],
      ['Freud', 'Psychoanalysis & unconscious drives'],
    ],
  },
  {
    name: 'Developmental stages & milestones',
    pairs: [
      ['Sensorimotor (0–2)', 'Object permanence develops'],
      ['Preoperational (2–7)', 'Symbolic play & egocentrism'],
      ['Concrete operational (7–11)', 'Conservation & logical operations'],
      ['Formal operational (12+)', 'Hypothetical-deductive reasoning'],
      ['Trust vs. mistrust', 'Erikson infancy crisis'],
      ['Identity vs. role confusion', 'Erikson adolescence crisis'],
      ['Secure attachment', 'Distressed at separation, soothed on return'],
    ],
  },
  {
    name: 'Research methods & validity',
    pairs: [
      ['Internal validity', 'Confidence that IV caused DV change'],
      ['External validity', 'Generalizability beyond the sample'],
      ['Construct validity', 'Test measures the intended theoretical trait'],
      ['Test-retest reliability', 'Consistency of scores across time'],
      ['Random assignment', 'Controls confounding between groups'],
      ['Double-blind design', 'Prevents experimenter & participant bias'],
    ],
  },
]
let matchState = null
function matchSetup() {
  show(
    'matchSetup',
    back +
      `<h1>Quick-match drills</h1>
 <p>Rapidly match high-yield psychology pairs: brain regions, theorists, developmental stages and research methods.</p>
 ${MATCH_DECKS.map((d, i) => btn(d.name + ' · ' + d.pairs.length + ' pairs', 'startMatch(' + i + ')')).join('')}`,
  )
}
function startMatch(i) {
  const deck = MATCH_DECKS[i]
  const chosen = shuffle(deck.pairs.slice()).slice(0, 5)
  matchState = {
    deck: i,
    name: deck.name,
    pairs: chosen,
    left: shuffle(chosen.map((_, k) => k)),
    right: shuffle(chosen.map((_, k) => k)),
    done: [],
    selLeft: null,
    selRight: null,
    misses: 0,
    flash: '',
  }
  matchPage()
}
function matchPage() {
  const m = matchState
  if (!m) return matchSetup()
  if (m.done.length === m.pairs.length)
    return show(
      'matchDone',
      back +
        `<h1>Round complete</h1><section class="hero"><em>${esc(m.name)}</em><h2>${m.pairs.length} / ${m.pairs.length} matched</h2><p>${m.misses} mistake${m.misses === 1 ? '' : 's'}</p></section>` +
        btn('Play again', 'startMatch(' + m.deck + ')', 'primary') +
        btn('All match decks', 'matchSetup()'),
    )
  show(
    'match',
    `<header>${btn('‹ Decks', 'matchSetup()', 'plain')}${m.done.length} / ${m.pairs.length} matched</header>
 <h2>${esc(m.name)}</h2><p class="muted" role="status">${esc(m.flash || 'Tap one term on the left and its match on the right.')}</p>
 <div class="grid matchGrid"><div>${m.left
   .map((id) => {
     const done = m.done.includes(id),
       on = m.selLeft === id
     return `<button class="${done ? 'matchDone' : on ? 'chosen' : ''}" ${done ? 'disabled' : ''} onclick="pickMatch('L',${id})">${esc(m.pairs[id][0])}</button>`
   })
   .join('')}</div><div>${m.right
     .map((id) => {
       const done = m.done.includes(id),
         on = m.selRight === id
       return `<button class="${done ? 'matchDone' : on ? 'chosen' : ''}" ${done ? 'disabled' : ''} onclick="pickMatch('R',${id})">${esc(m.pairs[id][1])}</button>`
     })
     .join('')}</div></div>`,
  )
}
function pickMatch(side, id) {
  const m = matchState
  if (!m || m.done.includes(id)) return
  if (side === 'L') m.selLeft = id
  else m.selRight = id
  if (m.selLeft != null && m.selRight != null) {
    if (m.selLeft === m.selRight) {
      m.done.push(m.selLeft)
      m.flash = 'Matched: ' + m.pairs[m.selLeft][0]
    } else {
      m.misses++
      m.flash = 'Not a match — try again.'
    }
    m.selLeft = m.selRight = null
  }
  matchPage()
}

// Per-course weak-spot AI study guide prompt
function copyWeakGuide(s, button) {
  refresh()
  const c = courses[s]
  const weakConcepts = allConcepts()
    .filter((x) => x.qs[0].s === s && (x.events.length || x.open.length))
    .sort((a, b) => a.score - b.score)
    .slice(0, 6)
  const wrong = Object.values(bank)
    .filter((q) => q.s === s && M.byId[q.id]?.at(-1) && !M.byId[q.id].at(-1).ok)
    .slice(0, 12)
  const openIssues = [...M.issues.values()]
    .filter((i) => i.status !== 'Resolved' && bank[i.latest.id]?.s === s)
    .slice(0, 6)
  const lines = [
    `I am a university psychology student preparing for an exam in ${c.name}. Create a concise, high-yield 1-page revision sheet targeting ONLY my weak spots below. Include clear definitions, key distinctions, common exam traps and 1 memory hook per concept.`,
    weakConcepts.length
      ? 'Weakest concepts:\n' +
        weakConcepts.map((x) => `- ${x.name} (${stages[x.level]}, ${pct(x.score)})`).join('\n')
      : '',
    openIssues.length
      ? 'High-confidence misconceptions:\n' +
        openIssues
          .map((i) => `- ${i.concept.name}: chose "${i.latest.answer}" instead of "${correctText(bank[i.latest.id])}"`)
          .join('\n')
      : '',
    wrong.length
      ? 'Questions where my last answer was incorrect:\n' +
        wrong
          .map(
            (q, k) =>
              `${k + 1}. ${q.prompt}\n   My last answer: ${M.byId[q.id].at(-1).answer}\n   Correct: ${correctText(q)}`,
          )
          .join('\n')
      : 'No recorded mistakes yet — give me a high-yield overview of the core topics: ' +
        c.topics.map((t) => t.title).join(', '),
  ].filter(Boolean)
  return copyReviewText(lines.join('\n\n'), button)
}

// Fast flow toggle (accessible in 1 tap from Home or Quiz header)
function toggleFastFlow() {
  profile.opt.fastFlow = !profile.opt.fastFlow
  if (!commit()) return
  if (screen === 'learning') studyQuestion()
  else if (screen === 'home') home()
  else if (screen === 'today') today()
}

// Read-aloud (Android TTS with Web Speech API fallback)
function speakText(text) {
  if (!text) return
  try {
    if (window.StudySpeech) window.StudySpeech.speak(text)
    else if (window.speechSynthesis && typeof SpeechSynthesisUtterance === 'function') {
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text))
    }
  } catch {}
}
function stopSpeech() {
  try {
    if (window.StudySpeech) window.StudySpeech.stop()
    else if (window.speechSynthesis) window.speechSynthesis.cancel()
  } catch {}
}
function readCurrentQuestion() {
  const a = running()
  if (!a) return
  const q = current(),
    s = a.step
  if (s.revealed)
    return speakText(
      (s.ok ? 'Correct. ' : 'Incorrect. ') +
        'The answer is ' +
        correctText(q) +
        (q.why ? '. ' + q.why : ''),
    )
  const opts =
    s.hidden || ['Recall', 'Explain'].includes(q.format)
      ? ''
      : ' Options: ' + s.order.map((i, n) => 'ABCDEFGH'[n] + ': ' + q.options[i]).join('. ')
  speakText(q.prompt + opts)
}

// Sync local daily review notification (Android AlarmManager bridge)
function syncReminder() {
  try {
    if (!window.StudyNotify) return
    const enabled = Boolean(profile.opt.remind)
    const [h, m] = String(profile.opt.remindTime || '20:00')
      .split(':')
      .map((x) => Number(x) || 0)
    const due = forecast({ ...M, now: Date.now() }, Object.values(bank)).due
    window.StudyNotify.schedule(enabled, h, m, due)
  } catch {}
}
