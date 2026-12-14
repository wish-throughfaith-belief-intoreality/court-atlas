import type { Module } from '../types'

const OPENED = '2026-12-14'

export const m04: Module = {
  id: 'shooting',
  number: 4,
  title: 'Shooting form and its mechanics',
  region: 'fundamentals',
  tier: 'basics',
  minutes: 75,
  prereqs: [],
  passMark: 0.8,
  goal: 'Diagnose a shot from its root cause (hand, set point, rhythm) instead of chasing symptoms, know what the biomechanics research actually says separates good shooters, and run a shooting progression that builds a repeatable shot.',
  sources: [
    { id: 'huber-beef', author: 'Huber, J.', year: 'n.d.', title: 'My "beef" with BEEF: Why this shooting formula misses', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/training/beef-shooting-formula', opened: OPENED },
    { id: 'huber-form', author: 'Huber, J.', year: 'n.d.', title: 'Form shooting in basketball: How to build perfect shooting technique', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/fundamentals/form-shooting-technique', opened: OPENED },
    { id: 'huber-close', author: 'Huber, J.', year: 'n.d.', title: 'Start close, finish strong: The key to becoming a better shooter', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/training/start-with-form-shooting', opened: OPENED },
    { id: 'haefner5', author: 'Haefner, J.', year: 'n.d.', title: '5 of the biggest basketball shooting mistakes (and how to fix them)', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/fundamentals/shooting/5-shooting-mistakes', opened: OPENED },
    { id: 'slegers21', author: 'Slegers, N., Lee, D., & Wong, G.', year: '2021', title: 'The relationship of intra-individual release variability with distance and shooting performance in basketball', publisher: 'Journal of Sports Science & Medicine, 20(3), 508–515', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8256521/', opened: OPENED, kind: 'research' },
    { id: 'cabarkapa23', author: 'Cabarkapa, D., Cabarkapa, D. V., Miller, J. D., Templin, T. T., Frazer, L. L., Nicolella, D. P., & Fry, A. C.', year: '2023', title: 'Biomechanical characteristics of proficient free-throw shooters: Markerless motion capture analysis', publisher: 'Frontiers in Sports and Active Living, 5', url: 'https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2023.1208915/full', opened: OPENED, kind: 'research' },
    { id: 'noah45', author: 'Noah Basketball', year: '2022', title: 'The art and science of 45/11', url: 'https://noahbasketball.com/blog/the-art-and-science-of-45/11', opened: OPENED },
    { id: 'noah-arc', author: 'Noah Basketball', year: '2017', title: 'Is a higher arc really better?', url: 'https://www.noahbasketball.com/blog/is-a-higher-arc-really-better', opened: OPENED },
    { id: 'keetch05', author: 'Keetch, K. M., Schmidt, R. A., Lee, T. D., & Young, D. E.', year: '2005', title: 'Especial skills: Their emergence with massive amounts of practice', publisher: 'Journal of Experimental Psychology: Human Perception and Performance, 31(5), 970–978', url: 'https://experts.mcmaster.ca/scholarly-works/1313592', opened: OPENED, kind: 'research' },
    { id: 'zachry05', author: 'Zachry, T., Wulf, G., Mercer, J. A., & Bezodis, N.', year: '2005', title: 'Increased movement accuracy and reduced EMG activity in response to an external focus of attention (conference abstract, with a critical review)', publisher: 'Coaching Science Abstracts, San Diego State University', url: 'https://coachsci.sdsu.edu/csa/vol125/zachry2.htm', opened: OPENED, kind: 'research' },
  ],
  lessons: [
    {
      title: 'Hand, guide hand and set point',
      objective: 'Find the root cause of a crooked or flat shot in the hands and set point, not in the elbow.',
      read: [{ source: 'huber-beef' }, { source: 'haefner5', note: 'mistakes 1, 2 and 4' }],
      ideas: [
        { text: 'BEEF (Balance, Eyes, Elbow, Follow-through) is a common teaching formula. Huber\'s objection is to "elbow in": the elbow is usually a symptom, and the cause is where the hand sits on the ball.', label: 'convention', sources: ['huber-beef'] },
        { text: 'Hand test: bring the ball to the set point and lift the guide hand an inch off. If the ball stays in the shooting hand, the hand is centred. If it rolls off, move the hand, and the elbow tends to fix itself.', label: 'convention', sources: ['huber-beef'] },
        { text: 'A slightly outward elbow is normal. Forcing it straight under the ball can make the shooting shoulder dip. Good shooters like Curry and Clark do not have a textbook elbow.', label: 'contested', sources: ['huber-beef'] },
        { text: 'The guide hand balances; it does not push. A guide-thumb flick sprays the ball left and right. Fix: pinch the guide thumb against the index finger, or lift the guide hand slightly off the ball.', label: 'convention', sources: ['haefner5', 'huber-form'] },
        { text: 'A low or forward set point causes a flat, flung shot. Haefner\'s cue: bring the ball up so the back of the shooting hand nearly grazes the forehead, then rebuild from close range.', label: 'convention', sources: ['haefner5'] },
      ],
      check: [
        { id: 'c4.1-1', kind: 'mc', lesson: 0, prompt: 'A player\'s elbow flares out and the ball drifts. Huber would check first...', options: ['The elbow angle', 'Where the shooting hand sits on the ball', 'Their follow-through'], answer: 1, explain: 'The elbow is usually the symptom; hand placement is the root cause.' },
        { id: 'c4.1-2', kind: 'short', lesson: 0, prompt: 'Describe the guide-hand lift test and what a fail looks like.', answer: 'Hold the ball at the set point and lift the guide hand an inch. If the ball rolls off the shooting hand, the hand is not centred under the ball.', explain: 'Huber\'s quick test for hand placement.' },
      ],
      coachIt: 'Run the guide-hand lift test with three players this week. Fix the hand only and watch whether the elbow changes on its own.',
    },
    {
      title: 'Rhythm: legs, pocket and release',
      objective: 'Teach one smooth motion from the legs through the release, and spot the hitch.',
      read: [{ source: 'huber-form' }, { source: 'haefner5', note: 'mistakes 3 and 5' }],
      ideas: [
        { text: 'The ball should come to the same spot, the "pocket", every time before going up, with no hitch or pause.', label: 'convention', sources: ['huber-form'] },
        { text: 'Feet square to the rim or turned slightly away from the shooting hand, shooting foot even or slightly ahead, knees bent.', label: 'convention', sources: ['huber-form'] },
        { text: 'Twisting, fading and dropping the guide hand early make a shot inconsistent. Align the feet before the catch: "step into the shot".', label: 'convention', sources: ['haefner5'] },
        { text: 'On a jump shot, release on the way up. Shooting after the top of the jump adds a hitch and costs range.', label: 'convention', sources: ['haefner5'] },
        { text: 'Hold the follow-through: fingers pointing at the target, wrist relaxed. Huber treats this as a habit-builder; the claim that it raises percentage is an anecdote, not a study.', label: 'convention', sources: ['huber-form'] },
      ],
      check: [
        { id: 'c4.2-1', kind: 'mc', lesson: 1, prompt: 'A player\'s jumper has a hitch and they are short from deep. The likeliest fix to try?', options: ['Jump higher', 'Release on the way up, not after the top of the jump', 'Hold the follow-through longer'], answer: 1, explain: 'Shooting after the peak causes the hitch and loses the legs\' power (Haefner).' },
      ],
    },
    {
      title: 'What the research says about good shooters',
      objective: 'State what two biomechanics studies found, and what they did not find.',
      read: [{ source: 'slegers21', note: 'abstract and discussion' }, { source: 'cabarkapa23', note: 'abstract' }],
      ideas: [
        { text: 'Slegers et al. (2021): accuracy was strongly tied to how consistent a player\'s release speed was (r = −0.96 for threes, −0.88 for free throws). Players whose release angle varied more were not clearly worse from three.', label: 'research', sources: ['slegers21'] },
        { text: 'Practical reading: controlling force (how hard you shoot) matters more than nailing the exact angle every time. That is an inference from a small sample, not a rule.', label: 'research', sources: ['slegers21'] },
        { text: 'Cabarkapa et al. (2023), 34 men, 10 free throws each: shooters at 70% or better moved their knees and centre of mass more slowly, released higher, and leaned forward less. In their words, a "more controlled" motion.', label: 'research', sources: ['cabarkapa23'] },
        { text: 'Among good shooters, made shots actually had slightly lower release height than misses. Over-coaching "release higher" can backfire; no single variable explains good shooting.', label: 'research', sources: ['cabarkapa23'] },
        { text: 'Both studies are small, adult and free-throw or set-shot heavy. Use them to set priorities (smooth, controlled, repeatable), not to prescribe a model shot.', label: 'contested', sources: ['slegers21', 'cabarkapa23'] },
      ],
      check: [
        { id: 'c4.3-1', kind: 'mc', lesson: 2, prompt: 'In Slegers et al. (2021), which release variable was most strongly tied to accuracy?', options: ['Consistency of release speed', 'Consistency of release angle', 'Release height'], answer: 0, explain: 'Release speed SD correlated r = −0.96 with three-point accuracy.' },
        { id: 'c4.3-2', kind: 'mc', lesson: 2, prompt: 'Cabarkapa et al. (2023) found proficient free-throw shooters moved their knees...', options: ['Faster and more explosively', 'More slowly, in a more controlled way', 'No differently'], answer: 1, explain: 'Lower knee and centre-of-mass angular velocities: a more controlled motion.' },
      ],
    },
    {
      title: 'Arc and depth',
      objective: 'Explain the arc trade-off and treat shot-tracker numbers as industry data, not settled science.',
      read: [{ source: 'noah45' }, { source: 'noah-arc' }],
      ideas: [
        { text: 'Too flat a shot gives the ball a smaller window into the rim. Too high a shot is harder to control for distance. The best arc is a middle range, not "as high as possible".', label: 'convention', sources: ['noah-arc'] },
        { text: 'Noah Basketball, a shot-tracking company, recommends about a 45° entry angle and a depth of 11 inches past the front of the rim ("45/11"), from data on millions of tracked shots.', label: 'contested', sources: ['noah45'] },
        { text: 'Noah says depth control drops above about 47–48°, and that one degree of arc can move a miss up to two inches. These are company figures, not peer-reviewed results.', label: 'contested', sources: ['noah-arc'] },
        { text: 'Aiming deeper than the rim\'s centre means short misses become swishes and long ones can drop off the back rim. Players struggle to see 40° versus 45° by eye, so feedback tools or a simple "front rim or back rim?" count help.', label: 'contested', sources: ['noah45', 'noah-arc'] },
      ],
      check: [
        { id: 'c4.4-1', kind: 'mc', lesson: 3, prompt: 'What does "45/11" refer to?', options: ['45% from three on 11 attempts', 'A 45° entry angle and 11 inches of depth past the front rim', '45 makes from 11 spots'], answer: 1, explain: 'Noah Basketball\'s target for entry angle and depth.' },
      ],
    },
    {
      title: 'Building the shot: start close, then vary',
      objective: 'Plan a shooting progression and know where massed, single-spot practice helps and where it misleads.',
      read: [{ source: 'huber-close' }, { source: 'keetch05', note: 'the abstract' }, { source: 'zachry05', note: 'the review and its criticisms' }],
      ideas: [
        { text: 'Start 2–5 feet from the rim with form shots, one hand then two, and move back only as the motion stays clean. Huber describes LeBron James spending about 10 minutes this way without leaving the paint.', label: 'convention', sources: ['huber-close', 'huber-form'] },
        { text: 'Quality over volume: "Hundreds of reps done the wrong way only cement bad habits."', label: 'convention', sources: ['huber-form'] },
        { text: 'Especial skills: skilled players shot set shots from the free-throw line better than their accuracy at nearby distances predicted. Massive practice at one spot made that one shot special. The effect did not appear for jump shots.', label: 'research', sources: ['keetch05'] },
        { text: 'Coaching reading: free throws reward massed, identical reps; game jumpers need varied spots, catches and footwork. That split is an inference from Keetch et al. plus Module 2.', label: 'research', sources: ['keetch05'] },
        { text: 'Focus: one study found better free-throw accuracy when players focused on the basket rather than their wrist. It is a conference abstract, and a reviewer critique questions its design, so treat "eyes on the target" as a sensible cue, not a proven law.', label: 'contested', sources: ['zachry05'] },
      ],
      check: [
        { id: 'c4.5-1', kind: 'mc', lesson: 4, prompt: 'Keetch et al. (2005) found an "especial skill" for which shot?', options: ['Jump shots from 15 feet', 'Set shots from the free-throw line', 'Layups'], answer: 1, explain: 'Set shots at the line beat the prediction from nearby distances; jump shots did not.' },
      ],
      coachIt: 'Run a 10-minute progression with one player: 2 minutes one-hand at 3 feet, 2 minutes two-hand, then step back one spot per 5 clean makes. Note when their form breaks.',
    },
  ],
  test: [
    { id: 't4-1', kind: 'mc', lesson: 0, prompt: 'In BEEF, which letter does Huber argue misleads players?', options: ['Balance', 'Eyes', 'Elbow', 'Follow-through'], answer: 2, explain: '"Elbow in" chases a symptom; hand placement is the cause.', sources: ['huber-beef'] },
    { id: 't4-2', kind: 'mc', lesson: 0, prompt: 'The ball sprays left and right on misses. Which fault fits best?', options: ['Guide-thumb flick', 'Too much arc', 'Shooting on the way up'], answer: 0, explain: 'A guide thumb that pushes the ball causes side-to-side misses (Haefner).', sources: ['haefner5'] },
    { id: 't4-3', kind: 'short', lesson: 0, prompt: 'A player shoots a flat shot by flinging from the chest. What set-point cue would you give?', answer: 'Bring the ball up so the back of the shooting hand nearly grazes the forehead before releasing, and rebuild from close range.', explain: 'Haefner\'s fix for a flat, flung shot.', sources: ['haefner5'] },
    { id: 't4-4', kind: 'mc', lesson: 1, prompt: 'Where should the ball go before it goes up, every time?', options: ['To the same pocket', 'Wherever it was caught', 'Behind the head'], answer: 0, explain: 'A consistent pocket with no hitch (Huber).', sources: ['huber-form'] },
    { id: 't4-5', kind: 'mc', lesson: 1, prompt: 'A shooter fades sideways on catch-and-shoot threes. First thing to check?', options: ['Feet aligned before the catch', 'Elbow angle', 'Follow-through length'], answer: 0, explain: 'Misaligned feet cause twisting and fading (Haefner).', sources: ['haefner5'] },
    { id: 't4-6', kind: 'mc', lesson: 2, prompt: 'Slegers et al. (2021) suggest the main thing to control is...', options: ['Release speed (force)', 'Exact release angle', 'Jump height'], answer: 0, explain: 'Release-speed consistency was the strongest predictor of accuracy.', sources: ['slegers21'] },
    { id: 't4-7', kind: 'mc', lesson: 2, prompt: 'Among good free-throw shooters, how did release height compare on makes versus misses (Cabarkapa et al., 2023)?', options: ['Makes were released much higher', 'Makes were released slightly lower', 'No measurable difference'], answer: 1, explain: 'Made shots had slightly lower release height; over-emphasising height may backfire.', sources: ['cabarkapa23'] },
    { id: 't4-8', kind: 'short', lesson: 2, prompt: 'Why should you not build a "model shot" straight from these two studies?', answer: 'Small adult samples, mostly free throws or set shots, and good shooting depends on several controlled movements, not one variable.', explain: 'Use them to set priorities, not to prescribe a form.', sources: ['slegers21', 'cabarkapa23'] },
    { id: 't4-9', kind: 'mc', lesson: 3, prompt: 'Why is "shoot it as high as you can" bad advice?', options: ['High shots are illegal', 'Very high arcs make distance harder to control', 'High shots always hit the front rim'], answer: 1, explain: 'Above roughly 47–48°, depth control drops (Noah Basketball).', sources: ['noah-arc'] },
    { id: 't4-10', kind: 'mc', lesson: 3, prompt: 'How strong is the evidence behind "45/11"?', options: ['Peer-reviewed lab trials', 'A shot-tracking company\'s own data', 'NBA rulebook'], answer: 1, explain: 'It comes from Noah Basketball\'s tracked shots, not peer-reviewed research.', sources: ['noah45'] },
    { id: 't4-11', kind: 'mc', lesson: 4, prompt: 'Did Keetch et al. (2005) find an especial-skill effect for jump shots?', options: ['Yes, a strong one', 'No, it disappeared for jump shots', 'They did not test jump shots'], answer: 1, explain: 'Experiment 3: the effect was not found for jump shots.', sources: ['keetch05'] },
    { id: 't4-12', kind: 'short', lesson: 4, prompt: 'Lay out the first 10 minutes of a shooting workout for a player rebuilding their form.', answer: 'Form shots 2–5 feet out, one hand then two, holding the follow-through; move back only after clean, repeatable makes; finish with some varied spots or catches.', explain: 'Start close, quality over volume, then add variety (Huber; Keetch et al.).', sources: ['huber-close', 'huber-form', 'keetch05'] },
  ],
}
