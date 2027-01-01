// Original bank IDs stay course-local. Ranges below use one-based numbers within each topic.
const groups = [
  [
    'Developmental influences:1-9,12-15,20|Developmental research:10-11,16-19',
    'Ecological systems:2-4,10,20|Research design:1,7-9,11-15,18-19|Cognitive development:5-6,16-17',
    'Prenatal stages:1-5,9-10,16-17,19|Prenatal risks:6-8,11-12,18,20|Newborn perception and care:13-15',
    'Neural development:1-8,18|Cell functions:10-12|Perceptual and motor development:9,13-17,19-20',
    'Executive control:1-9,17,19|Theory of mind:10-16,18,20',
    'Self-concept:1-7,11-14,20|Identity formation:8-10|Social understanding:15-19',
    'Moral reasoning:1-9,19|Prosocial behaviour:10-15,20|Aggression:16-18',
    'Attachment:1-10|Emotion regulation:11-20',
    'Language acquisition:1-2,9-13,16-20|Speech perception and lateralization:3-8,14-15',
  ],
  [
    'Historiography:1-7,13-14|Philosophical foundations:8-12,15',
    'Freudian drives and personality:1-2,11-12|Psychoanalytic method:3-4,8-10,13-15|Defence mechanisms:5-7',
    'Ego and object relations:1-3|Jungian psychology:4-8|Individual and interpersonal psychology:9-15',
    'Treatment models:1-6|Psychiatric diagnosis:7-15',
    'Early behaviourism:1-2,7-8,14|Associative learning:3-6,15|Neobehaviourism:9-13',
    'Operant conditioning:1-4,15|Limits of conditioning:5-7|Social learning:8-14',
    'Existential psychology:1-7,14|Humanistic psychology:8-13,15',
  ],
  [
    'Psychological perspectives:1-6,12,14,17-20|Research design:7-11,13,15-16',
    'Sensory thresholds:1-6,14,18,20|Signal detection:7-10,15-16|Retinal processing:11-13,17,19',
    'Object recognition:1-2,6-9,15-16,19|Perceptual organization:3-4,18,20|Depth and motion:5,10-14,17',
    'Visual search:1-5,11-12|Selective attention:6-10,13-20',
    'Sensory memory:1-4|Working memory:5-10,15,19|Long-term memory:11-14,16-18,20',
    'Non-associative learning:1,18|Classical conditioning:2-4,14,16|Operant conditioning:5,7-8,13,19|Negative reinforcement:6|Cognitive and biological learning:9-12,15,17,20',
    'Concept formation:1-6|Reasoning and judgement:7-14|Problem solving:15-20',
  ],
  [
    'Cell division and inheritance:1-6,11-12|Gene expression:7-10,13-15|Behavioural genetics:16-30',
    'Anatomical orientation:1-6|Bone remodelling:7-9|Muscle contraction:10-16|Neuromuscular transmission:17-24|Motor control:25-30',
    'Cardiac cycle:1-7|Circulation:8-16|Gas exchange:17-23|Breathing regulation:24-30',
    'Digestion:1-9|Energy metabolism:10-15|Enteric nervous system:16-19|Gut–brain signalling:20-30',
    'Hormone signalling:1-8,24-27|Thyroid regulation:9-13|Reproductive endocrinology:14-23|Glucose regulation:28-30',
    'Action potentials:1-13|Synaptic transmission:14-25|Neurotransmitters and excitability:26-30',
    'Glial cells:1-8,29-30|Glymphatic clearance:9-12|Immunity and barriers:13-15,27-28|Multiple sclerosis:16-26',
    'Cerebrospinal fluid:1-7|Brain structures:8-14|Autonomic nervous system:15-19|Cranial nerves:20-25|Sensory receptors:26-30',
  ],
  [
    'Natural selection:1-4,6-7|Evolutionary explanations:5,8-10',
    'Pre-Darwinian theories:1-6|Darwinian evolution:7-10',
    'Wallace on human origins:1-4|Darwin on mental continuity:5-10',
    'Natural theology:1-6|Agnosticism:7-10',
    'Origins of speech:1-5|Language and thought:6-10',
    'Consciousness and causation:1-5|Evolution of consciousness:6-10',
    'Memetic transmission:1-7|Cultural evolution:8-10',
    'Language faculty:1-7|Language adaptation:8-10',
    'Sexual selection and mate choice:1-5|Parental investment:6-10',
    'Kin selection and inclusive fitness:1-5|Reciprocal altruism and cooperation:6-10',
    'Evolutionary psychology and EEA:1-5|Mental modularity:6-10',
    'Social brain hypothesis:1-5|Theory of mind and coalitions:6-10',
    'Evolution of emotions:1-5|Evolutionary morality and ethics:6-10',
    'Adaptive heuristics and error management:1-6|Perceptual adaptations:7-10',
    'Dual-inheritance theory:1-5|Gene-culture coevolution:6-10',
    'Hominin evolution:1-5|Brain expansion hypotheses:6-10',
    'Evolutionary psychiatry:1-5|Mismatch and defensive adaptations:6-10',
    'Spandrels and exaptation:1-5|Tinbergen four questions and critiques:6-10',
  ],
]
const formats = [
  'Choice',
  'Definition',
  'Scenario',
  'Comparison',
  'Application',
  'Recall',
  'Multi-select',
  'Find the error',
  'Explain',
]
const levels = ['Foundation', 'Intermediate', 'Advanced']
const catalog = {}
courses.forEach((c, s) =>
  c.topics.forEach((topic, t) => {
    const tags = topic.items.map(() => [])
    for (const group of groups[s][t].split('|')) {
      const [name, ranges] = group.split(':')
      for (const range of ranges.split(',')) {
        const [lo, hi = lo] = range.split('-').map(Number)
        for (let i = lo; i <= hi; i++) tags[i - 1].push(name)
      }
    }
    topic.items.forEach(([prompt, c, d1, d2, d3, why, tip], i) => {
      const options = [c, d1, d2, d3]
      const id = s + '.' + (t * topic.items.length + i)
      // Conservative editorial defaults, editable in the concept manager.
      const format = /example of|illustrates|a (child|student|patient|researcher) |scenario/i.test(prompt)
        ? 'Scenario'
        : /differ|contrast|compared|distinguish|versus/i.test(prompt)
          ? 'Comparison'
          : /called|defined as|refers to|what is (a |the term )?/i.test(prompt)
            ? 'Definition'
            : 'Choice'
      catalog[id] = {
        id,
        s,
        t,
        prompt,
        options,
        why: why || '',
        tip: tip || '',
        tags: tags[i],
        format,
        d: format === 'Scenario' ? 2 : format === 'Comparison' ? 1 : 0,
        correct: [0],
      }
    })
  }),
)
// Additional hand-authored exercises. Positions are shuffled at presentation.
function exercise(key, t, concept, format, d, prompt, options, correct, why, related = []) {
  const id = '2.x' + key
  catalog[id] = { id, s: 2, t, prompt, options, correct, why, format, d, tags: [concept, ...related] }
}
const nr = 'Negative reinforcement',
  np = 'Negative punishment',
  wm = 'Working memory'
