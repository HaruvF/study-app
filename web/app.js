const root = document.querySelector('main')
let course, topics, size, all, state, screen, key
function openCourse(index) {
  if (index < 0 || index >= courses.length) index = 0
  course = courses[index]
  topics = course.topics
  size = topics[0]?.items?.length || 1
  all = topics.flatMap((t, i) => t.items.map((_, j) => i * size + j))
  key = typeof localCourse === 'function' ? localCourse(index) : 'studyV2-' + (index + 1)
  state = JSON.parse(localStorage.getItem(key) || '{"history":[],"last":{}}')
  localStorage.setItem((typeof profilePrefix === 'function' ? profilePrefix() : '') + 'currentCourse', index)
  home()
}
const item = (id) => topics[Math.floor(id / size)].items[id % size]
const title = (t) => (t < 0 ? 'All topics' : topics[t].title)
const esc = (x) => x.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const option = (id, j) => (j === -4 ? 'Revealed solution' : j < 0 ? item(id)[1 - j] : item(j)[1])
function save() {
  if (typeof projection === 'function') {
    const original = JSON.parse(localStorage.getItem(key) || '{"history":[],"last":{}}')
    original.active = state.active
    const latest = state.history[0]
    if (!state.active && latest && !latest.sid && latest.date !== original.history[0]?.date)
      original.history.unshift(latest)
    original.last = state.last
    localStorage.setItem(key, JSON.stringify(original))
    if (!state.active) loadProfile()
  } else localStorage.setItem(key, JSON.stringify(state))
}
function subjects() {
  show(
    'subjects',
    '<header><button class="plain" onclick="home()">‹ Back</button><em>Study</em></header><h1>Subjects</h1>' +
      courses
        .map((c, i) => {
          const progress =
            typeof projection === 'function'
              ? projection(i, JSON.parse(localStorage.getItem(localCourse(i)) || '{"history":[],"last":{}}'))
              : JSON.parse(localStorage.getItem('studyV2-' + (i + 1)) || '{}')
          const count = c.topics.reduce((n, t) => n + t.items.length, 0)
          return (
            '<button class="row" onclick="openCourse(' +
            i +
            ')"><div><strong>' +
            esc(c.name) +
            '</strong><br><small>' +
            c.topics.length +
            ' topics · ' +
            Object.keys(progress.last || {}).length +
            '/' +
            count +
            ' seen' +
            (progress.active || (typeof profile !== 'undefined' && profile.sessions['manual' + i])
              ? ' · In progress'
              : '') +
            '</small></div>›</button>'
          )
        })
        .join('') +
      (typeof newCoursePage === 'function' ? '<button class="primary" onclick="newCoursePage()">+ New custom course</button>' : ''),
  )
}
function show(name, html) {
  screen = name
  root.innerHTML = html + (typeof bottomNav === 'function' ? bottomNav(name) : '')
  window.scrollTo(0, 0)
}
function pool(t) {
  return all.filter((id) => t < 0 || Math.floor(id / size) === t)
}
function stats(t) {
  const ids = pool(t)
  if (!ids.length) {
    if (typeof bank !== 'undefined') {
      const s = courses.indexOf(course)
      const qs = Object.values(bank).filter((q) => q.s === s && (t < 0 || q.t === t))
      return `<small>${qs.length} custom question${qs.length === 1 ? '' : 's'}</small>`
    }
    return '<small>0 questions</small>'
  }
  const counts = [1, 0, 2].map((n) => ids.filter((id) => state.last[id] === n).length)
  const [c, w, s] = counts
  return (
    '<div class="track">' +
    counts.map((n) => '<i style="width:' + (100 * n) / ids.length + '%"></i>').join('') +
    '</div><small>' +
    (c + w + s
      ? (c + w ? Math.round((100 * c) / (c + w)) + '% correct · ' : '') +
        (c + w + s) +
        '/' +
        ids.length +
        ' seen · ' +
        s +
        ' skipped'
      : '0/' + ids.length + ' seen') +
    '</small>'
  )
}
const back = '<header><button class="plain" onclick="home()">‹ Course</button><em>Study</em></header>'
function home() {
  if (typeof projection === 'function') {
    state = projection(
      courses.indexOf(course),
      JSON.parse(localStorage.getItem(key) || '{"history":[],"last":{}}'),
    )
  }
  const a = state.active,
    s = courses.indexOf(course),
    wrong = lastIncorrect().length,
    customQs = course.custom && typeof bank !== 'undefined' ? Object.values(bank).filter((q) => q.s === s) : []
  show(
    'home',
    `<header><button class="plain" onclick="subjects()">◈ &nbsp; Subjects ⌄</button><button class="plain" onclick="historyView()">History ↗</button></header>
 ${typeof studyHome === 'function' ? studyHome() : ''}
 <h1>${esc(course.name)}</h1>
 ${a ? `<button class="primary" onclick="quiz()">Resume quiz · ${a.answers.length}/${a.ids.length} complete →</button>` : ''}
 <section class="hero"><svg viewBox="0 0 120 120" fill="none" stroke="#d6f595">${Array.from({ length: 13 }, (_, i) => `<ellipse cx="60" cy="60" rx="22" ry="54" transform="rotate(${i * 14} 60 60)"/>`).join('')}</svg>
 ${
   course.custom
     ? `<em>Custom course</em><h2>${customQs.length} question${customQs.length === 1 ? '' : 's'}</h2>${customQs.length ? `<button class="lime" onclick="begin(shuffle(Object.values(bank).filter(q=>q.s===${s}).map(q=>q.id)),'target')">Practice course &nbsp; ↗</button>` : `<button class="lime" onclick="addCourseQuestionPage(${s})">+ Add first question</button>`}</section>
 <div class="grid"><button onclick="addCourseQuestionPage(${s})">+ Add question</button><button onclick="authorPage()">Import from notes</button></div>`
     : `<em>Course progress</em><h2>${Object.keys(state.last).length} / ${all.length}</h2>${stats(-1)}
 <button class="lime" onclick="setup(-1)">Mixed quiz &nbsp; ↗</button></section>`
 }
 <button class="row" onclick="courseMistakes()"><div><strong>Incorrect questions</strong><br><small>${wrong ? wrong + ' where last answer was wrong' : 'No incorrect questions right now'}</small></div>›</button>
 ${wrong ? `<button onclick="copyCourseMistakes(this,-1)">Copy ${wrong} currently wrong question${wrong === 1 ? '' : 's'} for AI</button>` : ''}
 ${typeof cheatSheet === 'function' ? `<button onclick="cheatSheet(${s})">Exam cheat sheet · export &amp; copy</button>` : ''}
 <div class="row"><h2>Topics</h2><small>${topics.length} topics${course.custom ? '' : ' · ' + size + ' each'}</small></div>
 ${topics.map((t, i) => `<button class="row" onclick="${course.custom ? `begin(shuffle(Object.values(bank).filter(q=>q.s===${s}&&q.t===${i}).map(q=>q.id)),'target')` : `setup(${i})`}"><span class="num">${String(i + 1).padStart(2, '0')}</span><div class="grow"><strong>${esc(t.title)}</strong>${stats(i)}</div>›</button>`).join('')}
 <p class="muted">Bars show the latest result for each question. Green means correct, red means wrong and yellow means skipped. Accuracy excludes skips.</p>`,
  )
}
function setup(t) {
  const wrong = lastIncorrect().filter((x) => t < 0 || x.t === t).length
  show(
    'setup',
    back +
      `<em>${t < 0 ? 'Mixed quiz' : 'Topic ' + (t + 1)}</em><h1>${esc(title(t))}</h1>${stats(t)}
 ${wrong ? `<button onclick="copyCourseMistakes(this,${t})">Copy ${wrong} currently wrong question${wrong === 1 ? '' : 's'} for AI</button>` : ''}
 <h2>How many questions?</h2><p class="muted">Unseen questions and past mistakes come first. Your first tap locks in your answer.</p>
 ${state.active || (typeof profile !== 'undefined' && profile.sessions['manual' + courses.indexOf(course)]) ? '<p>Starting a new quiz replaces your unfinished quiz. Recorded answers stay in your progress.</p>' : ''}
 ${[...new Set([10, Math.min(20, pool(t).length)])].map((n) => `<button class="primary" onclick="start(${t},${n})">Start ${n} questions →</button>`).join('')}`,
  )
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
function choices(id) {
  return shuffle([id, -1, -2, -3])
}
function start(t, n) {
  const priority = [],
    seen = []
  for (const id of pool(t)) {
    const result = state.last[id]
    if (result === undefined || result === 0) priority.push(id)
    else seen.push(id)
  }
  const ids = shuffle(priority).concat(shuffle(seen)).slice(0, n)
  if (typeof begin === 'function')
    return begin(
      ids.map((id) => courses.indexOf(course) + '.' + id),
      'manual',
      t,
    )
  state.active = { t, ids, options: ids.map(choices), answers: [], pick: null }
  save()
  quiz()
}
function quiz() {
  const a = state.active,
    k = a.answers.length,
    id = a.ids[k]
  show(
    'quiz',
    `<header><button class="plain" onclick="home()">‹ Save & exit</button>${k + 1} / ${a.ids.length}</header>
 <div class="track"><i style="width:${(100 * k) / a.ids.length}%"></i></div><p><em>Topic ${1 + Math.floor(id / size)}</em></p>
 <h2>${esc(item(id)[0])}</h2>
 ${a.options[k].map((j, i) => `<button class="choice" aria-pressed="false" onclick="selectAnswer(${j})"><b>${'ABCD'[i]}</b><span>${esc(option(id, j))}</span></button>`).join('')}
 <strong role="status"></strong><div id="why" class="whyBox" hidden></div>
 <button id="submit" class="primary" onclick="answer(false)">${k + 1 === a.ids.length ? 'See results' : 'Next question →'}</button>
 <div class="center"><button id="skip" class="plain" onclick="answer(true)">Not sure · Skip</button></div>`,
  )
  selectAnswer(a.pick)
}
function selectAnswer(j) {
  const a = state.active,
    k = a.answers.length,
    id = a.ids[k]
  if (a.pick !== null && a.pick !== j) return
  a.pick = j
  document.querySelectorAll('.choice').forEach((el, i) => {
    const value = a.options[k][i]
    el.disabled = j !== null
    el.classList.toggle('right', j !== null && value === id)
    el.classList.toggle('wrong', value === j && j !== id)
    el.setAttribute('aria-pressed', String(value === j))
  })
  const feedback = document.querySelector('[role="status"]')
  feedback.className = j === id ? 'good' : 'bad'
  feedback.textContent =
    j === null ? '' : j === id ? 'Correct!' : 'Incorrect. Correct answer — ' + item(id)[1]
  if (j !== null && typeof haptic === 'function') haptic(j === id ? 'ok' : 'error')
  const whyEl = document.querySelector('#why')
  if (whyEl) {
    const showWhy = j !== null && j !== id && (item(id)[5] || item(id)[6])
    whyEl.hidden = !showWhy
    whyEl.innerHTML = showWhy
      ? (item(id)[5] ? `<em>Why this answer is correct</em><p>${esc(item(id)[5])}</p>` : '') +
        (item(id)[6] ? `<p><small>💡 Memory tip — ${esc(item(id)[6])}</small></p>` : '')
      : ''
  }
  document.querySelector('#skip').hidden = j !== null
  document.querySelector('#submit').disabled = j === null
  save()
}
function answer(skip) {
  const a = state.active,
    id = a.ids[a.answers.length],
    j = a.pick
  if (skip !== (j === null)) return
  a.answers.push(j)
  a.pick = null
  state.last[id] = j === null ? 2 : +(j === id)
  if (a.answers.length < a.ids.length) {
    save()
    quiz()
    return
  }
  delete a.options
  a.date = Date.now()
  state.history.unshift(a)
  delete state.active
  save()
  review(0)
}
function score(a) {
  return a.ids.filter((id, i) => id === a.answers[i]).length
}
function historyView() {
  show(
    'history',
    back +
      '<h1>Quiz history</h1>' +
      (typeof archive === 'function' ? '<button onclick="archive()">All study sessions</button>' : '') +
      (state.history
        .map(
          (a, i) =>
            `<button onclick="review(${i})"><strong>${score(a)}/${a.ids.length} · ${esc(title(a.t))}</strong><br><small>${new Date(a.date).toLocaleString()}</small></button>`,
        )
        .join('') || 'Your completed quizzes will appear here.'),
  )
}
function review(i) {
  const a = state.history[i],
    c = score(a),
    s = a.answers.filter((x) => x === null).length
  show(
    'review',
    back +
      `<em>Quiz results</em><h2>${esc(title(a.t))}</h2><section class="hero"><div class="big">${c} / ${a.ids.length}</div>${c} correct · ${a.ids.length - c - s} wrong · ${s} skipped</section>
 ${a.ids.length - c - s ? '<button class="lime" onclick="copyMistakes(' + i + ',this)">Copy mistakes for AI</button>' : ''}
 <button class="primary" onclick="setup(${a.t})">New quiz</button><h2>Answer review</h2>` +
      a.ids
        .map((id, k) => {
          const j = a.answers[k],
            ok = id === j
          return `<article class="card"><em class="${ok ? 'good' : j === null ? 'skip' : 'bad'}">${k + 1} · ${ok ? 'Correct' : j === null ? 'Skipped' : 'Wrong'}</em><p><strong>${esc(item(id)[0])}</strong></p>
 ${!ok && j !== null ? `<p class="bad">Your answer — ${esc(option(id, j))}</p>` : ''}
 <p class="good">Correct answer — ${esc(item(id)[1])}</p></article>`
        })
        .join('') +
      back,
  )
}
function goBack() {
  if (screen === 'home') return false
  if (typeof returnHome === 'function') returnHome()
  else home()
  return true
}
function mistakes(a) {
  const lines = [
    'I am studying ' +
      course.name +
      '. For each mistake, explain why my choice is wrong, explain the answer and give a memory tip.',
  ]
  a.ids.forEach((id, k) => {
    const j = a.answers[k]
    if (j !== null && j !== id)
      lines.push(
        k + 1 + '. ' + item(id)[0] + '\nMy answer: ' + option(id, j) + '\nCorrect answer: ' + item(id)[1],
      )
  })
  return lines.join('\n\n')
}
async function copyMistakes(i, button) {
  const text = mistakes(state.history[i])
  try {
    if (window.StudyClipboard) window.StudyClipboard.copy(text)
    else await navigator.clipboard.writeText(text)
    button.textContent = 'Copied ✓'
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    button.replaceWith(area)
    area.select()
  }
}
function lastIncorrect() {
  if (typeof M !== 'undefined' && typeof bank !== 'undefined') {
    const s = courses.indexOf(course),
      list = []
    for (const q of Object.values(bank)) {
      if (q.s !== s) continue
      const attempts = M.byId[q.id],
        latest = attempts?.[attempts.length - 1]
      if (latest && !latest.ok)
        list.push({
          id: q.id,
          t: q.t,
          prompt: q.prompt,
          answer: latest.answer || '',
          correct: typeof correctText === 'function' ? correctText(q) : q.options[q.correct[0]],
          why: q.why || '',
          tip: q.tip || '',
          time: latest.time || 0,
        })
    }
    return list.sort((a, b) => b.time - a.time || a.t - b.t || a.id.localeCompare(b.id))
  }
  const latest = new Map()
  const quizzes = state.active ? [state.active, ...state.history] : state.history
  for (const a of quizzes)
    for (let k = a.answers.length - 1; k >= 0; k--) {
      const num = a.ids[k],
        j = a.answers[k]
      if (j !== null && !latest.has(num)) latest.set(num, { j, time: a.date || 0 })
    }
  const list = []
  for (const num of all) {
    const rec = latest.get(num)
    if (rec ? rec.j !== num : state.last[num] === 0)
      list.push({
        num,
        t: Math.floor(num / size),
        prompt: item(num)[0],
        answer: rec ? option(num, rec.j) : '',
        correct: item(num)[1],
        why: item(num)[5] || '',
        tip: item(num)[6] || '',
        time: rec?.time || 0,
      })
  }
  return list.sort((a, b) => b.time - a.time || a.t - b.t || a.num - b.num)
}
function courseMistakes(topicFilter = -1) {
  const full = lastIncorrect()
  const list = topicFilter < 0 ? full : full.filter((x) => x.t === topicFilter)
  const topicIds = [...new Set(full.map((x) => x.t))].sort((a, b) => a - b)
  const s = courses.indexOf(course)
  show(
    'mistakes',
    back +
      `<em>${esc(course.name)}</em><h1>Incorrect questions</h1><p class="muted">${
        list.length
          ? list.length + ' question' + (list.length === 1 ? '' : 's') + ' where your last answer was wrong.'
          : 'No questions in this course currently have an incorrect last answer.'
      }</p>` +
      (topicIds.length > 1
        ? `<label>Filter by topic<select id="mistakeTopic" onchange="courseMistakes(Number(this.value))"><option value="-1" ${topicFilter < 0 ? 'selected' : ''}>All topics (${full.length})</option>${topicIds.map((t) => `<option value="${t}" ${topicFilter === t ? 'selected' : ''}>Topic ${t + 1} · ${esc(topics[t]?.title || '')} (${full.filter((x) => x.t === t).length})</option>`).join('')}</select></label>`
        : '') +
      (list.length
        ? `<button class="primary" onclick="retryCourseMistakes(${topicFilter})">Retry ${list.length} question${list.length === 1 ? '' : 's'} →</button>` +
          (list.length > 10
            ? `<button onclick="retryCourseMistakes(${topicFilter},10)">Retry 10 of these →</button>`
            : '') +
          `<button class="lime" onclick="copyCourseMistakes(this,${topicFilter})">Copy for AI prompt</button>` +
          (typeof copyWeakGuide === 'function'
            ? `<button onclick="copyWeakGuide(${s},this)">Copy 1-page weak-spot study guide prompt</button>`
            : '') +
          list
            .map((x, k) => {
              const starBtn =
                x.id && typeof isStarred === 'function'
                  ? `<button class="iconBtn" aria-label="Star question" aria-pressed="${isStarred(x.id)}" onclick="toggleStar('${x.id}',this)">${isStarred(x.id) ? '★' : '☆'}</button>`
                  : ''
              return (
                `<article class="card"><div class="row"><em class="bad">${k + 1} · Topic ${x.t + 1}${topics[x.t] ? ' · ' + esc(topics[x.t].title) : ''}</em>${starBtn}</div><p><strong>${esc(x.prompt)}</strong></p>` +
                (x.answer ? `<p class="bad">Your last answer — ${esc(x.answer)}</p>` : '') +
                `<p class="good">Correct answer — ${esc(x.correct)}</p>` +
                (x.why ? `<p>${esc(x.why)}</p>` : '') +
                (x.tip ? `<p><small>💡 Memory tip — ${esc(x.tip)}</small></p>` : '') +
                `</article>`
              )
            })
            .join('') +
          back
        : typeof copyWeakGuide === 'function'
          ? `<button onclick="copyWeakGuide(${s},this)">Copy 1-page weak-spot study guide prompt</button>`
          : ''),
  )
}
function retryCourseMistakes(topicFilter = -1, limit = Infinity) {
  const full = lastIncorrect()
  const list = topicFilter < 0 ? full : full.filter((x) => x.t === topicFilter)
  if (!list.length) return courseMistakes(topicFilter)
  if (typeof begin === 'function') return begin(shuffle(list.map((x) => x.id)).slice(0, limit), 'retry')
  const ids = shuffle(list.map((x) => x.num)).slice(0, limit)
  state.active = { t: -1, ids, options: ids.map(choices), answers: [], pick: null }
  save()
  quiz()
}
function courseMistakesPrompt(list) {
  const lines = [
    'I am studying ' +
      course.name +
      '. Here are the questions where my last answer was incorrect. For each question, explain why my answer is wrong, explain the correct concept clearly, and give a memory tip.',
  ]
  list.forEach((x, k) => {
    lines.push(
      [
        k + 1 + '. [' + (topics[x.t]?.title || 'Topic ' + (x.t + 1)) + '] ' + x.prompt,
        x.answer ? 'My last answer: ' + x.answer : '',
        'Correct answer: ' + x.correct,
        x.why ? 'Course explanation: ' + x.why : '',
      ]
        .filter(Boolean)
        .join('\n'),
    )
  })
  return lines.join('\n\n')
}
async function copyCourseMistakes(button, topicFilter = -1) {
  const full = lastIncorrect()
  const list = topicFilter < 0 ? full : full.filter((x) => x.t === topicFilter)
  if (!list.length) return
  const text = courseMistakesPrompt(list)
  if (typeof copyReviewText === 'function') return copyReviewText(text, button)
  try {
    if (window.StudyClipboard) window.StudyClipboard.copy(text)
    else await navigator.clipboard.writeText(text)
    button.textContent = 'Copied ✓'
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    button.replaceWith(area)
    area.select()
  }
}
openCourse(
  Number(
    localStorage.getItem((typeof profilePrefix === 'function' ? profilePrefix() : '') + 'currentCourse') || 0,
  ),
)
