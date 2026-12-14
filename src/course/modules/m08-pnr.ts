import type { Module } from '../types'

const OPENED = '2026-12-14'

export const m08: Module = {
  id: 'pnr',
  number: 8,
  title: 'The pick-and-roll, read from both sides',
  region: 'offense',
  tier: 'basics',
  minutes: 75,
  prereqs: ['defense-basics', 'spacing'],
  passMark: 0.8,
  goal: 'Teach a legal, effective ball screen from both the screener\'s and handler\'s side, name the five main defensive coverages and what each gives up, and read them on The Floor.',
  sources: [
    { id: 'fiba26-pnr', author: 'FIBA', year: '2026', title: 'Official basketball rules 2026 (v1.0), Article 33 (screening)', url: 'https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2026-v1-0.pdf', opened: OPENED, kind: 'rules' },
    { id: 'haefner-pnr', author: 'Haefner, J.', year: 'n.d.', title: 'Executing the basketball pick and roll', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/fundamentals/pick-and-roll', opened: OPENED },
    { id: 'bfc-pnr', author: 'Basketball for Coaches', year: 'n.d.', title: 'Pick and roll for basketball (offensive guide)', url: 'https://www.basketballforcoaches.com/pick-and-roll/', opened: OPENED },
    { id: 'bb-cov', author: 'Breakthrough Basketball', year: 'n.d.', title: 'How to defend and shut down the pick and roll: 4 types of coverages', url: 'https://www.breakthroughbasketball.com/fundamentals/defending-pick-and-roll-coverages', opened: OPENED },
    { id: 'logalbo', author: 'Haefner, J.', year: 'n.d.', title: 'Ball screen defense: Ice, drop, and switch (Nick LoGalbo\'s coverages)', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/defense/3-ball-screen-logalbo', opened: OPENED },
    { id: 'amatria25', author: 'Amatria, M., Iván-Baragaño, I., Losada, J. L., & Maneiro, R.', year: '2025', title: 'Analysis of the use, effectiveness, and efficiency of the pick and roll in elite women\'s basketball', publisher: 'Frontiers in Sports and Active Living', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12078336/', opened: OPENED, kind: 'research' },
  ],
  lessons: [
    {
      title: 'The screener and the legal screen',
      objective: 'Teach a screen that is legal, solid and sets up the roll, pop or slip.',
      read: [{ source: 'fiba26-pnr', note: 'Article 33, legal and illegal screening' }, { source: 'bfc-pnr', note: 'the screener section' }, { source: 'haefner-pnr', note: 'the screener section' }],
      ideas: [
        { text: 'A legal screen: the screener is stationary inside their own cylinder and has both feet on the floor at contact.', label: 'rule', sources: ['fiba26-pnr'] },
        { text: 'Screening a stationary opponent from outside their field of vision, the screener must allow one normal step toward the screen. For a moving opponent, time and distance apply: never less than one and never more than two normal steps.', label: 'rule', sources: ['fiba26-pnr'] },
        { text: 'Sprint to the spot, be big (feet wide, knees bent), make contact. Set it on the on-ball defender\'s back hip, with the screener\'s back toward the corner of the court so the defender cannot slip under.', label: 'convention', sources: ['bfc-pnr', 'haefner-pnr'] },
        { text: '"I see far too many players set weak screens as they\'re too focused on rolling quickly." Screen first, then roll.', label: 'convention', sources: ['bfc-pnr'] },
        { text: 'Roll when the defense switches or hedges; pop if you can shoot and the defense sinks; slip early when your defender cheats high.', label: 'convention', sources: ['haefner-pnr'] },
      ],
      check: [
        { id: 'c8.1-1', kind: 'mc', lesson: 0, prompt: 'Under FIBA rules, which makes a screen illegal?', options: ['Screener stationary with both feet down', 'Screener still moving at contact', 'Screener with arms close to the body'], answer: 1, explain: 'A legal screener is stationary inside their cylinder with both feet on the floor.' },
      ],
    },
    {
      title: 'The ball handler',
      objective: 'Teach the handler to set up the screen, use it, and read the first defender.',
      read: [{ source: 'haefner-pnr', note: 'the ball-handler section' }, { source: 'bfc-pnr', note: 'the reads' }],
      ideas: [
        { text: '"It\'s better to be late than early when coming off of screens." Most illegal screens come from an impatient dribbler attacking before the screener is set.', label: 'convention', sources: ['haefner-pnr', 'bfc-pnr'] },
        { text: 'Set it up: jab or fake away so the defender plays you honestly, then come off shoulder to shoulder so there is no gap to fight through.', label: 'convention', sources: ['haefner-pnr', 'bfc-pnr'] },
        { text: 'Take at least two dribbles off the screen with your head up, to make the defense commit and see the help.', label: 'convention', sources: ['haefner-pnr', 'bfc-pnr'] },
        { text: 'First reads: defender goes under, shoot; defender cheats over early, turn it down and go the other way; big hedges hard, back out, split, or hit the roller; switch, attack the mismatch.', label: 'convention', sources: ['bfc-pnr', 'haefner-pnr'] },
      ],
      check: [
        { id: 'c8.2-1', kind: 'mc', lesson: 1, prompt: 'The handler\'s defender jumps over the top of the screen before it is set. The read?', options: ['Use the screen anyway', 'Turn it down and attack the other way', 'Pass to the corner'], answer: 1, explain: 'If the defender cheats, reject the screen.' },
      ],
      coachIt: 'Run 2-on-2 ball screens and call a foul on every early attack. Count how many screens are legal by the end.',
    },
    {
      title: 'The defensive coverages',
      objective: 'Name the five main coverages, where the two defenders go, and what each gives up.',
      read: [{ source: 'bb-cov' }, { source: 'logalbo' }],
      ideas: [
        { text: 'Drop: on-ball defender goes over the top; the big stays back and keeps the ball out of the paint until the guard recovers. LoGalbo uses it only on middle-of-the-floor screens. It concedes the pull-up.', label: 'convention', sources: ['logalbo'] },
        { text: 'Hedge and recover: the big steps out to slow the ball, then recovers to the screener. No gap between hedger and screener, or the handler splits it. Needs mobile bigs.', label: 'convention', sources: ['bb-cov'] },
        { text: 'Switch: the two defenders trade players. Best between two guards or two bigs; risky between a point guard and a centre. The defender switching stays level with the screener.', label: 'convention', sources: ['bb-cov', 'logalbo'] },
        { text: 'Blitz: both defenders trap the ball off the screen, preferably toward the sideline. The other three must rotate well, or the screener rolls free.', label: 'convention', sources: ['bb-cov'] },
        { text: 'Ice: on a side ball screen, call "Ice", the on-ball defender takes the high hip and forces the ball toward the sideline and away from the screen, and the big drops to wall off the drive. It usually concedes a long two.', label: 'convention', sources: ['bb-cov', 'logalbo'] },
      ],
      scenes: [
        { title: 'Horns ball screen, drop coverage', caption: 'Run it. The big sits back between ball and rim; watch what that leaves open as the guard turns the corner.', floor: { set: 'horns', scheme: 'man', coverage: 'drop' } },
        { title: 'Same action, hard hedge', caption: 'Now the big steps up to redirect the ball, then has to recover. Watch who tags the roller.', floor: { set: 'horns', scheme: 'man', coverage: 'hedge' } },
        { title: 'Side ball screen, Ice', caption: 'The on-ball defender jumps to the high side and the ball is pushed toward the baseline. The sideline acts as a sixth defender.', floor: { set: 'side', scheme: 'man', coverage: 'ice' } },
      ],
      check: [
        { id: 'c8.3-1', kind: 'mc', lesson: 2, prompt: 'Which coverage is built for a ball screen on the side of the floor?', options: ['Drop', 'Ice', 'Switch'], answer: 1, explain: 'Ice keeps a side ball screen out of the middle.' },
        { id: 'c8.3-2', kind: 'place', lesson: 2, prompt: 'Horns, ball screen going right, drop coverage. Place X5, the screener\'s defender.', floor: { set: 'horns', scheme: 'man', coverage: 'drop', beat: 1 }, hide: 4, tolerance: 1.5, explain: 'In drop, the big sits back between the ball and the rim rather than stepping up to the screen.' },
      ],
    },
    {
      title: 'What the elite game shows',
      objective: 'Use one study of elite play to decide what to emphasise when teaching the pick-and-roll.',
      read: [{ source: 'amatria25', note: 'abstract and discussion' }],
      ideas: [
        { text: 'Amatria et al. (2025) coded 298 pick-and-rolls from the 2021–22 Women\'s EuroLeague Final Four. About 72% ended in a shot.', label: 'research', sources: ['amatria25'] },
        { text: 'Shots by the two screen players were more successful after one pass than none (about 57% vs 33%). A pass to the screener worked better than a pass to a third player (about 42% vs 25%).', label: 'research', sources: ['amatria25'] },
        { text: 'The authors conclude effectiveness is highest when the screen players finish the action, and falls as time and distance from the screen grow.', label: 'research', sources: ['amatria25'] },
        { text: 'Limits: four games, one elite women\'s competition. Treat it as support for teaching the pass to the roller, not as a law for high school play.', label: 'contested', sources: ['amatria25'] },
      ],
      check: [
        { id: 'c8.4-1', kind: 'mc', lesson: 3, prompt: 'In Amatria et al. (2025), which pass led to more successful shots?', options: ['To the screener', 'To a third player', 'No difference'], answer: 0, explain: 'About 42% vs 25%.' },
      ],
    },
  ],
  test: [
    { id: 't8-1', kind: 'mc', lesson: 0, prompt: 'Screening a stationary player who cannot see you, how much room must you give (FIBA)?', options: ['None', 'One normal step', 'Three steps'], answer: 1, explain: 'Allow one normal step toward the screen without contact.', sources: ['fiba26-pnr'] },
    { id: 't8-2', kind: 'mc', lesson: 0, prompt: 'Where does Basketball for Coaches say to set the screen?', options: ['On the defender\'s chest', 'On the on-ball defender\'s back hip, back toward the corner', 'A step away from the defender'], answer: 1, explain: 'Back hip, so the defender cannot slip under.', sources: ['bfc-pnr'] },
    { id: 't8-3', kind: 'mc', lesson: 0, prompt: 'The screener\'s defender cheats high early to hedge. Best screener option?', options: ['Pop', 'Slip to the rim', 'Hold the screen longer'], answer: 1, explain: 'Slip when your defender cheats high (Haefner).', sources: ['haefner-pnr'] },
    { id: 't8-4', kind: 'short', lesson: 1, prompt: 'Your guards keep drawing moving-screen fouls on their bigs. What do you teach the guards?', answer: 'Wait for the screener to be set: it\'s better to be late than early. Set up the defender with a jab, then come off shoulder to shoulder.', explain: 'Impatient dribblers cause most illegal screens.', sources: ['haefner-pnr', 'bfc-pnr'] },
    { id: 't8-5', kind: 'mc', lesson: 1, prompt: 'The on-ball defender goes under the screen. The handler\'s read?', options: ['Shoot the open jumper', 'Back out', 'Turn it down'], answer: 0, explain: 'Under the screen leaves the shot (Basketball for Coaches).', sources: ['bfc-pnr'] },
    { id: 't8-6', kind: 'mc', lesson: 1, prompt: 'Why take at least two dribbles off the screen?', options: ['To force the defense to commit and see the help', 'To use up clock', 'It is a rule'], answer: 0, explain: 'Two dribbles create indecision and reveal the help.', sources: ['haefner-pnr', 'bfc-pnr'] },
    { id: 't8-7', kind: 'mc', lesson: 2, prompt: 'Which coverage concedes the pull-up jumper to protect the paint?', options: ['Drop', 'Blitz', 'Hedge'], answer: 0, explain: 'The big sits back; the space is above the screen.', sources: ['logalbo'] },
    { id: 't8-8', kind: 'mc', lesson: 2, prompt: 'When is switching riskiest?', options: ['Two guards', 'Point guard and centre', 'Two bigs'], answer: 1, explain: 'It creates a big mismatch both ways.', sources: ['bb-cov'] },
    { id: 't8-9', kind: 'mc', lesson: 2, prompt: 'In a blitz, what must happen behind the trap?', options: ['Nothing, the trap wins', 'Sound help-side rotation, or the screener rolls free', 'All three go to the corners'], answer: 1, explain: 'Weak help is the blitz\'s main weakness.', sources: ['bb-cov'] },
    { id: 't8-10', kind: 'place', lesson: 2, prompt: 'Horns, ball screen going right, hard hedge. Place X5, the screener\'s defender.', floor: { set: 'horns', scheme: 'man', coverage: 'hedge', beat: 1 }, hide: 4, tolerance: 1.5, explain: 'In a hedge, the big steps up above the screen into the ball handler\'s path, then recovers.', sources: ['bb-cov'] },
    { id: 't8-11', kind: 'short', lesson: 2, prompt: 'Describe Ice: what does each of the two defenders do?', answer: 'On-ball defender takes the high side and forces the ball toward the sideline, away from the screen; the screener\'s defender drops into the lane to wall off the drive, then both recover.', explain: 'Breakthrough and LoGalbo descriptions.', sources: ['bb-cov', 'logalbo'] },
    { id: 't8-12', kind: 'mc', lesson: 3, prompt: 'What did Amatria et al. (2025) conclude about pick-and-roll effectiveness?', options: ['Highest when the screen players finish it', 'Highest after three or more passes', 'Unrelated to who shoots'], answer: 0, explain: 'It falls as time and distance from the screen grow.', sources: ['amatria25'] },
  ],
}
