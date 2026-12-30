// Pure evidence, scheduling and queue policies. Times are instants. Calendar
// boundaries use the device's current zone, including 23/25-hour days.
const DAY = 86400000
const confidence = ['Not rated', 'Guessing', 'Unsure', 'Confident', 'Certain']
const ratings = ['Unrated', 'Again', 'Hard', 'Good', 'Easy']
const stages = ['Unseen', 'Introduced', 'Developing', 'Proficient', 'Mastered', 'Maintained']
const defaults = {
  retention: 90,
  newLimit: 30,
  reviewLimit: 100,
  length: 30,
  confidence: 'Optional',
  recall: false,
  variations: 3,
  days: 3,
  delay: 2,
  accuracy: 80,
  sample: 10,
  fastFlow: false,
  autoRead: false,
  remind: false,
  remindTime: '20:00',
}
function day(time) {
  const d = new Date(time)
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY
}
function dateInput(time) {
  return new Date(day(time) * DAY).toISOString().slice(0, 10)
}
const unique = (a) => [...new Set(a)]
const mean = (a) => (a.length ? a.reduce((sum, x) => sum + x, 0) / a.length : null)
const ratio = (a) => mean(a.map((e) => Number(e.ok)))
const pct = (x) => (x == null ? '—' : Math.round(100 * x) + '%')
const labelKey = (q, name = q.tags[0]) => [q.s, q.t, name].join('/')
const successful = (e) => e.ok && !e.help && e.conf !== 1 && (e.chosen ?? e.rating) !== 1
function suggested(ok, help, c, previous, now) {
  if (!ok || help) return 1
  if (c === 1 || c === 2) return 2
  if (c === 4 && previous && successful(previous) && now - previous.time >= DAY && previous.rating >= 3)
    return 4
  return 3
}
function classify(e) {
  if (!e.conf) return 'Confidence not recorded'
  return e.ok
    ? e.conf >= 3
      ? 'Demonstrated knowledge'
      : 'Uncertain knowledge'
    : e.conf >= 3
      ? 'Potential misconception'
      : 'Recognized knowledge gap'
}
function exact(q, picks) {
  return picks.length === q.correct.length && q.correct.every((i) => picks.includes(i))
}
function schedule(previous, time, rating, retention) {
  const fs = FSRS.fsrs({ request_retention: retention / 100 })
  const result = fs.next(previous || FSRS.createEmptyCard(new Date(time)), new Date(time), rating)
  return { ...result, params: fs.parameters, version: 'ts-fsrs 5.4.2' }
}
function calibration(events) {
  const rated = events.filter((e) => e.conf && !e.help)
  const high = rated.filter((e) => e.conf >= 3),
    low = rated.filter((e) => e.conf <= 2)
  return {
    rated,
    high,
    low,
    over: high.length ? 1 - ratio(high) : null,
    under: ratio(low),
    bins: confidence.slice(1).map((_, i) => rated.filter((e) => e.conf === i + 1)),
  }
}
function mastery(events, qs, opt) {
  const first = new Map(),
    wins = [],
    sessions = new Set(),
    days = new Set(),
    diff = new Set(),
    kinds = new Set()
  for (const e of events) {
    if (!first.has(e.id)) first.set(e.id, e)
    if (successful(e)) {
      wins.push(e)
      sessions.add(e.sid)
      if (e.time) days.add(e.studyDay ?? day(e.time))
      diff.add(e.d)
      kinds.add(e.format)
    }
  }
  // One vote per variation, based on the latest attempt. Limit recency
  // evidence to the last ten attempts, even for a very familiar prompt.
  const latest = [...new Map(events.map((e) => [e.id, e])).values()]
  const recent = events.slice(-10),
    distinct = unique(wins.map((e) => e.id)).length
  const evidence = Math.min(1, distinct / opt.variations, days.size / opt.days, sessions.size / opt.days)
  const quality = mean(latest.map((e) => +successful(e))) || 0
  const recentQuality = mean(recent.map((e) => +successful(e))) || 0
  const score = (0.65 * quality + 0.35 * recentQuality) * (0.4 + 0.6 * evidence)
  const dated = wins.filter((e) => e.time)
  const span = dated.length ? (dated[dated.length - 1].time - dated[0].time) / DAY : 0
  const varied = diff.size >= Math.min(2, unique(qs.map((q) => q.d)).length)
  const applied = kinds.has('Application') || kinds.has('Scenario')
  let level = events.length ? 1 : 0
  if (distinct >= 2 && score >= 0.35) level = 2
  if (level === 2 && days.size >= 2 && sessions.size >= 2 && score >= 0.6) level = 3
  if (
    level === 3 &&
    evidence === 1 &&
    applied &&
    varied &&
    span >= opt.delay &&
    score >= opt.accuracy / 100 &&
    recentQuality >= opt.accuracy / 100
  ) {
    level = span >= Math.max(14, opt.delay * 2) && days.size > opt.days ? 5 : 4
  }
  return {
    level,
    score,
    evidence,
    first: ratio([...first.values()]),
    unique: first.size,
    recent: ratio(recent),
    unseen: ratio(events.filter((e) => e.fresh)),
    sessions: sessions.size,
    days: days.size,
    kinds: [...kinds],
    diff: [...diff],
    last: wins.length ? wins[wins.length - 1].time : null,
    applied,
    varied,
  }
}
function model(bank, events, opt, now) {
  const concepts = new Map(),
    byId = {},
    cards = {},
    issues = new Map(),
    pairs = new Map(),
    last = {},
    attempted = new Set()
  for (const q of Object.values(bank))
    for (const name of q.tags) {
      const k = labelKey(q, name)
      if (!concepts.has(k)) concepts.set(k, { key: k, name, qs: [], events: [], issues: [] })
      concepts.get(k).qs.push(q)
    }
  for (const e of events) {
    const q = bank[e.id]
    if (!q) continue
    last[q.id] = e
    if (e.skip) continue
    attempted.add(q.id)
    ;(byId[q.id] ??= []).push(e)
    // Rebuild from audited ratings only. Pre-1.4 attempts contain no rating.
    if (e.rating) {
      const card = e.card || schedule(cards[q.id], e.time, e.rating, e.retention || 90).card
      cards[q.id] = { ...card, due: new Date(card.due), last_review: new Date(card.last_review) }
    }
    const k = labelKey(q),
      concept = concepts.get(k)
    concept.events.push(e)
    for (const issue of concept.issues) {
      if (issue.status === 'Resolved') continue
      issue.follow.push(e)
      if (!successful(e)) {
        issue.status = 'Reviewing'
        issue.days.clear()
      } else {
        if (e.time - issue.latest.time >= DAY && e.sid !== issue.latest.sid)
          issue.days.add(e.studyDay ?? day(e.time))
        issue.status = issue.days.size >= 2 ? 'Resolved' : issue.days.size ? 'Improving' : 'Reviewing'
        if (issue.status === 'Resolved') issue.resolved = e
      }
    }
    if (!e.ok && e.conf >= 3 && !e.help) {
      const code = JSON.stringify([q.id, e.answer])
      let issue = issues.get(code)
      if (!issue) {
        issue = { code, first: e, follow: [], count: 0, days: new Set(), concept }
        issues.set(code, issue)
        concept.issues.push(issue)
      }
      issue.latest = e
      issue.count++
      issue.days.clear()
      issue.status = 'Detected'
      delete issue.resolved
    }
    if (!e.ok && !e.help)
      for (const name of unique(e.links || [])) {
        const other = labelKey(q, name)
        if (!concepts.has(other) || k === other) continue
        const keys = [k, other].sort(),
          code = JSON.stringify(keys)
        if (!pairs.has(code)) pairs.set(code, { keys, count: 0 })
        pairs.get(code).count++
      }
  }
  const fs = FSRS.fsrs({ request_retention: opt.retention / 100 })
  const recall = {}
  for (const [id, card] of Object.entries(cards))
    recall[id] = Number(fs.get_retrievability(card, new Date(now), false))
  for (const c of concepts.values()) {
    Object.assign(c, mastery(c.events, c.qs, opt))
    c.open = c.issues.filter((i) => i.status !== 'Resolved')
    c.due = c.qs.filter((q) => cards[q.id] && +cards[q.id].due <= now).length
  }
  return { concepts, byId, cards, issues, pairs, last, attempted, recall, events, bank, opt, now }
}
function forecast(m, qs) {
  const today = day(m.now),
    times = qs
      .map((q) => m.cards[q.id])
      .filter(Boolean)
      .map((c) => +c.due)
  const count = (a, b) => times.filter((t) => day(t) >= today + a && day(t) < today + b).length
  return {
    today: count(0, 1),
    overdue: times.filter((t) => day(t) < today).length,
    due: times.filter((t) => t <= m.now).length,
    tomorrow: count(1, 2),
    week: count(1, 8),
    month: count(1, 31),
    newCount: qs.filter((q) => !m.attempted.has(q.id)).length,
    recall: mean(qs.map((q) => m.recall[q.id]).filter(Number.isFinite)),
    next: Math.min(...times.filter((t) => t > m.now)),
  }
}
function examStats(m, qs, date) {
  const days = Math.max(0, Date.parse(date + 'T00:00:00Z') / DAY - day(m.now) + 1)
  const topics = new Map()
  let workload = 0,
    total = 0
  for (const q of qs) {
    const c = m.concepts.get(labelKey(q)),
      card = m.cards[q.id]
    const value = card ? 0.5 * m.recall[q.id] + 0.5 * c.score : 0
    total += value
    if (!card || day(card.due) < day(m.now) + days) workload++
    const topic = courses[q.s].topics[q.t].title
    if (!topics.has(topic)) topics.set(topic, [])
    topics.get(topic).push(value)
  }
  return {
    days,
    workload,
    readiness: qs.length ? total / qs.length : null,
    risks: [...topics].filter(([, v]) => mean(v) < 0.7).map(([name]) => name),
  }
}
function usage(m) {
  const done = m.events.filter((e) => !e.legacy && day(e.time) === day(m.now) && !e.skip)
  return {
    done: done.length,
    newLeft: Math.max(0, m.opt.newLimit - done.filter((e) => e.fresh).length),
    reviewLeft: Math.max(0, m.opt.reviewLimit - done.filter((e) => !e.fresh).length),
  }
}
function plan(m, qs, mode = 'today', days = Infinity) {
  const { opt, now, cards, last, attempted, concepts } = m
  let { newLeft, reviewLeft } = usage(m)
  const ids = [],
    picked = new Set(),
    limit = mode === 'sprint' ? Math.min(5, opt.length) : opt.length
  const candidates = shuffle(qs.slice())
    .map((q) => {
      const card = cards[q.id],
        fresh = !attempted.has(q.id),
        c = concepts.get(labelKey(q))
      const due = card ? +card.due : Infinity
      const age = now - (last[q.id]?.time ?? 0)
      const issue = c.open.reduce((t, i) => Math.max(t, i.latest.time), 0)
      return { q, c, due, age, fresh, issue, card }
    })
    .filter((x) => x.due <= now || x.age >= DAY * (mode === 'exam' && days <= 3 ? 0.5 : 1) || !last[x.q.id])
  function take(list, count = limit) {
    for (const { q, fresh } of list) {
      if (ids.length >= limit || count <= 0) break
      if (picked.has(q.id) || (fresh ? newLeft : reviewLeft) <= 0) continue
      if (fresh) newLeft--
      else reviewLeft--
      ids.push(q.id)
      picked.add(q.id)
      count--
    }
  }
  const due = candidates.filter((x) => x.due <= now).sort((a, b) => a.due - b.due)
  const urgent = due.filter((x) => day(x.due) < day(now)).length
  take(due, due.length >= limit ? limit : Math.max(urgent, Math.ceil(limit / 3)))
  const pool = candidates.filter((x) => x.due > now && (!x.card || mode !== 'today'))
  if (opt.adapt !== false) pool.sort((a, b) => priorityDistance(a) - priorityDistance(b))
  const quota = (n) => Math.max(1, Math.round((limit * n) / 30))
  const weak = pool.filter((x) => x.c.events.length && x.c.level < 3).sort((a, b) => a.c.score - b.c.score)
  if (mode === 'interleave') {
    take(due)
    const buckets = new Map()
    for (const x of pool) {
      if (!buckets.has(x.c.key)) buckets.set(x.c.key, [])
      buckets.get(x.c.key).push(x)
    }
    // Rotate related concepts within each chapter, starting with recurring
    // mapped confusions. For a pair drill both buckets alternate throughout.
    const chapters = new Map()
    const frequent = new Set([...m.pairs.values()].filter((p) => p.count >= 2).flatMap((p) => p.keys))
    for (const [key, rows] of buckets) {
      const q = rows[0].q,
        chapter = q.s + '.' + q.t
      if (!chapters.has(chapter)) chapters.set(chapter, [])
      chapters.get(chapter).push({ rows, priority: frequent.has(key) })
    }
    const blocks = [...chapters.values()].sort(
      (a, b) => Number(b.some((x) => x.priority)) - Number(a.some((x) => x.priority)),
    )
    for (const block of blocks) block.sort((a, b) => Number(b.priority) - Number(a.priority))
    while (blocks.some((block) => block.some((x) => x.rows.length)) && ids.length < limit) {
      for (const block of blocks) for (const { rows } of block) if (rows.length) take([rows.shift()])
    }
  } else {
    take(
      pool.filter((x) => x.issue).sort((a, b) => b.issue - a.issue),
      quota(5),
    )
    if (opt.adapt !== false)
      take(
        pool.filter((x) => x.c.events.at(-1)?.reason && priorityDistance(x) <= 0),
        quota(3),
      )
    take(weak, quota(5))
    if (mode === 'exam') take(due)
    if (mode === 'exam')
      take(
        pool.sort((a, b) => {
          const risk = (x) => 1 - x.c.score + (1 - (m.recall[x.q.id] || 0)) * (days <= 7 ? 2 : 1)
          return risk(b) - risk(a)
        }),
      )
    take(
      pool.filter((x) => x.fresh && ['Scenario', 'Application'].includes(x.q.format)),
      quota(5),
    )
    take(
      pool.filter((x) => ['Recall', 'Explain'].includes(x.q.format)),
      quota(3),
    )
    take(
      pool.filter((x) => x.q.format === 'Comparison'),
      quota(2),
    )
    take(due)
    take(pool.filter((x) => !x.fresh && last[x.q.id] && !last[x.q.id].ok))
    take(pool.filter((x) => x.fresh))
    take(pool)
  }
  return ids
}
