// Targeted Scenario & Application questions closing mastery coverage across all 131 concepts.
const scenarioBank = [
  [
    0,
    0,
    "Developmental research",
    "Application",
    2,
    "A longitudinal cohort study tracks children from pregnancy through age 12 and finds that toddlers exposed to chronic neighborhood noise later score lower on reading comprehension. To identify a genuine \"mechanism of change\" rather than a mere statistical association, what should the research team investigate next?",
    [
      "Whether chronic noise disrupts early sleep architecture and effortful attention, which in turn impairs phoneme decoding",
      "Whether the same correlation between neighborhood noise and reading scores replicates in a larger cross-sectional sample",
      "Whether reading comprehension improves gradually each school year or jumps abruptly upon entering secondary school",
      "Whether neighborhood noise predicts lower scores in mathematics and physical fitness as strongly as in reading"
    ],
    "Studying mechanisms of change requires specifying the biological, cognitive, or environmental processes that actually produce a developmental outcome. Replicating correlations, charting continuity versus discontinuity, or checking outcome breadth describes what changes without explaining how change occurs.",
    "Mechanisms of change specify the causal chain (how growth happens), not just the size or timing of a link."
  ],
  [
    0,
    1,
    "Research design",
    "Application",
    2,
    "A developmental team reports that mothers who smoked heavily during pregnancy have children with higher ADHD symptom scores at age 8, even after controlling for household income. Which research design would best distinguish whether this link reflects a direct intrauterine teratogenic effect rather than inherited genetic vulnerability?",
    [
      "Comparing prenatal smoking outcomes in mothers carrying genetically related versus genetically unrelated donor-egg IVF pregnancies",
      "Increasing the sample size of the observational cohort and measuring maternal smoking biweekly during all three trimesters",
      "Recruiting a cross-sectional comparison group of 8-year-olds and 14-year-olds whose mothers smoked during pregnancy",
      "Surveying both parents retrospectively about whether they experienced attention difficulties during their own primary school years"
    ],
    "Genetically informed IVF designs compare related and unrelated mother-offspring pairs; if prenatal smoking predicts ADHD only in genetically related pairs, shared inherited genes rather than a direct intrauterine effect likely drive the link. Larger observational cohorts, cross-sectional comparisons, and retrospective surveys leave maternal genes confounded with prenatal exposure.",
    "Donor-egg IVF designs separate the prenatal environment from inherited maternal genes."
  ],
  [
    0,
    1,
    "Cognitive development",
    "Scenario",
    2,
    "Over four months of weekly arithmetic sessions, a 6-year-old solves sums mostly by counting on her fingers in week 1, alternates between finger counting and counting up from the larger addend in week 8, and still reverts to finger counting on unfamiliar sums even after mastering retrieval in week 16. Which developmental account best explains this pattern?",
    [
      "Siegler's overlapping waves theory, in which multiple strategies coexist and shift gradually in relative frequency",
      "Classical stage theory, in which each qualitatively new cognitive structure replaces earlier strategies simultaneously",
      "Violation-of-expectation learning, in which unexpected arithmetic outcomes force immediate abandonment of old rules",
      "Maturational unfolding, in which preprogrammed neural schedules unlock retrieval independently of problem difficulty"
    ],
    "Siegler's overlapping waves model proposes that children maintain a repertoire of competing strategies at any given age, gradually increasing their use of more adaptive strategies while still falling back on older ones when task demands rise. Classical stage accounts expect cleaner transitions rather than prolonged coexistence.",
    "Overlapping waves = multiple strategies coexist at once, with better ones gradually rising in frequency."
  ],
  [
    0,
    2,
    "Prenatal stages",
    "Scenario",
    2,
    "Two pregnant patients are inadvertently exposed to the same high dose of a known teratogen for three days: Patient A during gestational week 5 and Patient B during gestational week 26. Based on prenatal staging principles, which pattern of developmental risk is most likely?",
    [
      "Major structural organ malformations in Patient A's embryo, versus subtler growth or functional CNS impairments in Patient B's fetus",
      "Either complete pregnancy loss or an unaffected embryo in Patient A, versus severe limb malformations in Patient B's fetus",
      "Functional CNS impairments only in Patient A's embryo, versus complete placental protection against teratogens in Patient B's fetus",
      "Identical structural defects in both pregnancies because the dose and three-day duration of exposure were held constant"
    ],
    "Week 5 falls within the embryonic stage of rapid organogenesis, when teratogens create peak risk for major structural anomalies, whereas week 26 falls in the fetal stage, when organs are largely formed but the central nervous system remains vulnerable to functional and growth impairments. The all-or-none rule applies earlier, during the germinal stage (weeks 0-2).",
    "Germinal = all-or-none; Embryonic = structural malformations; Fetal = functional and CNS effects."
  ],
  [
    0,
    2,
    "Prenatal risks",
    "Scenario",
    2,
    "A patient with severe bipolar disorder becomes pregnant while stabilized on sodium valproate and asks her perinatal psychiatry team whether she should stop all psychiatric medication immediately. Which clinical reasoning best reflects perinatal risk-management principles?",
    [
      "Transition to a safer alternative while weighing teratogenic risk against untreated maternal illness",
      "Discontinue all psychiatric medication abruptly because any psychotropic drug poses a greater developmental threat than maternal relapse",
      "Continue sodium valproate unchanged through the first trimester because dosage alone, not timing, governs neural tube vulnerability",
      "Defer any medication adjustment until the third trimester because the blood-brain barrier shields the embryo during early gestation"
    ],
    "Sodium valproate carries a high risk of neural tube defects and cognitive impairment, yet stopping all treatment abruptly risks severe maternal relapse, which also harms fetal and infant outcomes. Evidence-based perinatal care balances teratogenic risks against the risks of untreated maternal mental illness by transitioning to safer regimens.",
    "Perinatal prescribing weighs medication teratogenicity against the real risks of untreated maternal illness."
  ],
  [
    0,
    2,
    "Newborn perception and care",
    "Scenario",
    2,
    "Ten days after an uncomplicated delivery, a new mother feels tearful, overwhelmed, and easily irritated for several evenings, yet by day 16 her mood stabilizes and she feels warm and engaged with her newborn. Meanwhile, a second mother still experiences persistent anhedonia, exhaustion, and intrusive guilt eight weeks postpartum. How should a clinician classify these two presentations?",
    [
      "Transient maternity blues in the first mother and probable postnatal depression in the second",
      "Mild postnatal depression in the first mother and birth-related post-traumatic stress disorder in the second",
      "Normative postpartum sleep-deprivation fatigue in both mothers that typically resolves without targeted intervention",
      "Acute postpartum distress in the first mother and delayed-onset maternity blues in the second"
    ],
    "Maternity blues is mild, very common, and resolves spontaneously within roughly the first two weeks after birth, whereas persistent low mood, anhedonia, and impaired functioning lasting weeks into the postpartum period signal possible postnatal depression needing clinical evaluation.",
    "Maternity blues fades within ~2 weeks; persistent distress weeks later flags postnatal depression."
  ],
  [
    0,
    3,
    "Perceptual and motor development",
    "Scenario",
    2,
    "A 4-month-old infant cannot successfully reach for a dangling toy when placed upright in an unsupported seat, yet cleanly swipes and grasps the exact same toy two minutes later when her torso is stabilized in a reclined infant chair. What does this immediate shift best illustrate about early motor development?",
    [
      "Reaching competence emerges dynamically from the interaction of visual guidance, arm control, postural stability, and task support",
      "The infant lacks experience-expectant visual circuitry until primitive postural reflexes disappear permanently around 6 months",
      "Motor milestones follow a rigid top-down cortical timetable that operates independently of biomechanical constraints of the body",
      "Adult-like resting-state motor networks seen in neonates directly guarantee mature reaching once arm muscle mass doubles"
    ],
    "Integrated, reciprocal accounts of infancy show that motor performance depends on the real-time interplay of neural systems, postural control, bodily constraints, and task context. Stabilizing the trunk removes a biomechanical bottleneck and immediately unlocks visually guided reaching.",
    "Infant motor performance emerges from brain + body + posture + context working together."
  ],
  [
    0,
    3,
    "Cell functions",
    "Application",
    2,
    "A genetic defect selectively disrupts a developing neuron's ribosomes while leaving its mitochondria and cell membrane intact. Which cellular function will fail first as a direct consequence of this impairment?",
    [
      "Translating genetic instructions into structural proteins and enzymes for cell growth",
      "Generating usable ATP molecules to power active ion pumps across the neuronal membrane",
      "Regulating the selective passage of nutrients and ions into and out of the cytoplasm",
      "Organizing individual neurons into distinct cortical layers that form functional brain tissue"
    ],
    "Ribosomes synthesize proteins by assembling amino acids according to genetic instructions, so impairing them directly halts protein production. Usable ATP is produced primarily by mitochondria, and selective transport across the cell boundary is controlled by the cell membrane.",
    "Ribosomes build proteins; mitochondria produce ATP; the cell membrane controls transport."
  ],
  [
    0,
    5,
    "Self-concept",
    "Scenario",
    2,
    "Before a high-stakes university entrance exam, a 16-year-old who prides herself on being \"naturally smart\" stays up gaming until 3 a.m. and tells classmates she barely studied. When she earns a mediocre score, she feels noticeably relieved rather than devastated. Which self-protective mechanism best explains her behavior?",
    [
      "Self-handicapping, because creating an obstacle provides a ready excuse for failure that shields perceived ability",
      "The personal fable, because she assumes normal sleep requirements do not apply to someone as unique as herself",
      "Identity foreclosure, because she prematurely committed to low academic effort to satisfy peer expectations",
      "Autobiographical integration, because she is aligning past school memories with a realistic domain-specific self-concept"
    ],
    "Self-handicapping involves deliberately creating impediments (such as sleep deprivation or procrastination) before evaluation so that poor performance can be blamed on the obstacle rather than on low ability, thereby protecting fragile self-worth.",
    "Self-handicapping builds a pre-made excuse so failure blames the obstacle instead of your ability."
  ],
  [
    0,
    5,
    "Identity formation",
    "Scenario",
    2,
    "During his second year of university, Tariq leaves his pre-med track, audits philosophy and urban planning seminars, volunteers at two different nonprofits, and tells his advisor he feels unsettled because he is actively weighing competing values and careers without yet settling on one. Which of James Marcia's identity statuses best describes Tariq?",
    [
      "Identity moratorium, marked by active exploration of alternatives without a firm commitment",
      "Identity diffusion, marked by high anxiety and the absence of both exploration and commitment",
      "Identity foreclosure, marked by abandoning parental goals in favor of peer-endorsed commitments",
      "Identity achievement, marked by completing exploration and integrating provisional career plans"
    ],
    "In Marcia's model, identity moratorium characterizes adolescents and emerging adults who are actively exploring roles, ideologies, and career options without yet making a settled commitment. Diffusion lacks active exploration, whereas foreclosure involves commitment without exploration.",
    "Moratorium = actively searching (high exploration, low commitment) before committing."
  ],
  [
    0,
    5,
    "Social understanding",
    "Scenario",
    2,
    "A 17-year-old observes that she is boisterous and sarcastic with teammates, quiet and deferential with her grandparents, and intensely serious in debate club. Unlike three years earlier—when these shifts made her feel \"fake\"—she now explains that adjusting across contexts simply reflects her adaptability. What developmental milestone does this illustrate?",
    [
      "Late-adolescent reconciliation of contradictory \"multiple selves\" into a coherent, flexible identity",
      "Early-adolescent self-esteem decline triggered by heightened sensitivity to peer social comparison",
      "Preschool-style self-evaluation anchored in concrete, observable traits across unrelated settings",
      "Contingent self-worth driven entirely by seeking unconditional approval from each social group"
    ],
    "Whereas younger adolescents often experience role-specific personas as unsettling contradictions, late adolescents (ages 14-18) develop the cognitive capacity to reconcile \"multiple selves\" under higher-order abstractions such as adaptability.",
    "Late adolescents weave contradictory \"multiple selves\" into one coherent, flexible identity."
  ],
  [
    0,
    6,
    "Prosocial behaviour",
    "Scenario",
    2,
    "After a 5-year-old shoves a classmate to take a scooter, one parent yells, \"You are a selfish bully—go sit in your room!\" while another parent kneels and says, \"Look at Maya's scraped knee; shoving her really hurt her—how can you help make it right?\" According to moral development research, how are these two responses likely to differ?",
    [
      "The second uses induction to foster guilt and repair, whereas the first risks shame and defensiveness",
      "The first promotes autonomous morality through firm consequences, whereas the second reinforces hedonistic prosocial reasoning",
      "Both responses produce equivalent empathy because children rely on strict equality rules and cannot experience guilt before age 6",
      "The second encourages distributive equity rules, whereas the first strengthens conscience by highlighting public disapproval"
    ],
    "Inductive discipline highlights how a specific action harmed another person and encourages reparation, fostering constructive guilt and empathy. Global character attacks (\"selfish bully\") induce shame directed at the whole self, which often triggers defensiveness rather than prosocial repair.",
    "Induction targets the harmful act (guilt + repair); character attacks trigger shame + defensiveness."
  ],
  [
    0,
    7,
    "Emotion regulation",
    "Scenario",
    2,
    "When a 4-year-old bursts into tears because his block tower collapsed, his father sits beside him, says calmly, \"You look really frustrated that all your hard work fell down,\" waits for his breathing to slow, and asks whether he wants to rebuild a wider base together. Which developmental processes is the father demonstrating?",
    [
      "Emotion coaching and co-regulation, using verbal labeling (\"name it to tame it\") to scaffold self-regulation",
      "Emotion-dismissing parenting and intersubjectivity, redirecting attention away from distress toward motor mastery",
      "Permissive laissez-faire parenting, validating upset feelings without guiding the child toward problem-solving",
      "Independent self-regulation, allowing the child to resolve frustration internally without caregiver mentalization"
    ],
    "In John Gottman's framework, emotion coaching validates the child's feelings, labels them in words (\"name it to tame it\"), and guides collaborative problem-solving—providing co-regulation that gradually builds independent self-regulation across early childhood.",
    "Emotion coaching = validate + label the feeling + coach problem-solving (co-regulation)."
  ],
  [
    0,
    8,
    "Language acquisition",
    "Scenario",
    2,
    "Two deaf children born to hearing parents gain access to spoken English via cochlear implants at age 3: Child A received no accessible signed or spoken language during infancy, whereas Child B acquired a natural sign language from birth. Based on Friedmann and Rusou's (2015) findings on critical periods, what long-term grammatical outcome is most strongly predicted?",
    [
      "Child A will show lasting complex-syntax deficits, whereas Child B will acquire spoken syntax better atop an L1 base",
      "Both children will show identical syntactic deficits because spoken-language exposure began after the first-year critical period closed",
      "Neither child will show lasting syntactic deficits provided both receive intensive speech therapy before lateralization finishes at puberty",
      "Child B will show greater syntactic confusion than Child A because early sign-language exposure blocks neural commitment to spoken grammar"
    ],
    "Friedmann and Rusou (2015) argue that the critical period for first-language (L1) syntax closes during the first year of life, leaving infants deprived of accessible L1 input with enduring impairments in complex syntax. By contrast, learning a second language (L2) later remains achievable when built on an already-established L1 foundation, whether signed or spoken.",
    "Accessible L1 input (spoken or signed) in year 1 secures syntax and scaffolds later L2 learning."
  ],
  [
    0,
    8,
    "Speech perception and lateralization",
    "Scenario",
    2,
    "A researcher tests 6-month-old and 11-month-old infants raised exclusively in English-speaking homes on their ability to discriminate a subtle consonant contrast used in Hindi but not in English. While the 6-month-olds distinguish the Hindi contrast reliably, most 11-month-olds treat both sounds as the same English consonant. According to Patricia Kuhl's model, what explains this shift?",
    [
      "Neural commitment to native English phonetic prototypes, which warps perceptual space via the perceptual magnet effect",
      "Completion of hemispheric lateralization around the first birthday, which permanently ends auditory plasticity for speech",
      "Declining cochlear sensitivity to high frequencies, which prevents older infants from hearing brief consonant bursts",
      "Reduced exposure to infant-directed speech, causing older infants to rely exclusively on visual lip movements"
    ],
    "In Kuhl's framework, early language experience drives neural commitment to native phonetic prototypes; these prototypes act as perceptual magnets that pull nearby non-native sounds into native categories, accelerating native word learning while reducing sensitivity to non-native contrasts between 6 and 12 months.",
    "Neural commitment tunes perception to native prototypes, shrinking sensitivity to non-native contrasts."
  ],
  [
    1,
    0,
    "Historiography",
    "Application",
    2,
    "A historian argues that mass intelligence testing expanded rapidly in the United States during the 1910s not because of a single brilliant inventor, but because wartime military mobilization, industrial efficiency movements, and immigration anxieties created strong institutional demand for classification. How would Laurel Furumoto classify this historiographical approach?",
    [
      "External and naturalistic (\"new history\"), emphasizing sociocultural context and the Zeitgeist over lone heroes",
      "Internal and personalistic (\"old history\"), tracing theoretical lineages through great individual thinkers",
      "Presentist and celebratory, judging early psychometricians strictly by modern ethical and statistical standards",
      "Archival reductionism, prioritizing secondary textbook summaries over primary institutional documents"
    ],
    "External history analyzes the social, political, economic, and institutional contexts shaping psychological ideas, while naturalistic history highlights the Zeitgeist rather than heroic individuals—defining features of what Furumoto called the \"new history\" of psychology.",
    "External = social/institutional context; Naturalistic = Zeitgeist over heroic individuals."
  ],
  [
    1,
    0,
    "Philosophical foundations",
    "Application",
    2,
    "Two 19th-century theorists debate how humans see white when red, green, and blue lights spin rapidly on a disk. Theorist A insists the perception of white is simply the mechanical sum of three separate color sensations stacked together, whereas Theorist B argues that fusing those elements generates a qualitatively new mental experience absent from any single component. Whose positions does this debate mirror?",
    [
      "James Mill's \"mental physics\" versus John Stuart Mill's \"mental chemistry\"",
      "René Descartes's interactive dualism versus John Locke's tabula rasa empiricism",
      "Strict causal determinism versus humanistic free will in conscious deliberation",
      "Cultural relativism versus universalism in categorizing human sensory experience"
    ],
    "James Mill treated complex ideas as mechanical sums of elementary sensations (\"mental physics\"), whereas his son John Stuart Mill proposed \"mental chemistry,\" arguing that combined ideas synthesize into emergent qualities not found in the separate parts.",
    "James Mill = additive mental physics; J. S. Mill = emergent mental chemistry."
  ],
  [
    1,
    1,
    "Freudian drives and personality",
    "Scenario",
    2,
    "During a tense board meeting, an executive feels an immediate impulse to shout an insult at a rival, then feels a sharp pang of moral guilt for even imagining such cruelty, and finally waits until the Q&A period to ask a polite, probing question exposing a flaw in the rival's budget. In Freud's structural model, which agency orchestrates this final strategy?",
    [
      "The ego, operating on the reality principle to mediate between id impulses, superego prohibitions, and social constraints",
      "The superego, channeling aggressive energy directly into moralistic self-punishment to maintain group harmony",
      "The id, substituting a delayed verbal attack for immediate shouting to maximize gratification under the pleasure principle",
      "Thanatos, converting an unconscious death drive into constructive institutional critique during the phallic conflict"
    ],
    "In Freud's structural model, the id presses for immediate gratification (shouting) and the superego enforces moral guilt, while the ego operates on the reality principle to craft a realistic compromise reconciling internal demands with external social reality.",
    "Id demands now; Superego imposes moral guilt; Ego brokers a realistic compromise."
  ],
  [
    1,
    1,
    "Psychoanalytic method",
    "Scenario",
    2,
    "Months into psychodynamic therapy, a client reacts to her calm, supportive therapist with intense resentment and fear of abandonment, accusing him of being just as cold and critical as her late father. Meanwhile, a skeptical philosopher notes that whether the client accepts or rejects this interpretation, the analyst treats either reaction as confirming unconscious conflict. Which two concepts are illustrated?",
    [
      "Transference in the clinical relationship, paired with Karl Popper's falsifiability critique of psychoanalysis",
      "Parapraxis in the client's accusation, paired with Freud's empirical defense of hypnosis over free association",
      "Latent dream displacement, paired with Josef Breuer's original cathartic \"talking cure\" protocol",
      "Countertransference by the therapist, paired with modern evidence-based validation of defense mechanisms"
    ],
    "Redirecting unresolved feelings from an early caregiver onto the analyst illustrates transference, while Karl Popper argued that classical psychoanalysis lacks scientific falsifiability when both agreement and disagreement (interpreted as resistance) are counted as confirming the hypothesis.",
    "Transference replays caregiver feelings on the analyst; Popper critiqued unfalsifiable interpretations."
  ],
  [
    1,
    2,
    "Ego and object relations",
    "Scenario",
    2,
    "Rather than explaining a client's chronic distrust of romantic partners as a fixation in biological libidinal drives, a post-Freudian clinician examines how the client internalized an unpredictable, rejecting mental image of an early caregiver and unconsciously expects every new partner to act like that internal figure. Which theoretical tradition directly guides this formulation?",
    [
      "Object relations theory (Melanie Klein), focusing on internalized caregiver models shaping adult ties",
      "Classical Freudian drive theory, focusing on unresolved instinctual tension from the oral and phallic stages",
      "Analytical psychology, focusing on inherited collective archetypes operating independently of early family experience",
      "Radical behaviorism, focusing exclusively on observable schedules of social reinforcement in adult relationships"
    ],
    "Object relations theory shifted focus from biological drives to how infants internalize mental representations (\"objects\") of early caregivers, which then act as relational templates shaping expectations and interactions in later life.",
    "Object relations = internalized early caregiver templates guiding later relationships."
  ],
  [
    1,
    2,
    "Jungian psychology",
    "Scenario",
    2,
    "A midlife architect realizes he has spent decades projecting his own disowned envy and competitiveness onto younger colleagues while maintaining an outwardly selfless persona. Over years of reflection, he consciously acknowledges these darker tendencies and integrates them with his creative strengths into a more balanced sense of self. In Carl Jung's analytical psychology, what core process is unfolding?",
    [
      "Individuation, achieved in part by confronting and integrating the unacknowledged shadow archetype",
      "Sublimation, achieved by redirecting repressed Oedipal libido into socially admired architectural designs",
      "Ego defense consolidation, achieved by strengthening repression to keep collective archetypes unconscious",
      "Introverted regression, achieved by withdrawing psychic energy from external relationships into personal complexes"
    ],
    "In Jungian theory, the shadow represents unacknowledged or darker parts of the psyche that people often project onto others; bringing the shadow and other unconscious elements into conscious harmony is central to individuation—the lifelong integration of the whole self.",
    "Confronting and integrating the disowned Shadow drives Jungian individuation."
  ],
  [
    1,
    3,
    "Treatment models",
    "Application",
    2,
    "In the early 1800s, a newly appointed asylum director removes iron shackles from long-term residents, replaces beatings and bloodletting with regular gardening, respectful conversation, sunlit dining rooms, and structured daily routines, and insists that patients retain dignity and capacity for recovery. Which historical movement is this director implementing?",
    [
      "Moral treatment, modeled on reformers such as Philippe Pinel and the York Retreat",
      "Humoral medicine, modeled on Hippocrates's effort to rebalance bodily fluids through physical regimen",
      "Clinical psychometrics, modeled on Lightner Witmer's diagnostic evaluation clinic of 1896",
      "Somatic asylum psychiatry, modeled on biological theories linking insanity exclusively to brain lesions"
    ],
    "Moral treatment arose in the late 18th and early 19th centuries—exemplified by Philippe Pinel and the York Retreat—replacing physical restraints and harsh somatic procedures with humane care, structured routines, and respectful environments.",
    "Moral treatment = Pinel & York Retreat replacing chains with humane, structured care."
  ],
  [
    1,
    3,
    "Psychiatric diagnosis",
    "Application",
    2,
    "A national health ministry replaces a diagnostic checklist that forces clinicians to assign patients to one of ten discrete personality disorder categories with a framework that rates overall severity of personality impairment alongside continuous maladaptive trait domains. Which contemporary diagnostic shift does this reform mirror?",
    [
      "The ICD-11 shift away from rigid categorical personality labels toward dimensional models of severity and traits",
      "Emil Kraepelin's 19th-century effort to separate severe psychoses into sharply bounded biological disease entities",
      "Thomas Szasz's proposal to abolish psychiatric classification altogether because mental disorders are social myths",
      "The DSM-III (1980) introduction of Borderline Personality Disorder as a distinct categorical diagnosis"
    ],
    "Unlike traditional categorical frameworks (such as DSM-III's discrete personality disorder categories), ICD-11 moves toward a dimensional model assessing overall impairment severity and continuous trait domains, better reflecting clinical overlap and variation.",
    "ICD-11 replaces discrete personality boxes with dimensional severity and trait ratings."
  ],
  [
    1,
    4,
    "Early behaviourism",
    "Scenario",
    2,
    "A 1925 pediatric clinic treats a 4-year-old boy who panics at the sound of a vacuum cleaner by gradually bringing a quiet vacuum closer across several sessions while he eats his favorite pudding alongside calm peers, until he touches the running machine without crying. Which early behaviorist milestone directly pioneered this clinical strategy?",
    [
      "Mary Cover Jones's 1924 study with \"Peter,\" showing conditioned fears can be unlearned",
      "John B. Watson and Rosalie Rayner's 1920 \"Little Albert\" study, demonstrating complete extinction of infant phobias",
      "Wilhelm Wundt's introspective training method, isolating the child's subjective sensory elements of loud noise",
      "Ivan Pavlov's spontaneous recovery protocol, repeatedly sounding the vacuum after a rest interval without food"
    ],
    "Whereas Watson and Rayner demonstrated fear conditioning in Little Albert without reversing it, Mary Cover Jones's 1924 study with Peter showed that conditioned fears can be systematically unlearned via gradual counterconditioning and peer modeling, laying groundwork for modern exposure therapies.",
    "Watson conditioned fear (Little Albert); Mary Cover Jones unlearned fear (Peter, counterconditioning)."
  ],
  [
    1,
    4,
    "Neobehaviourism",
    "Scenario",
    2,
    "A researcher lets one group of mice freely explore a multi-room arena for seven days with no food reward anywhere inside. On day 8, food is placed in a far corner, and by day 9 those mice take efficient shortcuts to the food just as quickly as mice rewarded in that corner since day 1. How would Edward Tolman interpret this finding against strict stimulus-response behaviorism?",
    [
      "Unrewarded mice built a \"cognitive map\" via latent learning, proving learning occurs without immediate reward",
      "The unrewarded mice stamped in reflex arcs through Clark Hull's drive-reduction equations before any food was introduced",
      "The unrewarded mice followed Edward Thorndike's Law of Effect through immediate hunger reduction during free exploration",
      "The unrewarded mice proved that objective animal behavior cannot be studied scientifically without returning to introspection"
    ],
    "Tolman's latent learning experiments demonstrated that animals acquire internal spatial representations (\"cognitive maps\") during unrewarded exploration and express them once motivated by a reward, showing that learning does not require immediate reinforcement.",
    "Tolman's latent learning = cognitive maps formed silently before any reward appears."
  ],
  [
    1,
    5,
    "Limits of conditioning",
    "Scenario",
    2,
    "After tasting spiced mango chutney for the first time at noon, a traveler attends a bright outdoor festival with loud drums and develops food poisoning five hours later. The next week, she feels intense nausea at the smell of mango chutney yet feels no aversion to drums or festival banners. Which finding challenging classical behaviorism's assumptions does this illustrate?",
    [
      "Garcia's taste-aversion research showing organisms are biologically prepared to link tastes with delayed illness rather than arbitrary cues",
      "Watson's law of temporal contiguity showing that any neutral stimulus requires a multi-hour delay to form a durable conditioned response",
      "Skinnerian extinction showing that repeated exposure to festival music rapidly erased an initial conditioned aversion to banners",
      "Breland's instinctive drift showing that operantly trained food-seeking behaviors automatically revert to innate foraging routines"
    ],
    "Traditional behaviorism assumed equipotentiality and brief pairing delays, but John Garcia showed that organisms are biologically prepared to associate gustatory cues with gastrointestinal illness even across hours-long delays while failing to associate illness with concurrent sights or sounds.",
    "Garcia effect = selective taste-to-nausea wiring that bridges hours-long delays."
  ],
  [
    1,
    5,
    "Social learning",
    "Scenario",
    2,
    "A medical student watches a senior surgeon suture a wound and accurately explains every step to a peer afterward, yet refuses to attempt the stitch during her rotation because she doubts her capability and saw another trainee reprimanded for trying too soon. Which concepts from Albert Bandura's social-cognitive theory best explain why she knows the skill without performing it?",
    [
      "The learning-performance distinction alongside low self-efficacy and vicarious punishment suppressing motivation",
      "Failures of attention and retention, proving no observational learning occurred without direct motor reinforcement",
      "Classical counterconditioning, where observing a reprimand extinguished her previously acquired surgical reflexes",
      "Radical behaviorist shaping, where complex motor sequences cannot be learned cognitively prior to overt trials"
    ],
    "Bandura broke with strict behaviorism by separating observational learning (demonstrated by her accurate recall after attention and retention) from overt performance, which depends on motivational factors including vicarious consequences and self-efficacy beliefs.",
    "Learning (can describe it) ≠ Performance (will do it); motivation, vicarious outcomes, and self-efficacy bridge the gap."
  ],
  [
    1,
    6,
    "Existential psychology",
    "Application",
    2,
    "A researcher studying resilience among former political prisoners declines to test reinforcement schedules or measure unconscious drive conflicts; instead, she conducts in-depth individual life-history interviews exploring how each survivor constructed personal purpose and exercised moral choice amid captivity. Which tradition and methodological stance does her study embody?",
    [
      "Existential-humanistic psychology using an idiographic approach aligned with Frankl's search for meaning",
      "Neobehaviorist hypothetico-deductive research using a nomothetic model to uncover universal stimulus-response laws",
      "Classical psychoanalytic historiography using retrospective dream interpretation to isolate repressed childhood traumas",
      "Biological psychiatry using standardized symptom checklists to identify heritable stress-vulnerability traits"
    ],
    "Existential and humanistic psychologists (including Viktor Frankl) emphasized human agency, subjective lived experience (phenomenology), and the search for meaning, favoring idiographic, holistic, qualitative methods over strictly nomothetic natural-science models.",
    "Existential-humanistic = idiographic focus on lived meaning and agency, rejecting strict determinism."
  ],
  [
    1,
    6,
    "Humanistic psychology",
    "Scenario",
    2,
    "Growing up, Elena noticed her parents praised her warmly only when she hid anger and earned top grades in engineering, withdrawing affection whenever she painted or voiced frustration. As an adult, she feels chronically empty despite a lucrative engineering career and struggles to know what she genuinely enjoys. How would Carl Rogers explain Elena's distress?",
    [
      "Internalized \"conditions of worth\" overrode her organismic valuing process, creating painful incongruence",
      "Unmet lower prepotent physiological needs blocked her from advancing into Maslow's stage of aesthetic self-actualization",
      "Unresolved transference toward demanding parents prevented her ego from sublimating aggressive drives into artistic work",
      "Inconsistent external reinforcement schedules extinguished her innate artistic reflexes during early adolescence"
    ],
    "In Rogers's theory, when love and approval depend on meeting others' expectations (\"conditions of worth\"), people suppress their innate organismic valuing process—the internal guide to growth—resulting in painful incongruence and alienation from genuine feelings.",
    "Conditions of worth (\"loved only if...\") distort the organismic valuing process and breed incongruence."
  ],
  [
    2,
    0,
    "Research design",
    "Application",
    2,
    "While summarizing a cognitive neuroscience article using the QALMRI framework, a student writes: \"If sleep consolidates vocabulary by actively stabilizing hippocampal traces rather than merely shielding memories from daytime interference, then participants who sleep after learning should outperform an equally quiet awake-rest group with zero new verbal input.\" Which QALMRI section has the student written?",
    [
      "Logic, because it states the if-then link connecting competing hypotheses to predicted experimental outcomes",
      "Results, because it reports the observed statistical difference between the sleep and quiet-rest groups",
      "Inferences, because it evaluates how the study's actual findings revise broader theories of memory consolidation",
      "Question, because it introduces the broad scientific puzzle of how sleep relates to human language retention"
    ],
    "In the QALMRI method, the Logic (\"L\") section articulates the conditional if-then reasoning that connects each Alternative hypothesis to the specific experimental pattern that would support or refute it.",
    "QALMRI Logic = the \"If hypothesis X is true, then the experiment should yield Y\" bridge."
  ],
  [
    2,
    1,
    "Signal detection",
    "Scenario",
    2,
    "An airport security agency announces that missing a concealed weapon will result in immediate dismissal, whereas flagging a harmless bag for a quick hand check carries zero penalty. Over the next month, screeners' hit rate rises substantially while their false-alarm rate also climbs sharply on the exact same X-ray machines. In Signal Detection Theory, what changed?",
    [
      "Screeners adopted a more liberal response criterion (bias toward saying \"yes\") while perceptual sensitivity stayed unchanged",
      "Screeners increased their perceptual sensitivity (d') by sharpening their ability to separate weapons from background clutter",
      "Screeners shifted toward a more conservative response criterion, prioritizing correct rejections over avoiding costly misses",
      "The X-ray machines' physical signal-to-noise ratio improved, simultaneously raising both hits and false alarms"
    ],
    "Making misses far costlier than false alarms shifts an observer's decision criterion in a liberal direction, elevating both hits and false alarms together without altering underlying perceptual sensitivity (d') or physical signal-to-noise ratio.",
    "Hits AND false alarms rising together signals a more liberal response bias, not higher sensitivity."
  ],
  [
    2,
    1,
    "Retinal processing",
    "Scenario",
    2,
    "An amateur astronomer steps outside on a moonless night and tries to spot a very faint star by staring straight at its position, only to see it vanish—yet the moment she shifts her gaze slightly to the side, the faint star reappears as a dim gray speck. What retinal organization best explains this effect?",
    [
      "The fovea holds low-sensitivity cones, while peripheral retina holds light-sensitive achromatic rods",
      "Peripheral cones undergo rapid sensory adaptation in darkness, leaving foveal rods to detect dim starlight in grayscale",
      "Direct fixation projects the star onto the optic disc, whereas shifting gaze moves the image onto color-sensitive ganglion cells",
      "Foveal photoreceptors require chromatic contrast to transduce photons, whereas peripheral bipolar cells amplify wavelength cues"
    ],
    "Cones are concentrated in the fovea and provide sharp color vision in bright light but have poor sensitivity in dim conditions. Looking slightly off-center projects the faint star onto the rod-rich peripheral retina, where rods' superior light sensitivity detects the dim stimulus without color.",
    "Fovea = cones (bright, sharp, color); periphery = rods (dim light, grayscale)—look slightly off-center in the dark."
  ],
  [
    2,
    2,
    "Perceptual organization",
    "Scenario",
    2,
    "A designer creates a logo using only four disconnected black pie-slice cutouts arranged around an empty center; viewers immediately see a crisp, solid white square floating over four black circles. Moreover, whether the poster hangs in bright noon sunlight or dim indoor light, the black cutouts still appear equally black. Which two perceptual principles explain these observations?",
    [
      "Gestalt closure producing an illusory complete figure, paired with lightness constancy across changing illumination",
      "Gestalt similarity grouping identical black shapes, paired with binocular disparity creating foreground depth",
      "Bottom-up feature detection of physical white edges, paired with dark adaptation stabilizing photoreceptor firing",
      "Induced motion between contrasting regions, paired with size-distance invariance scaling the central square"
    ],
    "Closure reflects the visual system's tendency to fill in gaps and perceive incomplete elements as whole, bounded objects, while lightness constancy keeps surfaces appearing consistently light or dark despite wide shifts in ambient illumination.",
    "Closure completes missing contours into wholes; lightness constancy keeps black looking black in sun or shade."
  ],
  [
    2,
    2,
    "Depth and motion",
    "Scenario",
    2,
    "Seated inside a stationary commuter train, Maya looks out the window as an adjacent train on the next track glides slowly forward; for two jarring seconds, she vividly feels her own train rolling backward before noticing the station platform beside her has not moved. Which motion phenomenon did Maya experience?",
    [
      "Induced motion, where movement of a large surrounding frame is misattributed to a stationary viewer",
      "Stroboscopic motion, in which rapid presentation of discrete still frames creates an illusion of continuous movement",
      "Size-distance invariance failure, in which shrinking retinal images trigger a miscalculation of backward velocity",
      "Binocular disparity reversal, in which mismatched images between the two eyes invert perceived travel direction"
    ],
    "Induced motion occurs when movement of a large surrounding visual frame (such as an adjacent train filling the window or clouds moving past the moon) makes a stationary object or observer appear to move in the opposite direction.",
    "Induced motion = a moving frame tricks you into seeing the stationary object move the opposite way."
  ],
  [
    2,
    4,
    "Sensory memory",
    "Scenario",
    2,
    "In a vision lab, participants view a 12-digit grid flashed for 50 milliseconds, followed by a tone signaling which single row to report. When the tone sounds immediately at offset, participants report nearly every digit in the cued row, but when the tone is delayed by just 1 second, accuracy collapses to roughly one-third of the row. What does this sharp drop reveal about visual sensory (iconic) memory?",
    [
      "Iconic memory briefly holds most of the visual array, but decays within a second unless attended",
      "Iconic memory can encode at most four digits at once, so delayed tones simply expose its narrow perceptual bottleneck",
      "Delayed tones disrupt long-term retrieval cues while leaving the underlying visual trace intact for several seconds",
      "Auditory tones erase digits already transferred into working memory by overloading the phonological loop"
    ],
    "As in Sperling's partial-report paradigm, near-perfect accuracy with an immediate cue demonstrates that almost all 12 items were briefly available in visual sensory memory, whereas the rapid decline over a 1-second delay shows how quickly unattended iconic traces decay.",
    "Immediate cue proves high iconic capacity; 1-second collapse proves ultra-brief decay."
  ],
  [
    2,
    5,
    "Non-associative learning",
    "Scenario",
    2,
    "After moving near a railway line, Jonah stops noticing the nightly 11 p.m. freight train within two weeks. However, on an evening right after a thunderous lightning strike rattles his apartment windows, Jonah jumps startled at the soft click of his refrigerator turning on and stays jumpy at every faint hallway sound. Which pair of non-associative learning processes explains these two shifts?",
    [
      "Habituation to the repeated, harmless train, followed by sensitization from the intense lightning strike",
      "Extinction of a conditioned fear response to the train, followed by spontaneous recovery triggered by the storm",
      "Sensory adaptation of cochlear hair cells to low frequencies, followed by classical conditioning of the refrigerator click",
      "Negative reinforcement of ignoring the train, followed by stimulus generalization from thunder to kitchen appliances"
    ],
    "Both shifts represent non-associative learning involving single stimuli rather than stimulus-stimulus or response-outcome pairings: habituation decreases responsiveness to a repeated benign stimulus, whereas sensitization heightens responsiveness even to mild unrelated stimuli after an intense or noxious event.",
    "Habituation turns responsiveness down after harmless repetition; sensitization turns it up after an intense jolt."
  ],
  [
    2,
    6,
    "Concept formation",
    "Scenario",
    2,
    "In a reaction-time study, participants verify \"A canary is a bird\" significantly faster than \"An ostrich is a bird,\" even though every participant knows with certainty that both are birds. Furthermore, upon hearing that a newly discovered island creature is a \"bird,\" participants immediately infer that it lays eggs and has hollow bones without seeing it. Which two properties of concepts do these results demonstrate?",
    [
      "A typicality gradient within a fuzzy natural category, paired with the predictive power of conceptual categorization",
      "Strict well-defined boundary rules, paired with functional fixedness blocking atypical category membership",
      "Pure exemplar matching from episodic memory, paired with deductive validity requiring zero prior experience",
      "Prototype erasure during adult learning, paired with perceptual constancy stabilizing biological classifications"
    ],
    "Natural categories like \"bird\" are fuzzy and exhibit a typicality gradient in which members closer to the prototype (canary) are verified faster than atypical members (ostrich). Once an object is categorized, concepts offer predictive power by allowing us to infer unperceived properties.",
    "Typicality gradient = faster verification of prototypes; predictive power = inferring unseen traits from a category."
  ],
  [
    2,
    6,
    "Reasoning and judgement",
    "Scenario",
    2,
    "A hospital ethics board evaluates two mathematically identical proposals for an outbreak affecting 600 patients. When Proposal X is described as \"guaranteed to save 200 lives\" versus a risky gamble, 74% choose the certain option; when the exact same outcome is worded as \"400 people will certainly die,\" 70% reject the certain option and prefer the risky gamble. Which cognitive phenomenon explains this reversal?",
    [
      "The framing effect, where gain frames foster risk aversion and loss frames foster risk seeking",
      "The availability heuristic, where vivid memories of recent hospital deaths inflate perceived outbreak mortality rates",
      "The conjunction fallacy, where combining two outcome statistics appears more probable than either single statistic alone",
      "Invalid deductive reasoning, where board members failed to check whether the conclusion followed logically from true premises"
    ],
    "Tversky and Kahneman's (1981) framing effect shows that logically equivalent choices trigger systematic preference reversals depending on wording: gain frames (\"lives saved\") induce risk aversion, whereas loss frames (\"people die\") induce risk seeking to avoid a certain loss.",
    "Same math, flipped wording: gain frames trigger risk aversion; loss frames trigger risk seeking."
  ],
  [
    2,
    6,
    "Problem solving",
    "Scenario",
    2,
    "A lab technician needs a flat, rigid spacer to level a wobbling microscope, yet spends twenty minutes hunting drawers for a metal shim while ignoring a stack of stiff expired plastic ID cards sitting right beside the microscope. Meanwhile, a colleague solves the task systematically by testing each nearby flat item against an explicit thickness checklist. What contrast do the two technicians illustrate?",
    [
      "Functional fixedness hindering the first technician, versus an algorithmic search used by the second",
      "Overreliance on a rigid algorithm by the first technician, versus the availability heuristic guiding the second",
      "Inductive falsification by the first technician, versus prototype-based categorization guiding the second",
      "Perceptual constancy limiting the first technician, versus unconscious incubation solving the task for the second"
    ],
    "Failing to see expired ID cards as anything beyond their habitual identification function exemplifies functional fixedness (a specific kind of mental set), whereas methodically checking every candidate against explicit rules illustrates an algorithm that guarantees finding a valid solution if one exists.",
    "Functional fixedness locks objects to their usual use; algorithms test options step by step to guarantee a solution."
  ],
  [
    3,
    0,
    "Cell division and inheritance",
    "Application",
    2,
    "Two phenotypically unaffected parents have a daughter diagnosed with a rare autosomal recessive metabolic disorder. Their healthy older son marries a woman who is a known heterozygous carrier for the same disorder. Assuming complete penetrance, what is the probability that this couple's first child will inherit the disorder?",
    [
      "1/6 (~16.7%)",
      "1/4 (25.0%)",
      "1/8 (12.5%)",
      "1/12 (~8.3%)"
    ],
    "Because the unaffected parents had an affected child (aa), both must be heterozygous carriers (Aa); given that their older son is healthy (excluding aa), his conditional probability of being a carrier (Aa) is 2/3 rather than 1/2. Multiplying his 2/3 carrier probability by the 1/4 Mendelian risk of an Aa × Aa cross producing an aa offspring yields 2/12, or 1/6.",
    "For a healthy sibling of an autosomal recessive patient, drop the 'aa' box from the Punnett square—leaving 2/3 chance of being a carrier, then multiply by 1/4."
  ],
  [
    3,
    0,
    "Gene expression",
    "Scenario",
    2,
    "Researchers investigating a neurodevelopmental disorder find that a critical synaptic gene has an intact promoter, normal chromatin accessibility, and an unaltered protein-coding exon sequence, yet patient neurons contain virtually no functional protein. Deep sequencing reveals a single-base substitution inside an intron that destroys a canonical 5' splice donor site. Which molecular consequence best accounts for the loss of functional protein?",
    [
      "Aberrant pre-mRNA splicing causes intron retention or exon skipping, introducing a premature stop codon that triggers mRNA degradation or protein truncation.",
      "RNA polymerase II cannot assemble at the intact promoter region, completely halting initial transcription of the primary pre-mRNA transcript.",
      "Histone deacetylases rapidly condense the entire gene locus into silent heterochromatin, preventing transcription factors from accessing the DNA template.",
      "Ribosomes fail to bind the 5' cap of the mature transcript in the cytoplasm, arresting translation before the start codon."
    ],
    "Splice donor mutations prevent the spliceosome from excising the intron accurately, resulting in intron retention or exon skipping that typically shifts the reading frame and introduces a premature termination codon. These aberrant transcripts are either degraded by nonsense-mediated decay or translated into unstable, truncated proteins.",
    "Introns aren't harmless if you break their borders—a broken splice site leaves junk in the mRNA and trips an early stop sign."
  ],
  [
    3,
    1,
    "Muscle contraction",
    "Scenario",
    2,
    "During surgery, a patient with an inherited mutation in the skeletal muscle ryanodine receptor (RyR1) develops malignant hyperthermia after exposure to a volatile anaesthetic, triggering uncontrolled Ca²⁺ release from the sarcoplasmic reticulum. The patient rapidly exhibits extreme generalised muscle rigidity, severe ATP depletion, and dangerously high body temperature. Which cellular sequence best explains this sustained hypermetabolic contraction?",
    [
      "Persistent Ca²⁺ binding to troponin keeps actin sites exposed, driving relentless cross-bridge cycling and ATP hydrolysis until ATP exhaustion blocks detachment.",
      "Excess cytosolic Ca²⁺ immediately blocks ATP from reaching myosin heads, locking sarcomeres at resting length without further metabolic heat generation.",
      "Elevated cytosolic Ca²⁺ directly phosphorylates tropomyosin into a rigid filament, shortening sarcomeres mechanically without myosin–actin cross-bridge formation.",
      "High intracellular Ca²⁺ hyperpolarises the sarcolemma and T-tubules, trapping acetylcholine inside the neuromuscular cleft and freezing skeletal fibres."
    ],
    "Unchecked Ca²⁺ release keeps troponin–tropomyosin complexes shifted away from myosin-binding sites on actin, causing nonstop cross-bridge cycling and futile sarcoplasmic Ca²⁺ pumping that hydrolyse vast amounts of ATP and generate intense heat. Once intracellular ATP is depleted, myosin heads can no longer detach from actin, compounding rigidity.",
    "Stuck-open Ca²⁺ gates keep actin uncovered so myosin burns through ATP nonstop—heat from cycling, then lock-up when ATP runs dry."
  ],
  [
    3,
    1,
    "Neuromuscular transmission",
    "Scenario",
    2,
    "A 58-year-old patient presents with proximal leg weakness and diminished tendon reflexes. Unlike classic Myasthenia Gravis, muscle strength transiently improves after several seconds of sustained contraction, and high-frequency repetitive nerve stimulation increases compound muscle action potential amplitude. Serum testing identifies autoantibodies against presynaptic voltage-gated Ca²⁺ channels at the motor axon terminal. Why does rapid repetitive stimulation temporarily improve strength?",
    [
      "Residual Ca²⁺ accumulates inside the presynaptic motor terminal during rapid firing, restoring acetylcholine vesicle exocytosis and pushing end-plate potentials above threshold.",
      "Repetitive nerve firing rapidly inserts spare postsynaptic nicotinic receptors into the motor end-plate membrane, offsetting antibody-mediated receptor destruction.",
      "High-frequency impulses transiently inhibit acetylcholinesterase within the synaptic cleft, allowing each acetylcholine molecule to activate end-plate receptors repeatedly.",
      "Sustained motor nerve activity induces direct gap-junction coupling between axon terminals and muscle fibres, bypassing chemical neurotransmitter release altogether."
    ],
    "When presynaptic voltage-gated Ca²⁺ channels are reduced by autoantibodies (Lambert–Eaton myasthenic syndrome), single action potentials admit too little Ca²⁺ to release normal acetylcholine quanta. Rapid repetitive firing causes Ca²⁺ to enter faster than it is cleared, elevating residual presynaptic Ca²⁺ enough to boost vesicle fusion and restore suprathreshold end-plate potentials.",
    "Presynaptic Ca²⁺ shortage warms up with rapid firing—residual Ca²⁺ builds up and finally pushes ACh vesicles out."
  ],
  [
    3,
    1,
    "Motor control",
    "Scenario",
    2,
    "Six weeks after a focal lesion confined to the right ventral (anterior) horn of the lumbar spinal cord, a patient exhibits severe wasting of the right quadriceps, spontaneous visible muscle twitches (fasciculations), markedly reduced muscle tone, and an absent right knee-jerk reflex, with a normal plantar response. Which motor-control disruption accounts for this clinical pattern?",
    [
      "Destruction of alpha lower motor neurons severs the final common pathway and reflex efferent limb, producing flaccidity, areflexia, fasciculations, and denervation atrophy.",
      "Interruption of descending corticospinal upper motor neurons removes tonic inhibition from spinal circuits, generating velocity-dependent spasticity and brisk reflexes.",
      "Loss of nigrostriatal dopaminergic input to the basal ganglia increases tonic co-contraction across opposing limb muscles, producing uniform lead-pipe rigidity.",
      "Selective degeneration of Ia muscle spindle afferents eliminates voluntary corticospinal recruitment of quadriceps motor units while preserving brisk stretch reflexes."
    ],
    "Alpha lower motor neurons in the spinal ventral horn constitute the final common pathway for both voluntary commands and spinal stretch reflexes. Destroying these neurons eliminates muscle tone and the efferent reflex arc (flaccidity and areflexia) while denervating skeletal fibres, leading to rapid muscle wasting and spontaneous fasciculations.",
    "Lower motor neuron lesions make everything go LOW—low tone (flaccid), low/absent reflexes, and shrunken wasting muscle with twitches."
  ],
  [
    3,
    2,
    "Gas exchange",
    "Scenario",
    2,
    "A student rescued from a poorly ventilated room with a faulty gas heater arrives confused and breathless. Arterial blood gas analysis reveals a normal partial pressure of dissolved oxygen (PaO₂ = 98 mmHg), yet venous sampling confirms severe cellular hypoxia. How does carbon monoxide (CO) produce severe tissue hypoxia despite a normal PaO₂?",
    [
      "CO binds haemoglobin with vastly higher affinity than O₂ and shifts the dissociation curve leftward, slashing O₂ content and impairing tissue unloading.",
      "CO inhibits erythrocyte carbonic anhydrase to halt bicarbonate formation, shifting the dissociation curve sharply rightward so capillaries cannot unload dissolved O₂.",
      "CO blocks dissolved plasma O₂ from diffusing across systemic capillary walls while leaving haemoglobin's four haem binding sites fully functional.",
      "CO alters haem iron so oxygen detaches prematurely inside pulmonary veins before arterial blood reaches metabolically active systemic tissues."
    ],
    "PaO₂ measures only oxygen dissolved in plasma, which stays normal because alveolar–capillary O₂ diffusion is intact. Carbon monoxide binds haemoglobin roughly 200 times more tightly than O₂—reducing total O₂-carrying capacity—and allosterically shifts the remaining O₂–haemoglobin dissociation curve leftward, preventing haemoglobin from unloading oxygen to hypoxic tissues.",
    "Carbon monoxide delivers a double blow: it hogs haemoglobin's seats AND shifts the curve LEFT so remaining O₂ won't let go."
  ],
  [
    3,
    3,
    "Digestion",
    "Scenario",
    2,
    "A patient with severe chronic pancreatitis loses most exocrine pancreatic function and develops pale, greasy, floating stools (steatorrhoea) along with fat-soluble vitamin deficiencies after meals, even though hepatic bile synthesis and gallbladder contraction remain completely normal. Why does dietary fat digestion still fail despite intact bile delivery to the duodenum?",
    [
      "Bile salts emulsify lipids into small droplets but contain no digestive enzymes; without pancreatic lipase and bicarbonate, triglycerides cannot be hydrolysed.",
      "Without pancreatic amylase and pepsinogen entering the duodenum, bile salts are chemically inactivated before they can reach dietary lipid droplets.",
      "Exocrine pancreatic failure blocks intestinal lacteals from absorbing short-chain fatty acids after bile salts have already hydrolysed dietary triglycerides.",
      "Loss of pancreatic hydrochloric acid keeps duodenal pH overly alkaline, preventing gastric lipase from packaging emulsified fat into chylomicrons."
    ],
    "Bile salts mechanically emulsify large lipid globules into tiny droplets to expand surface area, but enzymatic hydrolysis of triglycerides into absorbable monoglycerides and free fatty acids requires pancreatic lipase operating in a duodenum neutralised by pancreatic bicarbonate. Without pancreatic exocrine secretions, emulsified fats pass through unabsorbed.",
    "Bile is the dish soap (emulsifies droplets), while pancreatic lipase is the scissors that actually cuts triglycerides for absorption."
  ],
  [
    3,
    3,
    "Enteric nervous system",
    "Scenario",
    2,
    "A newborn fails to pass meconium within 48 hours and develops severe abdominal distension. Biopsy of the narrowed distal colon reveals a complete absence of ganglion cells in both the myenteric and submucosal plexuses (Hirschsprung disease), while the normal bowel immediately proximal to it is massively dilated. Why does lacking enteric ganglia keep the distal segment persistently constricted rather than simply limp?",
    [
      "Loss of inhibitory enteric motor neurons releasing nitric oxide and VIP abolishes descending smooth-muscle relaxation ahead of the bolus, creating functional obstruction.",
      "Absence of enteric ganglia cuts off vagal innervation to the rectum, driving skeletal sphincter muscles throughout the large intestine into sustained tetanus.",
      "Without submucosal sensory neurons to stimulate gastric acid secretion, undigested chyme solidifies in the distal colon and stretches the proximal wall.",
      "Aganglionic smooth muscle loses all baseline myogenic tone, causing the distal colon to collapse passively while the proximal colon contracts reflexively."
    ],
    "Normal peristalsis depends on intrinsic enteric reflex circuits in which inhibitory myenteric motor neurons release nitric oxide (NO) and vasoactive intestinal peptide (VIP) to relax smooth muscle ahead of advancing contents. Without enteric ganglion cells, that active descending relaxation fails, leaving the aganglionic segment tonically contracted and functionally obstructed.",
    "No enteric ganglia means no NO/VIP 'relax ahead' signal—so the bowel stays squeezed shut and backs up behind it."
  ],
  [
    3,
    3,
    "Gut–brain signalling",
    "Scenario",
    2,
    "In a controlled study, mice fed a specific probiotic strain (Lactobacillus rhamnosus) exhibit blunted stress-induced corticosterone responses and altered central GABA receptor expression compared with controls. However, when researchers perform a subdiaphragmatic vagotomy before probiotic administration, both the brain GABA receptor changes and the stress-buffering behavioural effects disappear completely. What does this experiment demonstrate about gut–brain signalling in this model?",
    [
      "Afferent neural transmission along the vagus nerve is necessary for this microbial intervention to alter brain neurochemistry and stress-related behaviour.",
      "Live probiotic bacteria must translocate across the intestinal epithelium into the bloodstream to bind central GABA receptors directly inside the cortex.",
      "Efferent sympathetic nerves exiting the thoracic spinal cord are the sole pathway linking gut microbiota to hypothalamic–pituitary–adrenal stress reactivity.",
      "Circulating microbial metabolites and systemic immune cytokines alone are sufficient to produce central neurochemical changes independently of gut–brain nerve fibres."
    ],
    "Because severing the vagus nerve below the diaphragm abolishes both central GABA receptor remodelling and behavioural stress attenuation even though the probiotic remains in the gut, the experiment establishes the vagal afferent pathway as a necessary conduit for this specific microbiome-to-brain effect.",
    "Cut the vagus cable and the probiotic's brain effect vanishes—proof that the neural highway carries that gut-to-brain signal."
  ],
  [
    3,
    4,
    "Thyroid regulation",
    "Application",
    2,
    "A 42-year-old patient with a history of a large pituitary adenoma presents with persistent fatigue, cold intolerance, weight gain, and cognitive slowing. Laboratory results show markedly reduced free T4 alongside a low-normal TSH (0.4 mIU/L), and an intravenous TRH stimulation test fails to produce the expected rise in TSH. Which diagnosis and HPT-axis mechanism best explain these results?",
    [
      "Secondary (pituitary) hypothyroidism: damaged anterior pituitary thyrotrophs cannot secrete adequate TSH even though low free T4 has removed negative feedback.",
      "Primary hypothyroidism: autoimmune destruction of thyroid follicular cells suppresses anterior pituitary TSH output through excessive negative feedback.",
      "Subclinical hypothyroidism: mild thyroid gland failure maintains normal free T4 levels by driving minimal compensatory anterior pituitary TSH secretion.",
      "Primary hyperthyroidism: thyroid-stimulating autoantibodies suppress pituitary TSH while overdriving thyroid hormone release and slowing basal metabolism."
    ],
    "In primary thyroid gland failure, low free T4 removes negative feedback and drives TSH sharply upward; here, low free T4 paired with an inappropriately low-normal TSH that does not respond to exogenous TRH localises the defect to damaged anterior pituitary thyrotrophs (secondary hypothyroidism).",
    "Low T4 should scream 'make more TSH!'—if TSH stays flat even after TRH, the broken link is the anterior pituitary."
  ],
  [
    3,
    4,
    "Reproductive endocrinology",
    "Application",
    2,
    "Combined oral contraceptive pills supply a steady daily dose of synthetic oestrogen and progestin. Even though oestrogen normally helps trigger ovulation during an unmedicated menstrual cycle, taking steady oestrogen plus progestin reliably prevents ovulation. Which hypothalamic–pituitary–gonadal mechanism explains this effect?",
    [
      "Continuous exogenous oestrogen and progestin maintain steady negative feedback on the hypothalamus and anterior pituitary, suppressing gonadotropins and abolishing the mid-cycle LH surge.",
      "Daily synthetic oestrogen locks the anterior pituitary into constant positive feedback, depleting mature follicles through repeated premature LH surges every few days.",
      "Exogenous progestin directly destroys the corpus luteum immediately after menstruation, preventing ovarian follicles from expressing receptors for pituitary gonadotropins.",
      "Synthetic sex steroids block pituitary oxytocin and prolactin release, stopping dominant follicles from rupturing despite normal high-amplitude mid-cycle LH surges."
    ],
    "Ovulation requires rising unopposed oestrogen from a maturing follicle to flip pituitary feedback from negative to positive and trigger an LH surge. Steady combined oestrogen and progestin keeps the HPG axis locked in continuous negative feedback, suppressing GnRH, FSH, and LH so follicular maturation and the mid-cycle LH surge do not occur.",
    "Only a solo oestrogen spike flips the switch to positive feedback—steady oestrogen + progestin keeps the LH surge locked OFF."
  ],
  [
    3,
    4,
    "Glucose regulation",
    "Scenario",
    2,
    "A young adult with Type 1 diabetes misses multiple insulin injections during a viral illness and arrives at the emergency department with blood glucose of 26 mmol/L (468 mg/dL), high blood ketones, and metabolic acidosis. Why does severe insulin deficiency drive massive ketone body production even though blood glucose is dangerously elevated?",
    [
      "Without insulin to promote cellular glucose uptake and restrain lipolysis, unopposed glucagon mobilises fatty acids whose hepatic oxidation generates acidic ketone bodies.",
      "Excess circulating glucose directly enters hepatic beta-cells and is fermented anaerobically into acidic ketone bodies once liver glycogen stores reach capacity.",
      "Severe hyperglycaemia suppresses pancreatic glucagon completely, forcing skeletal muscles to convert structural proteins directly into circulating ketoacids for fuel.",
      "Insulin deficiency blocks passive glucose entry into cortical neurons and erythrocytes, prompting brain tissue to export ketone bodies into systemic venous blood."
    ],
    "Without insulin, muscle and adipose tissues cannot take up abundant blood glucose via GLUT4, while unopposed glucagon and stress hormones accelerate adipose lipolysis. The resulting surge of free fatty acids delivered to the liver undergoes rapid beta-oxidation into excess acetyl-CoA, which is shunted into acidic ketone bodies (diabetic ketoacidosis).",
    "In Type 1 diabetes without insulin, cells 'starve in a sea of sugar'—unopposed glucagon burns fat fast and floods blood with acidic ketones."
  ],
  [
    3,
    5,
    "Action potentials",
    "Application",
    2,
    "A patient with acute renal failure develops severe hyperkalaemia (markedly elevated extracellular K⁺). Although mild hyperkalaemia initially increases neuronal and muscular excitability, severe sustained hyperkalaemia paradoxically causes flaccid muscle weakness and electrical inexcitability (depolarisation block). Which biophysical mechanism explains why sustained severe resting depolarisation abolishes action potential firing?",
    [
      "Sustained resting depolarisation traps voltage-gated Na⁺ channels in their inactivated state, preventing them from resetting to generate new action potentials.",
      "Elevated extracellular K⁺ drives rapid K⁺ efflux through resting leak channels, hyperpolarising the membrane far below the threshold for firing.",
      "High extracellular K⁺ blocks Na⁺/K⁺ ATPase binding pockets, driving intracellular Na⁺ to zero and eliminating the inward Na⁺ electrochemical gradient.",
      "Increased extracellular K⁺ prevents voltage-gated K⁺ channels from opening during repolarisation, forcing action potentials to propagate backward toward dendrites."
    ],
    "Raising extracellular K⁺ weakens the outward K⁺ concentration gradient (shifting the K⁺ equilibrium potential less negative) and depolarises the resting membrane potential. When the membrane stays depolarised, voltage-gated Na⁺ channel inactivation gates remain closed and cannot reset to their activatable state, preventing new action potentials from initiating.",
    "High outside K⁺ depolarises the membrane too long—Na⁺ inactivation gates stay jammed shut until the cell repolarises."
  ],
  [
    3,
    5,
    "Synaptic transmission",
    "Scenario",
    2,
    "During an intracellular recording, a cortical neuron rests at −70 mV, which equals its Cl⁻ equilibrium potential. Activating excitatory Synapse A alone produces a 10 mV depolarisation, whereas activating inhibitory Synapse B alone produces no measurable change in membrane voltage. When Synapses A and B fire simultaneously, however, the depolarisation shrinks to 2 mV. Why does Synapse B suppress excitation despite causing no hyperpolarisation on its own?",
    [
      "Opening Cl⁻ channels increases membrane conductance, allowing Cl⁻ influx to short-circuit incoming excitatory Na⁺ current and clamp voltage near −70 mV.",
      "Synapse B triggers immediate retrograde signalling that permanently blocks presynaptic Ca²⁺ channels at Synapse A before vesicles can fuse.",
      "Activating Synapse B accelerates the Na⁺/K⁺ ATPase pump, exporting incoming Na⁺ ions instantaneously before an excitatory potential can develop.",
      "Synapse B closes resting K⁺ leak channels, raising membrane resistance so incoming depolarising current cannot propagate across the soma."
    ],
    "At a resting potential equal to the Cl⁻ equilibrium potential, opening GABAergic Cl⁻ channels causes no net current on its own, so voltage stays at −70 mV. Yet the surge in Cl⁻ conductance drops membrane resistance, creating a low-resistance leak (shunting inhibition) that immediately draws Cl⁻ inward as Na⁺ tries to depolarise the cell, clamping voltage near −70 mV.",
    "Shunting inhibition is a leaky bucket at rest—no voltage drop alone, but open Cl⁻ holes drain away incoming excitatory Na⁺ current."
  ],
  [
    3,
    5,
    "Neurotransmitters and excitability",
    "Scenario",
    2,
    "During an acute ischaemic stroke, energy-depleted neurons and astrocytes lose the ATP needed to maintain ion gradients and clear synaptic neurotransmitters. Extracellular glutamate surges dramatically, overstimulating postsynaptic NMDA receptors and triggering delayed neuronal death (excitotoxicity) even after blood flow partially returns. Which ionic event most directly links excessive NMDA receptor activation to neuronal death?",
    [
      "Sustained depolarisation removes the Mg²⁺ block from NMDA channels, permitting toxic intracellular Ca²⁺ overload that activates destructive enzymes and cell-death pathways.",
      "Excess glutamate hyperpolarises postsynaptic membranes via massive Cl⁻ influx, permanently arresting mitochondrial ATP synthesis and causing osmotic cell shrinkage.",
      "High extracellular glutamate holds voltage-gated K⁺ channels open indefinitely, depleting intracellular K⁺ so ribosomes can no longer synthesise structural proteins.",
      "Surging glutamate selectively destroys astrocytic GABA receptors, eliminating all inhibitory synaptic transmission and rupturing myelin sheaths along nearby white-matter tracts."
    ],
    "NMDA glutamate receptors are coincidence detectors normally plugged by extracellular Mg²⁺ at resting potentials. Ischaemic depolarisation expels Mg²⁺ while excess glutamate holds NMDA channels open, flooding postsynaptic neurons with Ca²⁺ that activates calpains, phospholipases, reactive oxygen species production, and apoptotic cascades.",
    "Glutamate excitotoxicity = NMDA loses its Mg²⁺ cork, flooding the cell with Ca²⁺ until destructive enzymes digest it from within."
  ],
  [
    3,
    6,
    "Glial cells",
    "Scenario",
    2,
    "In a genetic mouse model of focal epilepsy, deleting astrocytic inward-rectifying K⁺ channels (Kir4.1) and glutamate transporters (EAAT2) leaves neuronal voltage-gated channels structurally normal, yet the animals develop spontaneous, recurrent cortical seizures. Which physiological failure best explains why impairing astrocytes renders structurally normal neurons hyperexcitable?",
    [
      "Impaired astrocytic buffering lets extracellular K⁺ and synaptic glutamate accumulate during firing, depolarising resting membrane potentials and prolonging excitatory transmission.",
      "Loss of astrocytic channels halts CNS myelin synthesis, exposing bare internodal axons that spontaneously fuse into gap-junction seizure networks.",
      "Without functional astrocytic transporters, ependymal cells cease circulating cerebrospinal fluid, creating mechanical compression that excites cortical motor neurons.",
      "Defective astrocytes fail to release inhibitory GABA directly onto neuronal axon hillocks, eliminating all fast synaptic inhibition across the cortex."
    ],
    "Astrocytes maintain extracellular homeostasis by siphoning away K⁺ released during action potentials (spatial buffering via Kir4.1) and rapidly clearing synaptic glutamate (via EAAT2). When these astrocytic mechanisms fail, accumulating extracellular K⁺ shifts neuronal resting potentials toward threshold while lingering glutamate drives runaway synchronous excitation.",
    "Astrocytes are the CNS cleanup crew—without them mopping up spare K⁺ and glutamate, neurons overheat into seizures."
  ],
  [
    3,
    6,
    "Glymphatic clearance",
    "Scenario",
    2,
    "Researchers inject a fluorescent amyloid-beta tracer into the cortex of wild-type mice and mice lacking polarised aquaporin-4 (AQP4) water channels on astrocytic perivascular end-feet. During slow-wave sleep, wild-type mice clear the tracer rapidly, whereas the AQP4-mutant mice retain high cortical tracer levels despite showing normal slow-wave EEG power and sleep duration. What does this finding demonstrate about glymphatic clearance?",
    [
      "Sleep-driven interstitial expansion alone is insufficient; polarised astrocytic AQP4 channels are essential to support convective CSF–interstitial fluid exchange.",
      "Astrocytic AQP4 channels function as intracellular digestive enzymes that chemically break down amyloid-beta aggregates before they enter perivascular spaces.",
      "Amyloid-beta clearance depends primarily on microglial phagocytosis inside cerebral arteries rather than bulk fluid flow across brain tissue.",
      "Slow-wave sleep clears metabolic waste solely by increasing cerebral blood flow, operating independently of astrocytic end-foot water transport."
    ],
    "Although slow-wave sleep widens the extracellular space to lower hydraulic resistance, convective flushing of solutes from periarterial CSF across brain parenchyma to perivenous drainage channels depends on polarised AQP4 water channels on astrocytic end-feet. Without perivascular AQP4, sleep architecture alone cannot drive efficient glymphatic clearance.",
    "Deep sleep opens the pipes, but astrocytic AQP4 channels are the water gates that let glymphatic flushing actually flow."
  ],
  [
    3,
    6,
    "Immunity and barriers",
    "Scenario",
    2,
    "Oral dopamine cannot effectively treat Parkinson's disease because it is too polar to cross the blood–brain barrier (BBB). Clinicians instead prescribe its precursor L-DOPA together with carbidopa, an enzyme inhibitor that blocks conversion of L-DOPA to dopamine but cannot cross the BBB itself. Why is co-administering carbidopa clinically effective?",
    [
      "Staying outside the BBB, carbidopa blocks peripheral conversion of L-DOPA into non-crossing dopamine while sparing dopamine synthesis inside the brain.",
      "Carbidopa transiently opens endothelial tight junctions across the BBB, allowing intact dopamine and circulating adaptive antibodies to enter the striatum together.",
      "Carbidopa crosses the BBB selectively to suppress microglial phagocytosis of dopamine, while leaving peripheral conversion of L-DOPA in the bloodstream unchanged.",
      "Carbidopa converts polar dopamine into a lipid-soluble ester inside cerebral capillaries so it can diffuse passively through astrocytic end-feet."
    ],
    "L-DOPA enters the brain via an amino-acid carrier across the BBB, whereas dopamine cannot cross. Because carbidopa is excluded by the BBB, it inhibits aromatic L-amino acid decarboxylase only in peripheral tissues—preventing wasteful peripheral dopamine formation (and side effects) while letting intact L-DOPA enter the CNS and convert to dopamine there.",
    "Carbidopa stays outside the BBB gate so L-DOPA isn't spent prematurely in the body—saving it to turn into dopamine inside the brain."
  ],
  [
    3,
    6,
    "Multiple sclerosis",
    "Scenario",
    2,
    "A 31-year-old woman with relapsing-remitting Multiple Sclerosis notices that taking a hot shower or exercising vigorously causes blurred vision in her previously affected right eye and transient right-leg weakness, both of which resolve completely within an hour of cooling down. Brain MRI shows no new active contrast-enhancing lesions. Which mechanism best explains this reversible symptom flare (Uhthoff's phenomenon)?",
    [
      "Higher temperature accelerates voltage-gated Na⁺ channel inactivation in partially demyelinated axons, shortening action potentials enough to cause reversible conduction block.",
      "Brief heat exposure triggers immediate blood–brain barrier breakdown and fresh autoimmune T-cell infiltration that rapidly destroys newly remyelinated optic axons.",
      "Elevated core temperature permanently denatures oligodendrocyte myelin proteins in the optic nerve, requiring several weeks of remyelination before vision clears.",
      "Warmth shifts cerebrospinal fluid oligoclonal bands into the retinal microcirculation, temporarily obstructing arterial blood flow to the primary visual cortex."
    ],
    "Demyelinated CNS axons already operate with a slim safety margin because current leaks across bare internodal membrane. Even a slight rise in body temperature speeds voltage-gated Na⁺ channel inactivation and shortens action potential duration, dropping longitudinal current below threshold and causing temporary conduction block that reverses upon cooling.",
    "Heat = pseudo-relapse (Uhthoff's): warmed-up Na⁺ channels shut too fast in bare MS axons, causing temporary conduction block without new damage."
  ],
  [
    3,
    7,
    "Cerebrospinal fluid",
    "Scenario",
    2,
    "Three weeks after recovering from bacterial meningitis, a 45-year-old man develops progressive headaches, optic disc swelling (papilloedema), and gait instability. Brain MRI shows uniform enlargement of the lateral, third, and fourth ventricles, while the cerebral aqueduct and fourth-ventricular outflow foramina remain wide open. Which CSF circulation defect most likely explains this imaging pattern?",
    [
      "Inflammatory scarring of the arachnoid granulations impairs CSF reabsorption into dural venous sinuses, causing communicating hydrocephalus across all ventricles.",
      "Complete obstruction of the cerebral aqueduct traps CSF within the lateral and third ventricles while preventing dilation of the fourth ventricle.",
      "Destruction of the choroid plexus inside the lateral ventricles halts CSF secretion, causing ventricular walls to expand passively under negative pressure.",
      "A torn dural bridging vein blocks CSF flow out of the subarachnoid space into the epidural space surrounding the cerebral cortex."
    ],
    "Uniform dilation of all four ventricles alongside a patent aqueduct and open outflow foramina rules out intraventricular obstruction (non-communicating hydrocephalus). Post-meningitic inflammatory debris and fibrosis frequently clog the arachnoid granulations, impeding venous reabsorption of CSF and raising pressure uniformly throughout the ventricular system (communicating hydrocephalus).",
    "All 4 ventricles big + open pipes = communicating hydrocephalus: the drain (arachnoid granulations) is clogged, not the aqueduct."
  ],
  [
    3,
    7,
    "Brain structures",
    "Scenario",
    2,
    "A right-handed patient who underwent complete surgical transection of the corpus callosum for intractable epilepsy fixates on a central dot while the word 'SPOON' is flashed briefly to the left visual field. When asked aloud what they saw, the patient says 'nothing', yet accurately selects a spoon from hidden objects using their left hand. Which neuroanatomical organisation explains this dissociation?",
    [
      "Left visual field input reaches the right visual cortex and guides the left hand, but callosal transection prevents transfer to left-hemisphere language areas.",
      "Left visual field input reaches the left visual cortex directly, but damage to the thalamus prevents conscious perception from reaching the cerebellum.",
      "Severing the corpus callosum abolishes primary visual processing in the right occipital lobe, forcing the brainstem to control the left hand reflexively.",
      "Motor commands for the left hand originate in the left frontal lobe, which cannot communicate with the right parietal lobe after callosal transection."
    ],
    "Visual stimuli in the left visual field project to the right occipital cortex, which can coordinate motor selection by the contralateral left hand via the right frontal lobe. Because speech production is lateralised to the left hemisphere and the corpus callosum is severed, the right hemisphere cannot relay the word to left-hemisphere language areas for verbal report.",
    "Left visual field -> Right brain -> Left hand knows it, but with the corpus callosum cut, the talking Left brain never hears about it."
  ],
  [
    3,
    7,
    "Autonomic nervous system",
    "Scenario",
    2,
    "A tumour at the apex of the right lung compresses ascending sympathetic nerve fibres heading toward the right superior cervical ganglion. On examination, the patient has a constricted right pupil (miosis), mild drooping of the right upper eyelid (ptosis), and absent sweating on the right half of the face (anhidrosis). Why does damaging sympathetic fibres produce both a constricted pupil and dry facial skin?",
    [
      "Loss of sympathetic input removes pupillary dilator and sweat-gland activation, leaving parasympathetic constriction of the pupil unopposed on the affected side.",
      "Compressing sympathetic nerves triggers compensatory hyperactivity of the contralateral adrenal medulla, constricting the right pupil through circulating adrenaline.",
      "Damage to parasympathetic vagal fibres travelling through the lung apex directly paralyses the pupil sphincter and blocks facial sebaceous secretions.",
      "Interruption of somatic motor fibres in the cervical chain weakens the orbicularis oculi while overstimulating parasympathetic sweat glands in the forehead."
    ],
    "Pupil size reflects a balance between sympathetic dilation and parasympathetic constriction, while sweat glands are driven specifically by sympathetic fibres. Disrupting unilateral cervical sympathetic outflow (Horner's syndrome) eliminates facial sweating and pupillary dilation, leaving parasympathetic pupillary constriction unopposed.",
    "Horner's syndrome cuts sympathetic tone on one side: no 'fight-or-flight' dilation or sweat, so parasympathetic constriction wins."
  ],
  [
    3,
    7,
    "Cranial nerves",
    "Scenario",
    2,
    "During a cranial nerve examination, lightly touching a patient's right cornea with a cotton wisp fails to produce a blink in the right eye, yet the left eye blinks briskly. Touching the left cornea produces a brisk blink in the left eye, but again no blink in the right eye. Which cranial nerve lesion explains this exact reflex pattern?",
    [
      "Right facial nerve (CN VII), because left-eye blinking to right corneal touch confirms intact right CN V sensation while right eyelid closure fails.",
      "Right trigeminal nerve (CN V), because sensory fibres from the right cornea fail to reach the brainstem to activate either eyelid's motor neurons.",
      "Right optic nerve (CN II), because loss of afferent visual input prevents the right eye from initiating a consensual protective blink reflex.",
      "Left facial nerve (CN VII), because descending brainstem interneurons cross the midline exclusively to drive closure of the contralateral eyelid."
    ],
    "The corneal blink reflex uses CN V (trigeminal) for corneal sensation and bilateral CN VII (facial) output to close both eyelids. Because touching the right cornea successfully triggers a consensual left-eye blink, right CN V sensation is intact; the inability of the right eye to blink to stimulation of either cornea pinpoints a right CN VII motor lesion.",
    "Corneal reflex = feel with V, blink with VII: if the OTHER eye blinks when you touch the right cornea, right V works and right VII is out."
  ],
  [
    3,
    7,
    "Sensory receptors",
    "Application",
    2,
    "During microneurography of the human median nerve, a researcher presses a stationary probe onto a volunteer's fingertip for 15 seconds. Fibre X fires a brief volley of action potentials only at probe contact and removal, whereas Fibre Y fires steadily throughout the entire indentation. If Fibre Y's receptor class were selectively lost while Fibre X remained intact, which tactile function would be most impaired?",
    [
      "Judging sustained pressure magnitude and fine spatial contours of a stationary object held continuously against the fingertip.",
      "Detecting high-frequency vibration transmitted through a handheld tool when the tool suddenly switches on or off.",
      "Sensing the exact moment a lightweight object first touches the skin or abruptly lifts away from the fingertip.",
      "Monitoring internal visceral stretch and arterial blood pressure changes relayed through autonomic interoceptors in blood vessel walls."
    ],
    "Fibre Y displays slowly adapting (tonic) firing characteristic of Merkel discs and Ruffini endings, which continuously encode sustained indentation pressure and fine static spatial contours. By contrast, Fibre X is a rapidly adapting (phasic) receptor (such as Meissner or Pacinian corpuscles) specialised for transient contact, removal, and vibration.",
    "Tonic (slowly adapting) = 'Tells you it's still There' (sustained pressure/shape); Phasic (rapidly adapting) = 'Flashes on/off' (contact and vibration)."
  ],
  [
    4,
    0,
    "Evolutionary explanations",
    "Application",
    2,
    "After thirty generations on soot-darkened trees, an urban moth population shifts from predominantly pale to dark-winged. A blogger writes that the moths 'sensed the pollution and darkened their wings in order to survive.' How does a Darwinian explanation correct this claim?",
    [
      "Pre-existing heritable variation included darker moths whose slight survival edge yielded more offspring without foresight.",
      "Soot chemically altered adult wing pigment and transmitted that acquired darkening straight into reproductive cells.",
      "Environmental pollution triggered a saltational mutation that simultaneously turned an entire cohort dark-winged.",
      "Predators trained surviving moths to rest on dark bark, letting learned habitat choice replace heritable variation."
    ],
    "Darwinian natural selection is strictly non-teleological: it operates mechanically on undirected, heritable variation whenever even a slight advantage ('a grain in the balance') produces differential reproductive success. Organisms do not purposefully alter their traits to meet future environmental needs.",
    "Natural selection has no foresight—slight heritable advantages win mechanically across generations."
  ],
  [
    4,
    1,
    "Pre-Darwinian theories",
    "Application",
    2,
    "In an 1840s museum debate over two neighboring island finches with differently shaped beaks, Naturalist A dismisses the variation as imperfect deviations from one immutable ideal archetype, while Naturalist B argues each lineage thickened its beak through lifelong nut-cracking and passed that gain to offspring. Which pre-Darwinian frameworks do they represent?",
    [
      "Typological essentialism (eidos) and Lamarckian use-inheritance, neither of which explains adaptation via selection on undirected heritable variation.",
      "Saltationism and Neo-Darwinism, both of which contend that island species originate abruptly through large-scale mutations without gradual intermediates.",
      "Darwinian pluralism and natural theology, both of which combine sexual selection with direct environmental instruction to preserve fixed lineages.",
      "Gradualism and vitalism, both of which treat individual anatomical variation within a species as evolutionary noise unrelated to local ecology."
    ],
    "Treating variation as mere distortion around a fixed ideal form reflects classical essentialism (the Greek concept of eidos), whereas attributing heritable beak thickening to lifelong effort reflects Lamarck's inheritance of acquired characteristics. Darwin overturned both by treating heritable variation as the raw material of natural selection.",
    "Fixed archetype = essentialism (eidos); inherited lifelong effort = Lamarckism."
  ],
  [
    4,
    1,
    "Darwinian evolution",
    "Scenario",
    2,
    "Biologists place a genetically diverse yeast population and a genetically uniform clonal population into identical high-salt broths for 500 generations. The diverse population rapidly evolves salt tolerance, whereas the clonal line improves only after rare spontaneous DNA copying errors appear. How does this distinguish Neo-Darwinian evolution from Lamarckism?",
    [
      "Adaptation depended on differential survival of undirected genetic variants rather than induced traits passed to offspring.",
      "High salt instructed diverse yeast to build resistance alleles, while the clone lacked energy for directed mutation.",
      "Both lines adapted by saltational leaps, proving gradual allele shifts cannot generate physiological stress tolerance.",
      "The clonal line lagged because Neo-Darwinian selection requires sexual recombination rather than asexual mutation."
    ],
    "In the Neo-Darwinian modern synthesis, natural selection acts exclusively on heritable genetic variation arising independently of need, which is why the diverse line responded immediately while the clonal line had to wait for spontaneous mutations. If Lamarckian inheritance operated, both populations would have acquired and transmitted salt resistance immediately.",
    "Neo-Darwinism waits for undirected genetic variation; Lamarckism would adapt a clone on demand."
  ],
  [
    4,
    2,
    "Wallace on human origins",
    "Application",
    2,
    "An anthropologist observes that children from an isolated foraging group possess the latent neural capacity to master abstract calculus and polyphonic music if later schooled, even though neither skill enhances hunting or predator avoidance in their ancestral habitat. How would Alfred Russel Wallace interpret this observation?",
    [
      "Because natural selection can only build traits immediately useful for survival, latent capacities for higher mathematics and art require guidance by a higher intelligence.",
      "Because female aesthetic mate choice can exaggerate cognitive organs beyond survival utility, sexual selection alone explains why the human brain outstrips foraging needs.",
      "Because unused cerebral capacities accumulate passively through Lamarckian disuse, schooling merely awakens ancestral habits stored in neural tissue.",
      "Because abstract reasoning differs only in degree from ape problem-solving, everyday tool use gradually produced mathematical talent as a continuous extension."
    ],
    "Wallace's strict utilitarian view of natural selection held that selection could never fashion a brain far exceeding the immediate practical demands of 'savage' life, leading him to invoke a higher spiritual intelligence for human intellectual and moral faculties. Unlike Darwin, Wallace also rejected sexual selection as an explanation for such human traits.",
    "Wallace saw surplus human intellect as proof natural selection needed a 'higher intelligence' assist."
  ],
  [
    4,
    2,
    "Darwin on mental continuity",
    "Scenario",
    2,
    "Ethologists document wild chimpanzees crafting termite probes, consoling distressed allies after fights, and hiding food only when a dominant rival is looking—yet never inventing symbolic algebra or written constitutions. How does this comparative profile fit Charles Darwin's thesis in The Descent of Man (1871)?",
    [
      "It supports a difference of degree rather than kind, showing human intellect and morality build on homologous mammalian faculties.",
      "It refutes mental continuity by proving that symbolic representation constitutes an absolute qualitative boundary separating animal instinct from human mind.",
      "It demonstrates that primate toolmaking and consolation evolved independently via convergent selection unrelated to shared ancestry with early hominins.",
      "It confirms that natural selection governs skeletal anatomy alone while human moral sympathy arises outside evolutionary descent."
    ],
    "Darwin argued in The Descent of Man that however vast the gap between humans and other higher mammals appears, the difference in mental faculties is one of degree rather than kind. Rudimentary tool use, social sympathy, and perspective-sensitive behavior in apes illustrate the evolutionary precursors from which human cognition elaborated.",
    "Darwin's mental continuity: vast difference in degree, not an unbridgeable difference in kind."
  ],
  [
    4,
    3,
    "Natural theology",
    "Application",
    2,
    "A nineteenth-century naturalist studies a parasitic wasp whose larvae methodically eat a paralyzed caterpillar's non-vital tissues first so the host stays alive until pupation. Colleague A calls the wasp's anatomy proof of benevolent craftsmanship, while Colleague B proposes a Creator guided beneficial variations within natural law. How do Darwin's critique and Asa Gray's reconciliation map onto this case?",
    [
      "Cruel adaptations undercut Paley's benevolent design for Darwin, whereas Gray retains design only via divinely guided variation.",
      "The wasp's precision vindicates Paley's watchmaker argument since complexity cannot arise through unguided selection.",
      "Darwin endorsed Gray's view that providence guides mutations in parasites, rejecting only separate special creation.",
      "Both Paley and Darwin viewed natural selection as a neutral tool carrying out a compassionate architectural plan."
    ],
    "Darwin famously cited parasitic wasps (Ichneumonidae) to argue that Paley's old argument from benevolent design fails once natural selection explains intricate adaptation without requiring a merciful Designer to intend every cruel detail. Asa Gray attempted to reconcile evolution with theology by suggesting God might steer the stream of variation along beneficial lines—a compromise Darwin ultimately rejected.",
    "Parasitic wasps broke Paley's benevolent design for Darwin; Asa Gray tried to rescue design via guided variation."
  ],
  [
    4,
    3,
    "Agnosticism",
    "Application",
    2,
    "In a philosophy of biology seminar, a speaker contends that because the human brain evolved to solve Pleistocene survival problems rather than fathom cosmic origins, we lack epistemic warrant either to affirm a personal Creator or to assert dogmatic atheism. Which element of Charles Darwin's mature religious view does this reflect?",
    [
      "Darwin's agnosticism and cognitive boundedness, doubting whether an evolved mind can judge ultimate cosmic origins.",
      "Darwin's militant atheism, taking natural selection as deductive proof that no First Cause can exist.",
      "Darwin's Paleyan deism, holding that human reason can infer divine attributes from physical laws.",
      "Darwin's spiritualism, claiming higher faculties transcend evolution to grasp metaphysical truths directly."
    ],
    "In his late letters and Autobiography, Darwin described himself as an agnostic rather than an atheist, emphasizing 'cognitive boundedness': just as a dog's mind cannot grasp Newton's physics, an evolved human mind cannot safely trust its metaphysical convictions about the mystery of the beginning of all things.",
    "Darwin's agnosticism rests on cognitive boundedness—an evolved ape mind shouldn't be dogmatic about a First Cause."
  ],
  [
    4,
    4,
    "Origins of speech",
    "Scenario",
    2,
    "Bioacoustics studies show that primate vocal duets advertise mate quality while imitative calls warn of specific predators, and fossil evidence suggests early hominins co-evolved finer vocal motor control alongside expanded conceptual memory. How does this converge with Darwin's account of the origins of speech?",
    [
      "It matches Darwin's pluralistic model of sexually selected musical calls, sound imitation, and a speech–mind virtuous circle.",
      "It confirms Aristotle's sharp division between voice and speech, as melody cannot precede conceptual syntax.",
      "It validates Max Müller's claim that speech began suddenly as conceptual roots detached from calls or mimicry.",
      "It shows natural selection finished remodeling vocal anatomy before hominins formed any conceptual thought."
    ],
    "In The Descent of Man, Darwin proposed that human speech evolved gradually from sexually selected musical vocalizations and imitation of natural sounds, reinforced by use-inheritance and a 'virtuous circle' in which richer vocal articulation and higher mental powers mutually accelerated one another.",
    "Darwin's speech origin story: musical courtship + sound imitation + a brain–speech virtuous circle."
  ],
  [
    4,
    4,
    "Language and thought",
    "Application",
    2,
    "Developmental and comparative researchers show that pre-linguistic infants and bonobos can categorize novel objects by abstract quantity and infer hidden physical causes before acquiring any spoken vocabulary. Which nineteenth-century thesis about language and thought is most directly challenged by these findings?",
    [
      "Max Müller's thesis that concepts require linguistic roots, making speech an uncrossable Rubicon dividing humans from beasts.",
      "Charles Darwin's hypothesis that pre-linguistic animal cognition could gradually co-evolve alongside expressive vocalizations and imitation.",
      "John Locke's empiricist claim that sensory experience supplies foundational mental impressions prior to conventional verbal labels.",
      "Aristotle's distinction allowing nonhuman animals to express pleasure and pain through voice despite lacking civic speech."
    ],
    "Invoking Kant's 'fortress' against empiricism, Max Müller argued that thought and language are inseparable—that without the general conceptual 'roots' of articulate speech, animals can never form true concepts, leaving an unbridgeable 'Rubicon' between humans and beasts. Pre-linguistic conceptual reasoning in infants and apes directly undermines that claim.",
    "Pre-verbal concepts in infants and apes cross Max Müller's 'no thought without language' Rubicon."
  ],
  [
    4,
    5,
    "Consciousness and causation",
    "Scenario",
    2,
    "A theorist argues that subjective pain is like a locomotive's steam whistle: neural firing in spinal and cortical circuits completely determines withdrawal reflexes and avoidance learning, while the conscious feeling of agony never causes any physical brain event. Under William James's evolutionary critique of T.H. Huxley's epiphenomenalism, what dilemma does this view face?",
    [
      "If conscious feelings have no causal effect on behavior, natural selection cannot explain why they evolved or why pain tracks harm.",
      "If subjective pain lacks causal power, peripheral nociceptors cannot trigger spinal withdrawal reflexes unless a non-physical soul intervenes at each synapse.",
      "Treating consciousness as a steam whistle violates Thomas Nagel's definition by reducing first-person experience cleanly to third-person physics.",
      "Denying causal efficacy to conscious states forces the theorist to conclude that rudimentary awareness exists inside every inorganic molecule."
    ],
    "Huxley's epiphenomenalism cast consciousness as a causally inert by-product of neural machinery, like a steam whistle on a train. William James countered that if feelings never influenced behavior, natural selection could neither favor their evolution nor maintain the tight adaptive alignment between unpleasant feelings and biological harm.",
    "James vs. Huxley: a causally useless 'steam whistle' consciousness could never be shaped by natural selection."
  ],
  [
    4,
    5,
    "Evolution of consciousness",
    "Application",
    2,
    "A neurobiologist proposes that subjective experience was never directly selected to aid survival; instead, once natural selection built densely recurrent cortical networks to integrate complex sensorimotor control, felt awareness arose inevitably as an unselected structural side effect of that architecture. Which evolutionary concept describes this hypothesis?",
    [
      "A spandrel, treating consciousness as a non-adaptive by-product of neural structures selected for other functional roles.",
      "Panpsychism, avoiding an evolutionary jump by placing elementary proto-experience inside fundamental physical matter.",
      "Direct adaptationism, holding that every small increment in subjective awareness conferred an immediate reproductive edge.",
      "Saltational vitalism, claiming that subjective awareness entered hominins abruptly through forces independent of cortical wiring."
    ],
    "Stephen Jay Gould and Richard Lewontin borrowed the architectural term 'spandrel' for biological features that arise as inevitable, non-adaptive by-products of traits selected for other purposes. Viewing consciousness as an incidental consequence of complex recurrent neural wiring exemplifies the spandrel explanation rather than direct adaptation or panpsychism.",
    "Unselected side effect of an evolved architecture = evolutionary spandrel."
  ],
  [
    4,
    6,
    "Cultural evolution",
    "Scenario",
    2,
    "A hazardous online stunt goes viral among teenagers despite causing injuries and offering no biological survival benefit, while video platforms simultaneously A/B-test edits of the clip to maximize viewer retention. How would Dawkins, Blackmore, and Dennett analyze these two aspects of the phenomenon?",
    [
      "The stunt is a 'selfish meme' spreading despite host harm, while A/B-testing shows cultural evolution shifting toward intelligent design.",
      "The stunt refutes memetics because selection stops any imitated habit unless it increases biological reproduction.",
      "Both viral copying and testing confirm Wilson's strict genetic leash, showing genes dictate modern media trends.",
      "The trend reflects genetic drift rather than cultural replication, as imitation lacks variation or retention."
    ],
    "In Dawkins's and Blackmore's memetic framework, a 'selfish meme' succeeds solely by maximizing its own copying fidelity and reach—even at the expense of its human hosts' biological fitness. Dennett further emphasizes that cultural evolution itself evolves, shifting from blind Darwinian trial-and-error toward deliberate, foresightful engineering.",
    "Selfish memes copy for their own sake; Dennett adds that cultural evolution evolves toward deliberate design."
  ],
  [
    4,
    7,
    "Language faculty",
    "Scenario",
    2,
    "Linguists document deaf children in Nicaragua who, despite receiving no formal sign-language instruction and only inconsistent home gestures from hearing adults, spontaneously create a full sign language with hierarchical recursion and novel expressions never modeled for them. How does Noam Chomsky interpret such evidence?",
    [
      "It supports an innate language faculty (Universal Grammar) enabling 'infinite use of finite means' beyond external input.",
      "It refutes linguistic nativism by proving that hierarchical grammar can be acquired solely through general-purpose associative reinforcement from adults.",
      "It confirms that recursive human syntax evolved incrementally from primate alarm calls via gradual gains in communicative speed.",
      "It shows that structured syntax is a fragile cultural invention requiring centuries of cumulative refinement before children can master it."
    ],
    "Chomsky argues that the poverty of external linguistic input—vividly illustrated when children construct systematic recursive grammar from fragmentary gestures—points to an innate, species-specific Universal Grammar. This biological endowment underwrites what Humboldt called the 'infinite use of finite means' that Descartes noted separates human language from animal signaling.",
    "Children building rich grammar from sparse input = Chomsky's innate Universal Grammar in action."
  ],
  [
    4,
    7,
    "Language adaptation",
    "Application",
    2,
    "A cognitive scientist compares human language to the vertebrate camera eye, noting that dozens of distinct auditory, vocal-motor, memory, and syntactic mechanisms are intricately coordinated to transmit complex propositions reliably across noisy social groups. What evolutionary conclusion does Steven Pinker draw from this kind of complex functional design?",
    [
      "Intricate, multi-part coordination for communication signals gradual natural selection, making an accidental spandrel highly unlikely.",
      "Because grammatical subcomponents must operate simultaneously to work, language must have crystallized abruptly from physical laws of neural packing.",
      "Tight alignment between syntax and speech perception proves language evolved purely for private internal thought before being co-opted for social exchange.",
      "The eye analogy implies that specific spoken vocabularies are genetically hardwired and do not rely on social learning during childhood."
    ],
    "Against Chomsky's saltational or spandrel account, Pinker (with Paul Bloom) argues that complex adaptive design—many interdependent parts tightly engineered for a clear biological function like communicating propositional information—can only be produced by gradual Darwinian natural selection, not by a lucky macromutation or physical side effect.",
    "Pinker's eye analogy: complex, multi-part communicative design demands gradual natural selection, not a lucky spandrel."
  ],
  [
    4,
    8,
    "Parental investment",
    "Scenario",
    2,
    "In a bushcricket species, males transfer a large, protein-rich nuptial gift during mating. When food is abundant, males court vigorously and females are choosy; during severe droughts, producing one gift drains a male's reserves for weeks, so females begin fighting for access to males who now reject smaller females. How does Trivers's parental investment theory explain this reversal?",
    [
      "Drought raises male parental investment above female investment, making males the limiting resource and flipping mate choosiness.",
      "Food scarcity sparks Fisherian runaway selection, giving females arbitrary preferences unrelated to nutrition.",
      "Stress shifts the hatching sex ratio, showing sex roles depend strictly on gamete size rather than care.",
      "During droughts, females trade pre-copulatory rivalry for cryptic choice to store sperm from many males."
    ],
    "Robert Trivers's parental investment theory predicts that whichever sex invests more per offspring—across gametes, nuptial gifts, gestation, or care—becomes the limiting reproductive resource and therefore the choosier sex, while the lower-investing sex competes for mates. When drought makes male nuptial gifts extraordinarily costly, relative investment flips and sex roles reverse dynamically.",
    "Trivers's rule tracks total relative investment, not biological sex—flip who invests more, and choosiness flips too."
  ],
  [
    4,
    9,
    "Kin selection and inclusive fitness",
    "Application",
    2,
    "In a cooperatively breeding bird species, a mature offspring can disperse to raise 2 chicks of its own (C = 2), or stay and help its parents. Without the helper, the parents fledge 4 chicks; with the helper's assistance, they fledge 7 full siblings (r = 0.50). Under Hamilton's strict definition of inclusive fitness, what does Hamilton's rule predict?",
    [
      "Dispersing is favored because only the 3 additional full siblings caused by helping count toward indirect fitness (rB = 1.5 < 2).",
      "Staying to help is favored because all 7 full siblings fledged at the nest count toward the helper's indirect fitness (rB = 3.5 > 2).",
      "Staying and dispersing are evolutionarily neutral because the 4 baseline siblings offset the 2 direct offspring forfeited (rB = 2.0 = 2).",
      "Staying to help is favored because full siblings share more genes with the helper than the helper's own offspring would (r = 0.75)."
    ],
    "Hamilton's inclusive fitness strictly excludes baseline offspring that relatives would have produced without the actor's intervention, counting only the causal increment (B = 7 − 4 = 3). Multiplying r = 0.50 by B = 3 yields an indirect benefit of 1.5, which falls short of the direct cost C = 2, so selection favors dispersing.",
    "Inclusive fitness counts only the *extra* relatives your help creates—never double-count baseline offspring."
  ],
  [
    4,
    9,
    "Reciprocal altruism and cooperation",
    "Scenario",
    2,
    "Vampire bats frequently regurgitate blood meals to unrelated roost-mates that failed to hunt, yet researchers observe that transient bats moving rapidly between distant caves rarely receive blood and seldom share with strangers. Applying Trivers's reciprocal altruism and Axelrod's iterated Prisoner's Dilemma, why does high mobility erode cooperation here?",
    [
      "Low odds of repeat encounters remove the 'shadow of the future,' letting defectors take aid without risking later retaliation.",
      "Frequent cave switching lowers genetic relatedness below zero, proving that food sharing among mammals can evolve only through Hamilton's kin selection.",
      "Transient bats cannot communicate genuine psychological empathy, and biological evolution cannot stabilize reciprocal aid without conscious altruistic motives.",
      "High dispersal prevents bats from inheriting rigid cooperative instincts that continue sharing indiscriminately even after a partner defects."
    ],
    "Both Trivers's reciprocal altruism model and Axelrod's iterated Prisoner's Dilemma require individual recognition and a sufficiently high probability of repeated interaction ('the shadow of the future'). When partners disperse quickly, defectors can take blood meals without bearing the future cost of partner retaliation or exclusion.",
    "Reciprocal altruism needs a long 'shadow of the future'—high mobility lets cheaters take aid and vanish."
  ],
  [
    4,
    10,
    "Mental modularity",
    "Application",
    2,
    "After a localized stroke, a patient loses the ability to recognize familiar faces while retaining intact recognition of everyday tools. A colleague claims this proves the entire human mind—including abstract reasoning and belief formation—consists of hundreds of encapsulated evolutionary modules. How does Jerry Fodor's 1983 modularity account differ from Cosmides and Tooby's massive modularity here?",
    [
      "Fodor restricts modules to peripheral inputs like face perception while keeping central thought non-modular; Cosmides and Tooby modularize higher cognition too.",
      "Fodor argues that face recognition is a domain-general habit learned from culture, whereas Cosmides and Tooby limit evolutionary modules exclusively to spinal reflexes.",
      "Both Fodor and Cosmides-Tooby reject specialized perceptual input modules while agreeing that higher belief fixation relies on a single content-free logical engine.",
      "Fodor treats focal stroke dissociations as proof of massive prefrontal modularity, whereas Cosmides and Tooby attribute face recognition to the Standard Social Science Model."
    ],
    "Jerry Fodor's classic 1983 framework restricted informationally encapsulated modules to peripheral input systems (such as vision or face perception) and argued that central thought is holistic and non-modular. By contrast, Cosmides and Tooby's 'massive modularity' ('Swiss Army knife' model) proposes that higher cognition itself comprises numerous domain-specific adaptations such as cheater-detection mechanisms.",
    "Fodor puts modules only at the sensory edges; Cosmides & Tooby pack modules throughout central cognition."
  ],
  [
    4,
    11,
    "Social brain hypothesis",
    "Scenario",
    2,
    "A comparative survey of 40 primate species finds that a solitary orangutan species navigating vast home ranges for seasonally patchy fruit has a lower neocortex-to-brain ratio than a baboon species with a narrower diet living in cohesive troops of 70 individuals with shifting grooming alliances. Which hypothesis does this pattern support, and which alternative does it challenge?",
    [
      "It supports Dunbar's social brain hypothesis linking neocortex size to social complexity, while challenging spatial foraging models.",
      "It supports the extractive foraging hypothesis by demonstrating that wide home ranges divert metabolic energy away from cortical expansion in solitary apes.",
      "It supports Dunbar's gossip hypothesis by proving that baboon troops rely on syntactic vocal language to replace physical grooming above 50 individuals.",
      "It refutes both social and ecological theories by confirming that overall body weight alone determines primate cognitive sophistication."
    ],
    "Robin Dunbar's social brain hypothesis rests on the strong empirical correlation across primates between neocortex ratio and typical social group size, arguing that tracking alliances, hierarchies, and rivalries drove encephalization. A larger neocortex ratio in socially complex baboons than in wide-ranging solitary orangutans favors social-complexity drivers over purely ecological foraging-memory hypotheses.",
    "Bigger social troop -> bigger neocortex ratio (Dunbar's social brain beats pure fruit-mapping)."
  ],
  [
    4,
    11,
    "Theory of mind and coalitions",
    "Scenario",
    2,
    "In a chimpanzee colony, a mid-ranking male avoids grooming a wounded alpha while an ambitious beta rival is watching, immediately grooms the alpha once the beta exits view, and recruits a female who recently clashed with the beta. Which social-cognitive capacities does this maneuvering demonstrate?",
    [
      "Tracking third-party social relationships and anticipating a rival's visual perspective and retaliatory intentions to manage shifting political coalitions.",
      "Simple dyadic associative conditioning, because nonhuman primates can record only their own past fights without representing alliances among third parties.",
      "Fifth-order recursive intentionality matching human literary narration, proving that chimpanzee coalitionary politics depends on grammatical syntax.",
      "Automatic olfactory kin recognition, since male chimpanzees form dominance coalitions exclusively with maternal brothers."
    ],
    "Frans de Waal's research on chimpanzee politics and Byrne & Whiten's Machiavellian intelligence framework show that primate coalition building requires tracking third-party relationships (who recently fell out with whom) and adjusting behavior based on what rivals can perceive. These capacities reflect practical social intelligence and rudimentary perspective-taking without requiring human linguistic syntax.",
    "Chimp coalition politics = tracking third-party alliances plus monitoring who is watching."
  ],
  [
    4,
    12,
    "Evolution of emotions",
    "Scenario",
    2,
    "Researchers studying congenitally blind athletes from 23 nations—who have never visually observed another person's face—find that after losing a bout they display the same furrowed brows, downturned mouths, and slumped posture as sighted athletes, and after winning they raise their arms and widen their smiles identically. Which evolutionary thesis does this finding corroborate?",
    [
      "Darwin's and Ekman's thesis that core emotional expressions reflect evolved biological programs rather than learned visual conventions.",
      "The cultural relativist claim that facial displays of victory and defeat are arbitrary social symbols acquired entirely by imitating caregivers.",
      "Veneer theory, which argues that cooperative emotional signals are fragile cultural masks pasted over an inherently unemotional biology.",
      "Haidt's social intuitionist claim that expressive facial movements appear only after deliberate verbal reasoning evaluates social rules."
    ],
    "In The Expression of the Emotions in Man and Animals (1872), Darwin proposed that basic emotional expressions are inherited, species-wide adaptations—a view supported by Paul Ekman's cross-cultural studies. Finding identical victory and defeat displays in congenitally blind athletes across 23 cultures rules out visual imitation and confirms strong biological preparedness.",
    "Congenitally blind athletes make the same faces—evidence for Darwin and Ekman's evolved emotion programs."
  ],
  [
    4,
    12,
    "Evolutionary morality and ethics",
    "Application",
    2,
    "Participants read a vignette in which a man privately cuts an old national flag into cleaning rags inside his locked home, harming no one and never telling anyone. Nearly all immediately condemn the act; even after every harm-based objection is disproved, they insist, 'I can't explain why, I just know it's wrong.' How does Jonathan Haidt's social intuitionist model explain this response?",
    [
      "Fast, evolved intuitions generate the moral verdict first, while conscious reasoning acts afterward as a post-hoc lawyer.",
      "Participants commit Hume's is-ought fallacy because deductive ethics fails whenever an act causes no physical injury.",
      "Moral verdicts stem from slow utilitarian calculation, leaving people undecided until an authority supplies a rule.",
      "Veneer theory predicts that without legal penalties, innate selfishness overrides disgust toward sacred symbols."
    ],
    "Haidt's social intuitionist model explains such 'moral dumbfounding' by reversing rationalist assumptions: rapid, automatic moral intuitions (rooted in evolved foundations such as loyalty or sanctity, not just harm) drive judgment first, and deliberate reasoning mostly fabricates post-hoc rationalizations afterward.",
    "Moral dumbfounding shows Haidt's intuitionist rule: gut intuition decides first, reason plays lawyer second."
  ],
  [
    4,
    14,
    "Dual-inheritance theory",
    "Scenario",
    2,
    "Two Arctic coastal societies rely on intricate multi-part kayaks and toggle harpoons. After an epidemic shrinks Society A's interconnected trading population by 80%, the next three generations gradually lose the multi-part harpoons and revert to simple wooden spears, despite unchanged individual intelligence and prey availability. How does Dual-Inheritance Theory explain this loss?",
    [
      "Cumulative culture relies on population size and connectivity to retain skilled models, so collapse lets copying errors outpace innovation.",
      "The epidemic eliminated specific alleles for spatial engineering, proving that intricate hunting gear is transmitted primarily through biological genes rather than social learning.",
      "Surviving hunters consciously rejected complex harpoons after calculating caloric returns, confirming that cultural evolution always maximizes biological fitness.",
      "Conformist social learning causes smaller isolated bands to innovate faster than large networks, replacing older harpoons with streamlined tools."
    ],
    "In Dual-Inheritance Theory and Joseph Henrich's 'collective brain' model (famously illustrated by Tasmania), complex cumulative technologies rely on large, interconnected populations to retain rare master artisans and offset imperfect imitation. When effective population size collapses, transmission losses outstrip innovation and sophisticated toolkits erode.",
    "Henrich's collective brain: shrink the social network, and copying errors erode complex cumulative tech."
  ],
  [
    4,
    15,
    "Hominin evolution",
    "Scenario",
    2,
    "Paleoanthropologists excavate a 3.4-million-year-old hominin fossil exhibiting a short, basin-shaped pelvis, an inward-angled femur (valgus knee), and a centrally located foramen magnum, paired with a small ~430 cc braincase and curved finger bones. What conclusion about hominin evolution does this mosaic anatomy support?",
    [
      "Habitual bipedalism preceded major brain expansion by millions of years, with retained climbing traits showing mosaic evolution.",
      "Massive encephalization preceded upright walking, forcing the pelvis to widen afterward for large newborns.",
      "The skeleton belongs to Homo erectus since a central foramen magnum arose only alongside habitual cooking.",
      "Curved phalanges overturn pelvic evidence, showing hominins stayed quadrupedal until brains passed 900 cc."
    ],
    "Like Australopithecus afarensis ('Lucy'), early hominins combined clear skeletal adaptations for habitual bipedalism (central foramen magnum, basin pelvis, valgus knee) with ape-sized brains and residual climbing features. This demonstrates mosaic evolution in which upright walking long preceded the dramatic brain expansion of the genus Homo.",
    "Early hominins walked upright long before they got big brains—bipedalism first, encephalization millions of years later."
  ],
  [
    4,
    15,
    "Brain expansion hypotheses",
    "Application",
    2,
    "Compared with great apes of similar body mass, Homo erectus maintained roughly the same basal metabolic rate despite roughly doubling its energy-hungry brain mass, while displaying smaller molars, weaker jaw muscles, and a narrower ribcage signaling a smaller gut. Which pair of complementary hypotheses best explains how hominins afforded this brain expansion?",
    [
      "Aiello and Wheeler's Expensive Tissue Hypothesis (shrinking gut tissue) paired with Wrangham's Cooking Hypothesis (predigesting food with fire).",
      "The obstetrical dilemma paired with secondary altriciality, which together cut adult brain energy consumption by completing cortical maturation before birth.",
      "Dunbar's Social Brain Hypothesis paired with foraging-memory models, which predict that bigger brains require proportionally larger guts to ferment raw leaves.",
      "Thermoregulatory adaptation paired with genetic drift, which explain why Pleistocene cooling shrank chewing anatomy without changing dietary energy density."
    ],
    "Because brains consume enormous metabolic energy without raising overall basal metabolic rate in primates, Aiello and Wheeler's Expensive Tissue Hypothesis argues that hominins balanced the budget by shrinking an equally costly organ—the gastrointestinal tract. Wrangham's Cooking Hypothesis explains how thermal processing softened and externally predigested food, making a smaller gut and smaller jaws viable while fueling brain growth.",
    "Expensive Tissue + Cooking: fire predigested food so hominins could trade gut size for brain size."
  ],
  [
    4,
    16,
    "Evolutionary psychiatry",
    "Scenario",
    2,
    "A clinician sees two patients with low mood, fatigue, and social withdrawal: Patient A has an acute bacterial infection with elevated inflammatory cytokines, while Patient B has endured severe, debilitating depression for two years with no infection or solvable social crisis. Using Nesse and Williams's Darwinian medicine framework and the pathogen-host defense view, how should these cases be distinguished?",
    [
      "Patient A's sickness behavior reflects a regulated adaptive defense against infection, whereas Patient B's chronic state suggests a dysregulated defect.",
      "Both presentations must be classified as non-adaptive defects because any condition involving subjective distress and reduced activity necessarily lowers biological fitness.",
      "Both presentations represent protective smoke-detector defenses, so clinicians should withhold medical treatment in both cases to avoid blocking natural recovery.",
      "Patient B's two-year episode exemplifies adaptive analytical rumination for solving social problems, whereas Patient A's lethargy reflects simple metabolic failure."
    ],
    "Randolph Nesse and George Williams emphasize distinguishing evolved defenses (aversive but regulated mechanisms like fever or cytokine-driven sickness behavior that aid survival during infection) from true defects or dysregulated mismatch states. While transient depressive sickness behavior can serve pathogen defense, severe chronic, unremitting depression points to regulatory breakdown rather than an adaptive strategy.",
    "Darwinian medicine separates protective defenses (acute sickness withdrawal) from dysregulated defects (chronic debilitating depression)."
  ]
].concat([
  [
    2,
    0,
    'Reliability',
    'Scenario',
    2,
    'A clinical researcher administers a new anxiety inventory to 120 undergraduates on Monday and again three weeks later, obtaining a correlation of r = .91 between the two sets of scores even though the scale has not yet been checked against clinical diagnoses. Which psychometric property has been demonstrated?',
    [
      'High test-retest reliability showing consistent measurement across occasions',
      'High construct validity confirming the scale captures true clinical anxiety',
      'High external validity proving results generalize to older clinical samples',
      'High predictive validity demonstrating accurate forecasts of treatment outcomes',
    ],
    'Consistent scores across repeated administrations establish test-retest reliability, which reflects stability of measurement rather than whether the instrument measures the intended construct.',
    'Reliability = Repeatable results (a scale that always reads 5 kg too high is reliable, just not valid).',
  ],
  [
    2,
    0,
    'Validity',
    'Scenario',
    2,
    'A newly designed spatial reasoning test produces almost identical scores every time students retake it, yet scores correlate strongly with reading speed and barely at all with established 3D mental-rotation tasks. What is the primary psychometric flaw?',
    [
      'Low construct validity because the test fails to measure the intended spatial trait',
      'Low test-retest reliability because scores drift randomly across testing sessions',
      'Low internal consistency because individual items contradict one another',
      'Low inter-rater reliability because different scorers assign conflicting grades',
    ],
    'Although the test is consistent (reliable), its weak link to spatial criteria and strong tie to reading speed show it is not validly measuring the target construct.',
    'Validity = hitting the bullseye (measuring the target construct, not just hitting the same wrong spot).',
  ],
  [
    0,
    1,
    'Assimilation',
    'Scenario',
    2,
    'A two-year-old who already knows the family golden retriever as a "doggy" visits a farm, sees a shaggy goat for the first time, and points excitedly while calling it "doggy!" According to Piaget, which process is illustrated?',
    [
      'Assimilation, because the child fits an unfamiliar animal into an existing schema',
      'Accommodation, because the child revises an existing schema to form a new category',
      'Equilibration, because the child abandons prior categories after cognitive conflict',
      'Object permanence, because the child tracks an unseen animal behind a fence',
    ],
    'Piaget defined assimilation as interpreting a novel experience using an existing cognitive schema ("four-legged furry animal = doggy") without modifying the schema itself.',
    'aSSimilation = fitting into the Same Schema without changing it.',
  ],
  [
    0,
    1,
    'Accommodation',
    'Scenario',
    2,
    'After being corrected that a zebra is not a horse because of its stripes and wild habitat, a child creates a distinct mental category for zebras alongside horses. Which Piagetian process occurred?',
    [
      'Accommodation, because the child modifies cognitive structures to fit new information',
      'Assimilation, because the child absorbs the zebra into an unchanged horse schema',
      'Conservation, because the child recognizes quantity stays constant despite appearance',
      'Centration, because the child fixates exclusively on the animal’s striped pattern',
    ],
    'Accommodation occurs when existing schemas cannot adequately explain new evidence, prompting the learner to adjust old schemas or construct a new one.',
    'aCCommodation = Create or Change a schema to make room for new facts.',
  ],
  [
    2,
    4,
    'Proactive interference',
    'Scenario',
    2,
    'After changing her campus Wi-Fi password for the new semester, Maya repeatedly types her old password from last term whenever she tries to log in. Which memory phenomenon explains her error?',
    [
      'Proactive interference, where previously learned information disrupts recall of newer material',
      'Retroactive interference, where newly learned information erases memory of older material',
      'Anterograde amnesia, where new declarative memories fail to consolidate after brain trauma',
      'Source misattribution, where a person forgets which classmate shared a piece of information',
    ],
    'In proactive interference, older stored knowledge moves forward in time to compete with and disrupt retrieval of more recently learned information.',
    'Proactive = Past pushes forward to block the new (Old blocks New).',
  ],
  [
    2,
    4,
    'Retroactive interference',
    'Scenario',
    2,
    'Liam memorized his new locker combination last week and now can no longer recall the combination he used reliably all last year. Which mechanism best accounts for this forgetting?',
    [
      'Retroactive interference, where newer learning impairs retrieval of older memories',
      'Proactive interference, where older habits block acquisition of a newer code',
      'Tip-of-the-tongue blocking, where phonological cues temporarily stall word access',
      'Encoding specificity failure, where testing occurs in a different sensory context',
    ],
    'Retroactive interference occurs when newly encoded material reaches backward in time to disrupt retrieval of previously learned information.',
    'Retroactive = Recent reaches backward to wipe out the old (New blocks Old).',
  ],
  [
    2,
    0,
    'Moderation',
    'Scenario',
    2,
    'A study finds that exam anxiety sharply lowers test scores among students with low working-memory capacity, whereas exam anxiety has almost no effect on scores among students with high working-memory capacity. What statistical role does working-memory capacity play?',
    [
      'Moderation, because it changes the strength of the relationship between anxiety and scores',
      'Mediation, because exam anxiety causes working-memory capacity to grow during the test',
      'Spurious correlation, because both variables are unrelated to student test performance',
      'Random error, because individual differences cancel out across every level of anxiety',
    ],
    'A moderator specifies for whom or under what conditions an effect is stronger, weaker, or reversed—appearing statistically as an interaction between predictor and moderator.',
    'Moderator = dimmer switch ("for whom / when" the link changes strength).',
  ],
  [
    2,
    0,
    'Mediation',
    'Scenario',
    2,
    'Researchers show that sleep deprivation impairs exam performance specifically because losing sleep reduces sustained attention during the test; once attention is controlled, the direct effect of sleep loss largely disappears. What role does sustained attention play?',
    [
      'Mediation, because it represents the causal mechanism linking sleep loss to lower scores',
      'Moderation, because it changes the direction of the sleep effect across different groups',
      'Confounding, because sustained attention occurred prior to the sleep-deprivation manipulation',
      'Attritional bias, because tired participants dropped out before taking the final exam',
    ],
    'A mediator lies along the causal pathway (X → M → Y), explaining how or why an independent variable produces its effect on an outcome.',
    'Mediator = Middle step in the causal chain (X → M → Y: "how/why").',
  ],
  [
    2,
    1,
    'Sensation',
    'Scenario',
    2,
    'When a faint flash of light strikes the retina, photopigments in rod cells absorb photons and convert electromagnetic energy into graded neural signals sent toward the optic nerve. Which process is specifically described?',
    [
      'Sensation, the sensory transduction of physical energy into neural impulses',
      'Perception, the top-down interpretation of a visual scene using prior expectations',
      'Selective attention, the voluntary filtering of competing visual objects in memory',
      'Perceptual constancy, the recognition that an object keeps its size across distances',
    ],
    'Sensation refers to the detection of physical stimulus energy by sensory receptors and its transduction into neural signals prior to higher-order interpretation.',
    'Sensation = Signals from Sense organs (raw physical → neural data).',
  ],
  [
    2,
    1,
    'Perception',
    'Scenario',
    2,
    'Looking at an ambiguous black-and-white inkblot, two observers receive identical light patterns on their retinas, yet one immediately sees a saxophone player while the other sees a woman’s face. Which process accounts for the different experiences?',
    [
      'Perception, the brain’s organization and interpretation of sensory input into meaning',
      'Sensation, the raw photochemical response of retinal photoreceptors to light intensity',
      'Sensory adaptation, the gradual decrease in receptor firing during constant stimulation',
      'Absolute threshold, the minimum photon intensity detectable half of the time',
    ],
    'Because the retinal input is identical, the divergent conscious experiences arise from perception—constructing meaningful representations using grouping principles and prior knowledge.',
    'Perception = Processing & meaning (the brain’s interpretation of raw sensation).',
  ],
  [
    3,
    7,
    'Broca’s aphasia',
    'Scenario',
    2,
    'After a left inferior frontal lobe stroke, a patient follows complex multi-step spoken instructions accurately but replies in slow, effortful, telegraphic phrases like "Walk… dog… park." Which syndrome best fits this profile?',
    [
      'Broca’s aphasia, characterized by nonfluent speech production with relatively spared comprehension',
      'Wernicke’s aphasia, characterized by fluent meaningless speech and impaired comprehension',
      'Visual agnosia, characterized by intact vision alongside inability to recognize objects',
      'Prosopagnosia, characterized by selective inability to identify familiar human faces',
    ],
    'Damage to Broca’s area in the left inferior frontal gyrus disrupts grammatical speech planning and motor articulation while leaving auditory language comprehension largely intact.',
    'Broca = Broken speech (nonfluent production, comprehension mostly intact).',
  ],
  [
    3,
    7,
    'Wernicke’s aphasia',
    'Scenario',
    2,
    'Following a left posterior temporal stroke, a patient speaks rapidly with normal rhythm and intonation—saying "The green calendar swam the window"—yet cannot follow simple verbal requests. Which syndrome is present?',
    [
      'Wernicke’s aphasia, marked by fluent but nonsensical speech and poor language comprehension',
      'Broca’s aphasia, marked by halting, effortful speech with preserved comprehension',
      'Apraxia of speech, marked by intact comprehension alongside inconsistent articulatory groping',
      'Anterograde amnesia, marked by intact language alongside inability to form new memories',
    ],
    'Lesions in Wernicke’s area (left posterior superior temporal gyrus) impair semantic processing and comprehension, yielding fluent speech filled with paraphasias and empty meaning.',
    'Wernicke = Word salad (fluent rhythm, impaired meaning & comprehension).',
  ],
])
scenarioBank.forEach(([s, t, concept, format, d, prompt, options, why, tip], i) => {
  const id = s + '.xsc' + i
  catalog[id] = { id, s, t, prompt, options, correct: [0], tags: [concept], format, d, why, tip }
})
