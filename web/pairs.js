// Short, paired discrimination drills. Each case is scored under its own primary concept.
const contrastsBank = [
  [
    2,
    5,
    'Negative reinforcement',
    'Negative punishment',
    'Buckling a helmet silences an alarm. Buckling becomes more frequent.',
    'A foul costs a player court time and fouls become less frequent.',
    'Both remove something. Reinforcement increases behaviour and punishment decreases it.',
  ],
  [
    2,
    0,
    'Reliability',
    'Validity',
    'A questionnaire gives nearly identical scores across repeated administrations. Which property is directly supported?',
    'Evidence shows that a task measures the construct it was designed to measure. Which property does that support?',
    'Reliability concerns consistency. Validity concerns the interpretation of scores for a purpose.',
  ],
  [
    2,
    5,
    'Classical conditioning',
    'Operant conditioning',
    'After repeated pairings with food, a light alone elicits salivation.',
    'A rat presses a lever more often after presses produce food.',
    'Look for a stimulus predicting another stimulus versus consequences changing behaviour.',
  ],
  [
    0,
    1,
    'Assimilation',
    'Accommodation',
    'A child calls a zebra a horse by fitting it into an existing category.',
    'After noticing differences, a child revises the horse category and creates a separate zebra category.',
    'Assimilation uses an existing schema. Accommodation changes a schema.',
  ],
  [
    2,
    4,
    'Proactive interference',
    'Retroactive interference',
    'Your old locker code keeps coming to mind when you try to recall the new code.',
    'After learning a new code you struggle to recall the old code.',
    'Older learning interferes with new recall in proactive interference. New learning interferes with old recall in retroactive interference.',
  ],
  [
    2,
    0,
    'Moderation',
    'Mediation',
    'The association between sleep and recall differs depending on stress level. What role does stress play?',
    'A model proposes that sleep changes attention, which in turn affects recall. What role does attention play?',
    'Moderation changes the strength or direction of a relationship. Mediation proposes an intervening pathway.',
  ],
  [
    2,
    1,
    'Sensation',
    'Perception',
    'Receptors transduce incoming light into neural signals. Which process is illustrated?',
    'An observer organizes visual input into a recognizable face. Which process is illustrated?',
    'Sensation registers input. Perception organizes and interprets it.',
  ],
  [
    3,
    7,
    'Broca’s aphasia',
    'Wernicke’s aphasia',
    'In a classic language vignette, speech is effortful and nonfluent with relatively preserved comprehension.',
    'In a classic language vignette, speech is fluent but lacks meaning and comprehension is impaired.',
    'Contrast fluency and comprehension in these textbook profiles.',
  ],
]
contrastsBank.forEach(([s, t, a, b, left, right, why], i) => {
  for (const k of [0, 1]) {
    const id = s + '.xpair' + i + '-' + k
    catalog[id] = {
      id,
      s,
      t,
      options: [a, b],
      correct: [k],
      tags: [k ? b : a],
      links: [a, b],
      prompt: (k ? right : left) + ' Which concept fits best?',
      why,
      format: 'Comparison',
      d: 1,
      pair: i,
    }
  }
})
function contrasts() {
  const learned = [...M.pairs.values()].filter((p) => p.count >= 2)
  show(
    'pairs',
    back +
      '<h1>Confusable concepts</h1><p>Choose the best fit, then identify the feature that separates the two cases.</p>' +
      learned
        .map((p) =>
          btn(
            p.count + ' errors · ' + p.keys.map((k) => M.concepts.get(k).name).join(' vs '),
            'practice([' + p.keys.map((k) => conceptIndex(M.concepts.get(k))).join(',') + '])',
          ),
        )
        .join('') +
      btn('Mix all contrasts', 'pairDrill(-1)', 'primary') +
      contrastsBank.map(([, , a, b], i) => btn(a + ' vs ' + b, 'pairDrill(' + i + ')')).join(''),
  )
}
function pairDrill(i) {
  begin(
    shuffle(
      Object.values(bank)
        .filter((q) => q.pair != null && (i < 0 || q.pair === i))
        .map((q) => q.id),
    ),
    'contrast',
  )
}