const consequences = [nr, np, 'Positive reinforcement', 'Positive punishment']
catalog['2.105'].tags.push('Operant conditioning')
catalog['2.105'].links = [null, 'Positive reinforcement', 'Positive punishment', np]
catalog['2.105'].why =
  'The beep ends and buckling increases. Negative means removal. Reinforcement means the behaviour increases.'
for (const [i, prompt, answer, why] of [
  [
    1,
    'A student starts submitting earlier because doing so stops reminder emails. What shaped early submission?',
    0,
    'Removing reminders increases early submission. Punishment would decrease the behaviour.',
  ],
  [
    2,
    'After late submissions cost a student access to a preferred lab, lateness decreases. What shaped lateness?',
    1,
    'A privilege is removed and lateness falls. Reinforcement would increase lateness.',
  ],
  [
    3,
    'A player interrupts teammates less often after losing game time for each interruption. Which process is illustrated?',
    1,
    'Removing game time decreases interruptions. No aversive event is added.',
  ],
  [
    4,
    'A runner stretches more often because stretching relieves tightness. What explains the increase?',
    0,
    'Relief removes an unpleasant sensation and increases stretching.',
  ],
]) {
  exercise(i, 5, consequences[answer], 'Application', 2, prompt, consequences, [answer], why, [
    'Operant conditioning',
  ])
  catalog['2.x' + i].links = consequences
}
exercise(
  5,
  5,
  np,
  'Comparison',
  1,
  'What distinguishes negative punishment from negative reinforcement?',
  [
    'Removal decreases behaviour',
    'Removal increases behaviour',
    'Addition decreases behaviour',
    'Addition increases behaviour',
  ],
  [0],
  'Both involve removal. Punishment decreases behaviour and reinforcement increases it.',
  [nr],
)
catalog['2.x5'].links = [null, nr, 'Positive punishment', 'Positive reinforcement']
exercise(
  6,
  5,
  nr,
  'Recall',
  0,
  'Name the operant process in which removal increases a behaviour.',
  [nr],
  [0],
  'Negative denotes removal. Reinforcement increases behaviour.',
)
exercise(
  7,
  5,
  np,
  'Recall',
  0,
  'Name the operant process in which removal decreases a behaviour.',
  [np],
  [0],
  'Negative denotes removal. Punishment decreases behaviour.',
)
exercise(
  8,
  4,
  wm,
  'Multi-select',
  1,
  'Select all components of Baddeley’s updated working memory model.',
  [
    'Central executive',
    'Semantic memory',
    'Episodic buffer',
    'Visuospatial sketchpad',
    'Procedural memory',
    'Phonological loop',
  ],
  [0, 2, 3, 5],
  'Semantic and procedural memory belong to long-term memory. The other four are working memory components.',
)
exercise(
  9,
  4,
  wm,
  'Application',
  2,
  'You mentally rotate a floor plan to find an exit. Which component holds the changing layout?',
  ['Central executive', 'Phonological loop', 'Visuospatial sketchpad', 'Episodic buffer'],
  [2],
  'The sketchpad manipulates spatial information. The executive coordinates attention.',
)
exercise(
  10,
  4,
  wm,
  'Recall',
  1,
  'Name the component that coordinates attention in Baddeley’s model.',
  ['Central executive', 'The central executive'],
  [0],
  'The executive coordinates attention across the other components.',
)
exercise(
  11,
  4,
  wm,
  'Find the error',
  1,
  'Which working memory claim is incorrect?',
  [
    'The executive directs attention',
    'The sketchpad stores speech sounds',
    'The buffer integrates information',
    'The loop maintains verbal material',
  ],
  [1],
  'The phonological loop maintains speech sounds. The sketchpad maintains spatial and visual material.',
)
exercise(
  12,
  5,
  nr,
  'Explain',
  2,
  'A driver buckles up more often to stop a buzzer. Explain why negative punishment is the wrong label.',
  [
    'Buckling increases, so this is reinforcement. The buzzer is removed, so it is negative. Punishment would reduce buckling.',
  ],
  [0],
  'Check that you explained both removal and the direction of behaviour change.',
  [np],
)

