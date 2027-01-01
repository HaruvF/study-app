let slot = 'adaptive'
const running = () => profile.sessions[slot]
const current = () => {
  const q = bank[running().ids[running().k]]
  return running().mode === 'teach' ? explanationCard(q, running().teachName) : q
}
const field = (id) => document.getElementById(id).value
const when = (t) => (t ? new Date(t).toLocaleString() : 'Unknown date')
const correctText = (q) => q.correct.map((i) => q.options[i]).join(' · ')
const enough = (a, opt = profile.opt) => a.length >= opt.sample
const btn = (name, action, cls = '') =>
  `<button class="${cls}" onclick="${action}">${esc(String(name))}</button>`
function returnHome() {
  if (typeof stopSpeech === 'function') stopSpeech()
  if (screen === 'learning' || screen === 'mock') {
    accountTime()
    if (!commit()) return
  }
  openCourse(courses.indexOf(course))
}
function begin(ids, mode, topic = -1, teachName) {
  const manual = mode === 'manual'
  slot = manual ? 'manual' + courses.indexOf(course) : 'adaptive'
  if (!ids.length)
    return show(
      'empty',
      back +
        '<h1>No questions ready</h1><p>Check your filters and daily limits. Recent questions have a cooldown. Scheduled reviews return when due.</p>' +
        btn('Study Today', 'today()'),
    )
  if (running() && !confirm('Replace the paused session? Submitted answers will stay in your history.'))
    return
  const sid = Date.now() + '-' + Math.random().toString(36).slice(2)
  profile.sessions[slot] = { sid, ids, k: 0, mode, topic, manual, teachName }
  resetStep()
  if (commit()) studyQuestion()
}
function resetStep() {
  const a = running(),
    q = current()
  a.step = {
    picks: [],
    order: shuffle(q.options.map((_, i) => i)),
    text: '',
    revealed: false,
    help: false,
    hidden: profile.opt.recall && !['Recall', 'Explain'].includes(q.format),
    policy: profile.opt.confidence,
  }
}
function resumeStudy(key) {
  slot = key
  if (running()) studyQuestion()
}
function studyQuestion() {
  accountTime()
  const a = running(),
    q = current(),
    s = a.step
  const scroll = window.scrollY
  const free = ['Recall', 'Explain'].includes(q.format),
    multi = q.format === 'Multi-select'
  const ready = s.locked && !s.revealed,
    fast = Boolean(profile.opt.fastFlow),
    starOn = typeof isStarred === 'function' && isStarred(q.id)
  let content = `<header>${btn('‹ Save & exit', 'returnHome()', 'plain')}<div class="iconBar"><button class="iconBtn" aria-label="Read aloud" onclick="readCurrentQuestion()">🔊</button><button class="iconBtn" aria-label="Star question" aria-pressed="${starOn}" onclick="toggleStar('${q.id}',this)">${starOn ? '★' : '☆'}</button><button class="iconBtn ${fast ? 'on' : ''}" aria-label="Toggle fast flow" aria-pressed="${fast}" onclick="toggleFastFlow()">⚡</button><span>${a.k + 1} / ${a.ids.length}</span></div></header>
 <div class="track"><i style="width:${(100 * a.k) / a.ids.length}%"></i></div>
 <p><em>${esc(courses[q.s].name)} · Topic ${q.t + 1}</em></p><h2>${esc(q.prompt)}</h2>`
  if (s.hidden || (free && !s.locked)) {
    content += `<label>${s.hidden ? 'Recall first · optional notes' : 'Your answer'}<textarea id="response" maxlength="1500" oninput="draft(this.value)">${esc(s.text)}</textarea></label>`
    content += s.hidden
      ? btn('Show choices', 'revealChoices()', 'primary')
      : btn('Lock answer', 'lockFree()', 'primary')
  } else if (free) content += '<p>Your response — ' + esc(s.text || 'Solution requested') + '</p>'
  else {
    if (s.text && (q.pair == null || s.locked)) content += '<small>Recall — ' + esc(s.text) + '</small>'
    if (multi) content += '<p>Select all that apply.</p>'
    content += s.order
      .map((i, n) => {
        const on = s.picks.includes(i),
          right = q.correct.includes(i)
        const cls = s.revealed ? (right ? 'right' : on ? 'wrong' : '') : on ? 'chosen' : ''
        return `<div class="optionRow"><button class="choice ${cls} ${s.out?.includes(i) && !s.revealed ? 'struck' : ''}" aria-pressed="${on}" ${s.locked ? 'disabled' : ''} onclick="pick(${i})"><b>${'ABCDEFGH'[n]}</b><span>${esc(q.options[i])}</span></button>${s.locked ? '' : eliminateButton(s, i, n)}</div>`
      })
      .join('')
    if (multi && !s.locked) content += btn('Lock selections', 'lockStep()', 'primary')
  }
  if (q.pair != null && !s.locked && !s.hidden)
    content += `<label>What distinguishes these cases? (optional)<textarea maxlength="700" oninput="draft(this.value)">${esc(s.text)}</textarea></label>`
  if (!s.locked) {
    content += `<label><input type="checkbox" onchange="assisted(this.checked)" ${s.help ? 'checked' : ''}> I used substantial help</label>`
    content +=
      btn('Reveal solution', 'solution()', 'plain') + btn('Not sure · Skip', 'finishStep(true)', 'plain')
  }
  if (ready) {
    content +=
      '<section id="controls"><strong>How confident are you?</strong><div class="grid">' +
      confidence
        .slice(1)
        .map((name, i) => btn(i + 1 + ' · ' + name, 'judge(' + (i + 1) + ')'))
        .join('') +
      '</div>'
    if (s.policy === 'Optional') content += btn('Show feedback without confidence', 'judge(0)', 'plain')
    content += '</section>'
  }
  if (s.revealed) {
    content += `<section id="controls" role="status"><p class="good">Correct answer — ${esc(correctText(q))}</p>`
    if (s.ok == null)
      content +=
        `<p>${esc(q.why || '')}</p>` +
        rubric(q, s) +
        '<p>Compare your explanation with the model answer.</p><div class="grid">' +
        btn('Missed key points', 'selfMark(false)') +
        btn('Matched', 'selfMark(true)') +
        '</div>'
    else
      content += `<strong class="${s.ok ? 'good' : 'bad'}">${s.ok ? 'Correct!' : 'Incorrect'} · ${s.help ? 'Assisted' : classify(s)}</strong>
  ${!s.ok && q.why ? `<div class="whyBox"><em>Why this answer is correct</em><p>${esc(q.why)}</p></div>` : ''}
  ${!s.ok && typeof copyWhyMyPickWrong === 'function' ? btn('Ask AI why my pick was wrong', 'copyWhyMyPickWrong(this)') : ''}
  ${!s.ok && q.tip ? `<div class="tipBox"><em>💡 Memory tip</em><p>${esc(q.tip)}</p></div>` : s.ok && q.tip ? `<p class="tipLine"><small>💡 Memory tip — ${esc(q.tip)}</small></p>` : ''}
  ${fast ? btn(a.k + 1 === a.ids.length ? 'See results' : 'Next question →', 'finishStep(false)', 'primary') : ''}
  ${typeof diagramFor === 'function' ? diagramFor(q) : ''}
  ${typeof hookBox === 'function' ? hookBox(q) : ''}
  ${!s.ok ? selectBox('reason', 'What went wrong? · optional', optionsFor(errorKinds), s.reason || 0, 'recordReason(this.value)') : ''}
  <p id="advice" role="status">${advice[s.reason] || ''}</p>
  ${
    q.reasons
      ? s.picks
          .filter((i) => !q.correct.includes(i))
          .map((i) => '<p>' + esc(q.reasons[i]) + '</p>')
          .join('')
      : ''
  }
  ${
    fast
      ? `<details><summary>Rating · ${ratings[s.rating]} (tap to override)</summary><div class="grid ratings">${ratings
          .slice(1)
          .map((r, i) => btn(r, 'rate(' + (i + 1) + ')', s.rating === i + 1 ? 'chosen' : ''))
          .join('')}</div></details>`
      : `<p><small>Suggested · ${ratings[s.suggestion]} — adjust if needed</small></p>
  <div class="grid ratings">${ratings
    .slice(1)
    .map((r, i) => btn(r, 'rate(' + (i + 1) + ')', s.rating === i + 1 ? 'chosen' : ''))
    .join('')}</div>
  ${btn(a.k + 1 === a.ids.length ? 'See results' : 'Next question →', 'finishStep(false)', 'primary')}`
  }`
    content += '</section>'
  }
  show('learning', content)
  startClock()
  if (profile.opt.autoRead && !s.locked && !s.readOnce) {
    s.readOnce = true
    readCurrentQuestion()
  }
  if ((s.out?.length || (multi && s.picks.length)) && !s.locked) window.scrollTo(0, scroll)
  document.getElementById('controls')?.scrollIntoView?.({ block: 'nearest' })
}
function draft(value) {
  running().step.text = value
  commit()
}
function assisted(value) {
  running().step.help = value
  commit()
}
function redraw() {
  if (commit()) studyQuestion()
}
function revealChoices() {
  running().step.hidden = false
  redraw()
}
function pick(i) {
  const s = running().step
  if (s.locked || s.hidden || s.out?.includes(i)) return
  if (current().format === 'Multi-select') {
    s.picks = s.picks.includes(i) ? s.picks.filter((v) => v !== i) : [...s.picks, i]
    redraw()
  } else {
    s.picks = [i]
    lockStep()
  }
}
function lockFree() {
  if (running().step.text.trim()) lockStep()
}
function lockStep() {
  const s = running().step
  if (s.locked || (!s.picks.length && (!['Recall', 'Explain'].includes(current().format) || !s.text.trim())))
    return
  s.locked = true
  if (s.policy === 'Disabled') judge(0)
  else redraw()
}
function solution() {
  const s = running().step
  if (s.locked) return
  Object.assign(s, { locked: true, hidden: false, help: true, solution: true, picks: [] })
  judge(0)
}
function judge(c) {
  const s = running().step,
    q = current()
  if (!s.locked || s.revealed || (!c && s.policy === 'Required' && !s.solution)) return
  s.conf = c
  s.revealed = true
  if (q.format === 'Explain' && !s.solution) return redraw()
  const norm = (x) =>
    x
      .toLowerCase()
      .trim()
      .replace(/[.!?]+$/, '')
      .replace(/\s+/g, ' ')
  selfMark(
    !s.solution &&
      (q.format === 'Recall' ? q.options.some((x) => norm(x) === norm(s.text)) : exact(q, s.picks)),
  )
}
function selfMark(ok) {
  const s = running().step,
    id = current().id
  if (!s.revealed || s.ok != null) return
  s.ok = ok
  if (typeof haptic === 'function') haptic(ok ? 'ok' : 'error')
  s.rating = s.suggestion = suggested(ok, s.help, s.conf, M.byId[id]?.slice(-1)[0], Date.now())
  redraw()
}
function rate(r) {
  const s = running().step
  if (s.ok == null || !ratings[r] || !r) return
  s.rating = r
  redraw()
}
function finishStep(skip) {
  const a = running()
  if (!a || screen !== 'learning') return
  const s = a.step,
    q = current(),
    id = q.id
  if (skip ? s.locked : s.ok == null) return
  if (typeof stopSpeech === 'function') stopSpeech()
  accountTime()
  const time = Date.now(),
    prev = M.cards[id]
  const early = a.mode === 'exam' && prev && +prev.due > time
  const answer = s.solution
    ? 'Revealed solution'
    : s.picks.length
      ? s.picks
          .slice()
          .sort()
          .map((i) => q.options[i])
          .join(' · ')
      : s.text
  const event = {
    id,
    sid: a.sid,
    token: a.sid + '-' + a.k,
    time,
    studyDay: day(time),
    zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    fresh: !M.attempted.has(id),
    manual: a.manual,
    topic: a.topic,
    mode: a.mode,
    skip,
    format: q.format,
    d: q.d,
    tags: q.tags,
    explanation: q.why || '',
    answer: skip ? '' : answer,
    picks: s.picks,
    ms: s.ms || 0,
    out: s.out || [],
    reason: s.reason || 0,
    checks: s.checks,
    notes: s.text,
    conf: s.conf || 0,
    help: s.help,
    ok: !skip && s.ok,
    links: s.picks
      .filter((i) => !q.correct.includes(i))
      .map((i) => q.links?.[i])
      .filter(Boolean),
    suggestion: s.suggestion,
    chosen: s.rating,
    end: a.k + 1 === a.ids.length,
  }
  if (!skip && !s.ok && s.conf >= 3) Object.assign(event, { prompt: q.prompt, correct: correctText(q) })
  if (!skip && !early)
    Object.assign(event, { rating: s.rating, ...schedule(prev, time, s.rating, profile.opt.retention) })
  if (early) event.practiceOnly = true
  if (event.end) delete profile.sessions[slot]
  else {
    a.k++
    resetStep()
  }
  if (!commit(event)) return
  if (typeof syncReminder === 'function') syncReminder()
  if (event.end) summaryPage(a.sid)
  else studyQuestion()
}
document.addEventListener('keydown', (e) => {
  if (
    screen !== 'learning' ||
    e.repeat ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)
  )
    return
  const s = running().step,
    i = Number(e.key)
  if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
    if (s.ok != null) finishStep(false)
    else if (s.hidden) revealChoices()
    else if (!s.locked) lockStep()
    else if (!s.revealed) judge(0)
  } else if (i >= 1 && i <= 8) {
    if (!s.locked && !s.hidden && !['Recall', 'Explain'].includes(current().format) && s.order[i - 1] != null)
      pick(s.order[i - 1])
    else if (s.locked && i <= 4) {
      if (s.revealed) rate(i)
      else judge(i)
    }
  } else return
  e.preventDefault()
})
