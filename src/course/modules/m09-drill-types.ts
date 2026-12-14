import type { Module } from '../types'

const OPENED = '2026-12-14'

export const m09: Module = {
  id: 'drill-types',
  number: 9,
  title: 'Drill types and when each fits',
  region: 'drills',
  tier: 'basics',
  minutes: 55,
  prereqs: ['learning'],
  passMark: 0.8,
  goal: 'Sort drills into technical, small-sided, game-based and competitive types, know what the research says each one does, and pick the right one for what you want players to learn.',
  sources: [
    { id: 'li25', author: 'Li, T., Wang, S., Martinho, D. V., Silva, R. M., Xu, Q., Gouveia, É. R., & Clemente, F. M.', year: '2025', title: 'Can different small-sided game formats impact physiological, physical, technical, and tactical demands in basketball players? A systematic review with meta-analysis', publisher: 'Biology of Sport, 42(3), 283–302', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12244406', opened: OPENED, kind: 'research' },
    { id: 'klus12b', author: 'Klusemann, M. J., Pyne, D. B., Foster, C., & Drinkwater, E. J.', year: '2012', title: 'Optimising technical skills and physical loading in small-sided basketball games', publisher: 'Journal of Sports Sciences, 30(14), 1463–1471', url: 'https://core.ac.uk/download/357371684.pdf', opened: OPENED, kind: 'research' },
    { id: 'gg23', author: 'González-Gálvez, N., Ortiz, M., Meroño, L., Morales-Belando, M. T., & Vaquero-Cristóbal, R.', year: '2023', title: 'Teaching games for understanding in game performance and psychosocial variables: Systematic review and meta-analysis', publisher: 'Children, 10(3), 573', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10047062/', opened: OPENED, kind: 'research' },
    { id: 'huber-cla2', author: 'Huber, J.', year: 'n.d.', title: 'A coach\'s guide to the constraints-led approach in basketball', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/coaching/constraint-led-approach', opened: OPENED },
    { id: 'huber-week', author: 'Huber, J.', year: 'n.d.', title: 'Win the week: 5 basketball practice planning strategies that actually work', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/coaching/practice-tips-one', opened: OPENED },
  ],
  lessons: [
    {
      title: 'A map of drill types',
      objective: 'Classify any drill by what it trains and how much the game is in it.',
      read: [{ source: 'huber-cla2' }],
      ideas: [
        { text: 'Technical (isolated) drills: no defender or a passive one, many repetitions of one movement. Good for a brand-new skill; weak on decisions. Module 2 covered why blocked repetition can look better than it is.', label: 'convention', sources: ['huber-cla2'] },
        { text: 'Small-sided games (1v1 to 4v4): real opponents, fewer players, more touches.', label: 'research', sources: ['li25'] },
        { text: 'Game-based or constraints-led: shape the game with rules, space or numbers so the skill you want keeps appearing, instead of explaining one correct technique.', label: 'convention', sources: ['huber-cla2'] },
        { text: 'Any of these can be made competitive by scoring it. That is a layer, not a separate type.', label: 'convention', sources: ['huber-week'] },
      ],
      check: [
        { id: 'c9.1-1', kind: 'mc', lesson: 0, prompt: 'Players run layup lines with no defense. What type is it?', options: ['Technical', 'Small-sided game', 'Constraints-led game'], answer: 0, explain: 'Isolated repetition of one movement, no live opponent.' },
      ],
    },
    {
      title: 'Small-sided games: what the numbers say',
      objective: 'Choose a small-sided format for the touches and effort you want.',
      read: [{ source: 'li25', note: 'abstract and results' }, { source: 'klus12b', note: 'abstract and Table I' }],
      ideas: [
        { text: 'A 2025 meta-analysis of 16 studies (309 players): 1v1 and 2v2 produced higher heart rates and more passes and shots than 3v3 and 4v4.', label: 'research', sources: ['li25'] },
        { text: 'Klusemann et al. (2012): about 60% more technical actions in 2v2 than 4v4, and about 20% more in half court than full court.', label: 'research', sources: ['klus12b'] },
        { text: 'Trade-off: smaller formats give volume and conditioning; bigger formats keep the reads that need help defense, rotations and spacing. The trade-off is our inference.', label: 'contested', sources: ['li25', 'klus12b'] },
        { text: 'The review notes no included study calculated its sample size in advance; the evidence is consistent but small.', label: 'research', sources: ['li25'] },
      ],
      check: [
        { id: 'c9.2-1', kind: 'mc', lesson: 1, prompt: 'You want maximum shots and passes per player in 6 minutes. Which format?', options: ['2v2', '5v5 full court', '4v4 full court'], answer: 0, explain: 'Extreme formats produce more technical actions.' },
      ],
    },
    {
      title: 'Game-based teaching: promising, overstated',
      objective: 'Read the evidence on games-based teaching critically before you overhaul practice.',
      read: [{ source: 'gg23', note: 'abstract, results and limitations' }],
      ideas: [
        { text: 'Teaching Games for Understanding (TGfU) starts from a modified game and asks players to solve its problems, rather than starting with technique.', label: 'research', sources: ['gg23'] },
        { text: 'A 2023 meta-analysis found TGfU improved decision making more than technical teaching, but not skill execution (no significant difference).', label: 'research', sources: ['gg23'] },
        { text: 'Read the fine print: the decision-making result came from only 5 studies, with extreme heterogeneity (I² = 98%) and an effect size (SMD ≈ 5.9) far larger than almost anything in education research. Several studies were not randomised, and they were not all basketball.', label: 'contested', sources: ['gg23'] },
        { text: 'The authors note the instructor\'s implementation may matter more than the approach. Reasonable stance: use games to train decisions, keep technical work for technique.', label: 'contested', sources: ['gg23'] },
      ],
      check: [
        { id: 'c9.3-1', kind: 'short', lesson: 2, prompt: 'Give two reasons to be cautious about the TGfU decision-making result.', answer: 'Any two: only 5 studies; I² of 98%; an implausibly large effect size; several studies not randomised; mixed sports; implementation may matter more than method.', explain: 'A positive direction, but weak and noisy evidence.' },
      ],
      coachIt: 'Replace one technical drill this week with a game that forces the same skill. Write down what changed in effort and decisions.',
    },
    {
      title: 'Making drills competitive',
      objective: 'Add scoring and accountability without turning practice into lines and lectures.',
      read: [{ source: 'huber-week', note: 'strategies 4 and 5' }],
      ideas: [
        { text: 'Score every drill and track wins on a chart: "what gets scored, gets improved." Simple rules work, such as three in a row equals one point.', label: 'convention', sources: ['huber-week'] },
        { text: 'Cut lines, laps and lectures: three or fewer players per hoop, ball warm-ups instead of laps, coaching stops under 15 seconds, a ball for every player where possible.', label: 'convention', sources: ['huber-week'] },
        { text: 'Huber offers no study for these numbers; they are experienced-coach guidance. They line up with the research on touches in smaller groups.', label: 'convention', sources: ['huber-week', 'li25'] },
      ],
      check: [
        { id: 'c9.4-1', kind: 'mc', lesson: 3, prompt: 'Huber\'s limit on coaching stops?', options: ['Under 15 seconds', 'Under 2 minutes', 'No limit'], answer: 0, explain: 'Short stops keep reps high.' },
      ],
    },
  ],
  test: [
    { id: 't9-1', kind: 'mc', lesson: 0, prompt: 'Which drill type fits a skill players have never done before?', options: ['Technical repetition first, then add defense and decisions', 'Full 5v5 scrimmage', 'Only constraints-led games'], answer: 0, explain: 'Start isolated for brand-new movements, then add the game.', sources: ['huber-cla2'] },
    { id: 't9-2', kind: 'mc', lesson: 0, prompt: '3v3, no dribbling allowed. Which type?', options: ['Technical', 'Constraints-led small-sided game', 'Conditioning'], answer: 1, explain: 'A game shaped by a rule to bring out passing and cutting.', sources: ['huber-cla2'] },
    { id: 't9-3', kind: 'mc', lesson: 0, prompt: 'Is "competitive" a drill type?', options: ['Yes, the most important one', 'No, it is a scoring layer you add to any type', 'Only for scrimmages'], answer: 1, explain: 'Scoring can be added to technical, small-sided or game-based drills.', sources: ['huber-week'] },
    { id: 't9-4', kind: 'mc', lesson: 1, prompt: 'In the 2025 meta-analysis, 1v1 and 2v2 versus 3v3 and 4v4 produced...', options: ['Lower heart rates, fewer passes', 'Higher heart rates, more passes and shots', 'No differences'], answer: 1, explain: 'Extreme formats were harder and touch-heavier.', sources: ['li25'] },
    { id: 't9-5', kind: 'mc', lesson: 1, prompt: 'Half court versus full court small-sided games (Klusemann et al.)?', options: ['About 20% more technical actions in half court', 'Full court had more', 'No difference'], answer: 0, explain: 'Smaller space, more actions.', sources: ['klus12b'] },
    { id: 't9-6', kind: 'short', lesson: 1, prompt: 'Why not run 1v1 and 2v2 all practice?', answer: 'They give touches and effort but leave out reads that need more players: help, rotation, spacing, skip passes.', explain: 'Volume versus realism.', sources: ['li25', 'klus12b'] },
    { id: 't9-7', kind: 'mc', lesson: 2, prompt: 'What did the TGfU meta-analysis find for skill execution?', options: ['Large benefit', 'No significant difference', 'Harm'], answer: 1, explain: 'Decision making favoured TGfU; skill execution did not differ.', sources: ['gg23'] },
    { id: 't9-8', kind: 'mc', lesson: 2, prompt: 'An I² of 98% means...', options: ['The studies agree closely', 'The studies vary hugely, so the pooled number is shaky', '98% of players improved'], answer: 1, explain: 'Extreme heterogeneity: treat the average with caution.', sources: ['gg23'] },
    { id: 't9-9', kind: 'mc', lesson: 2, prompt: 'What might matter more than the method, according to the TGfU authors?', options: ['How the instructor implements it', 'The ball brand', 'Practice length'], answer: 0, explain: 'Implementation by the instructor.', sources: ['gg23'] },
    { id: 't9-10', kind: 'mc', lesson: 3, prompt: 'Huber\'s maximum players per hoop in a line?', options: ['Three', 'Six', 'Ten'], answer: 0, explain: 'Three or fewer per hoop.', sources: ['huber-week'] },
    { id: 't9-11', kind: 'short', lesson: 3, prompt: 'Turn a plain shooting drill into a competitive one.', answer: 'Add a score and a stake, for example teams race to 10 makes, three in a row counts a bonus point, results go on the win chart.', explain: 'What gets scored gets improved.', sources: ['huber-week'] },
    { id: 't9-12', kind: 'mc', lesson: 3, prompt: 'How strong is the evidence for Huber\'s numbers (15-second stops, 3 per hoop)?', options: ['Tested in trials', 'Experienced-coach guidance, consistent with touch research', 'None, they are random'], answer: 1, explain: 'Convention, aligned with small-group research.', sources: ['huber-week', 'li25'] },
  ],
}