// The source banks include applied questions phrased without scenario keywords.
for (const id of ['0.143', '0.144', '1.20', '3.32', '3.33'])
  Object.assign(catalog[id], { format: 'Scenario', d: 1 })
for (const [id, s, t, concept, prompt, options, why] of [
  [
    'selection',
    4,
    0,
    'Natural selection',
    'Island birds vary in heritable beak shape. After a drought, one shape becomes common. Which finding best supports selection?',
    [
      'Birds with that shape left more offspring',
      'All birds produced the same number of young',
      'Each bird changed its beak to fit new seeds',
      'Beak shapes were copied from nearby birds',
    ],
    'Selection requires heritable variation and differential reproduction. Individual change or imitation does not establish that mechanism.',
  ],
  [
    'bone',
    3,
    1,
    'Bone remodelling',
    'A tissue sample shows cells removing old bone matrix before replacement. Which cells are doing the removal?',
    ['Osteoclasts', 'Osteoblasts', 'Schwann cells', 'Astrocytes'],
    'Osteoclasts resorb bone. Osteoblasts deposit new matrix. The other two are glial cells.',
  ],
  [
    'defence',
    1,
    1,
    'Defence mechanisms',
    'In a Freudian account, someone directs aggressive impulses into a career in competitive sport. Which mechanism best fits?',
    ['Sublimation', 'Projection', 'Repression', 'Transference'],
    'The impulse is channelled into a valued activity. It is neither attributed to someone else nor excluded from awareness.',
  ],
  [
    'base',
    0,
    7,
    'Attachment',
    'A child checks that a parent is nearby, then ventures further into a playroom. Which function explains the exploration?',
    ['Secure base', 'Safe haven', 'Social reward', 'Emotion suppression'],
    'A secure base supports exploration. A safe haven provides comfort in response to distress.',
  ],
]) {
  const key = s + '.x' + id
  catalog[key] = {
    id: key,
    s,
    t,
    tags: [concept],
    format: 'Application',
    d: 2,
    prompt,
    options,
    correct: [0],
    why,
  }
}
