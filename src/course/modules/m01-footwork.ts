import type { Module } from '../types'

const OPENED = '2026-12-14'

export const m01: Module = {
  id: 'footwork',
  number: 1,
  title: 'Footwork foundations',
  region: 'fundamentals',
  tier: 'basics',
  minutes: 75,
  prereqs: [],
  passMark: 0.8,
  goal: 'Teach, correct, and rule on a player\'s stance, stops and pivots, and know the first moves from the triple threat. USA Basketball lists footwork and body control first among the core skills to stress.',
  sources: [
    { id: 'bb-jumpstop', author: 'Breakthrough Basketball', year: 'n.d.', title: 'How to quickly improve your players\' balance, footwork, and overall basketball skills', url: 'https://www.breakthroughbasketball.com/drills/jumpstops', opened: OPENED },
    { id: 'huber', author: 'Huber, J.', year: 'n.d.', title: '7 elite basketball footwork drills for youth and high school', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/drills/best-footwork-drills', opened: OPENED },
    { id: 'jrnba-curr', author: 'Jr. NBA', year: 'n.d.', title: 'Jr. NBA instructional curriculum', url: 'https://jr.nba.com/jr-nba-instructional-curriculum', opened: OPENED, kind: 'federation' },
    { id: 'jrnba-pivot', author: 'Jr. NBA', year: 'n.d.', title: 'Pivot foot', url: 'https://jr.nba.com/pivot-foot', opened: OPENED, kind: 'federation' },
    { id: 'sloan', author: 'Sloan, T.', year: '2026', title: 'Pivot foot recognition is key to calling traveling correctly', publisher: 'Referee', url: 'https://www.referee.com/pivot-foot-key-calling-traveling-correctly/', opened: OPENED },
    { id: 'usab', author: 'USA Basketball', year: '2020', title: 'USA Basketball: Fundamental coaching principles', publisher: 'PHE America', url: 'https://www.pheamerica.org/?p=4749', opened: OPENED, kind: 'federation' },
    { id: 'wootten', author: 'Wootten, M., & Wootten, J.', year: 'n.d.', title: 'Stationary moves are a key offensive skill (excerpt from Coaching Basketball Successfully, 3rd ed.)', publisher: 'Human Kinetics', url: 'https://us.humankinetics.com/blogs/excerpt/stationary-moves-are-a-key-offensive-skill', opened: OPENED, kind: 'book' },
  ],
  lessons: [
    {
      title: 'Stance and the triple threat',
      objective: 'Describe a balanced stance and the triple-threat position, and spot when a player is out of it.',
      read: [{ source: 'bb-jumpstop', note: 'the coaching points under the drill' }, { source: 'wootten', note: 'the opening paragraphs' }],
      ideas: [
        { text: 'Balance first: knees bent, hips down, feet "a little wider than hip width".', label: 'convention', sources: ['bb-jumpstop'] },
        { text: 'Triple threat means the player can shoot, pass or drive from the catch, so the defender has to respect all three. Every stationary move starts here.', label: 'convention', sources: ['wootten'] },
        { text: 'A player who stands up straight has lost the threat. Stay low, eyes up.', label: 'convention', sources: ['bb-jumpstop'] },
      ],
      check: [
        { id: 'c1-1', kind: 'short', lesson: 0, prompt: 'Name the three threats.', answer: 'Shoot, pass, drive.', explain: 'From the catch, all three must be possible, so the defender cannot take one away for free.' },
        { id: 'c1-2', kind: 'mc', lesson: 0, prompt: 'Which cue matches a balanced stance?', options: ['Feet together, tall posture', 'Knees bent, feet a little wider than hip width', 'Weight on the heels'], answer: 1, explain: 'Breakthrough Basketball\'s cue: knees bent, feet a little wider than hip width.' },
      ],
    },
    {
      title: 'Stopping: stride stop and jump stop',
      objective: 'Teach both stops and tell them apart by ear.',
      read: [{ source: 'huber', note: 'drill 1, "2 Feet Finishing"' }],
      ideas: [
        { text: 'A stride stop lands one foot, then the other, so it sounds like two steps. A jump stop (quick stop) lands both feet together, so it sounds like one.', label: 'convention', sources: ['huber'] },
        { text: 'A stop is only useful if the player is balanced afterwards. Huber\'s cue for a stop under pressure: "Stop on two, find stillness."', label: 'convention', sources: ['huber'] },
        { text: 'Which foot can then be the pivot depends on the stop. That is a rule question, covered in the next lesson.', label: 'rule', sources: ['sloan'] },
      ],
      check: [
        { id: 'c2-1', kind: 'mc', lesson: 1, prompt: 'You hear one sound as a player stops. Which stop?', options: ['Stride stop', 'Jump stop'], answer: 1, explain: 'Both feet land together in a jump stop: one sound.' },
      ],
    },
    {
      title: 'The pivot foot and travelling',
      objective: 'Make the correct call on pivot-foot plays under high school (NFHS) rules.',
      read: [{ source: 'sloan' }, { source: 'jrnba-pivot' }],
      note: 'This corrects a card in the first app version, which said a jump stop always lets a player pivot on either foot. That is only true when both feet land at once after catching the ball in the air.',
      ideas: [
        { text: 'The pivot foot stays on the floor while the player holds the ball, until a pass, shot or dribble. Moving it is travelling.', label: 'rule', sources: ['jrnba-pivot'] },
        { text: 'Stationary catch: either foot can become the pivot. Catch while moving: the first foot to land is the pivot. Both feet land at once: either foot can be the pivot.', label: 'rule', sources: ['sloan'] },
        { text: 'Lifting the pivot is not travelling by itself. To start a dribble, the ball must leave the hand before the pivot lifts. A player may lift it to pass or shoot, but may not put it back down still holding the ball.', label: 'rule', sources: ['sloan'] },
        { text: 'A jump stop is legal only from one foot to two. After it, neither foot can be the pivot: the player can pass or shoot, but cannot pivot.', label: 'rule', sources: ['sloan'] },
      ],
      check: [
        { id: 'c3-1', kind: 'mc', lesson: 2, prompt: 'A player gathers the ball, jumps off the left foot and lands on both feet. Can they pivot?', options: ['Yes, on either foot', 'Yes, only on the left foot', 'No, they must pass or shoot'], answer: 2, explain: 'After a one-to-two-foot jump stop, neither foot can be the pivot (Sloan, 2026).' },
        { id: 'c3-2', kind: 'mc', lesson: 2, prompt: 'A player lifts the pivot foot, then starts a dribble.', options: ['Legal', 'Travelling'], answer: 1, explain: 'The ball must leave the hand before the pivot foot lifts.' },
      ],
    },
    {
      title: 'Front and reverse pivots',
      objective: 'Teach both pivots and know when each one helps.',
      read: [{ source: 'huber', note: 'drills 2 and 4, "Line Drills" and "1v1 Face Up"' }, { source: 'bb-jumpstop', note: 'the progressions' }],
      ideas: [
        { text: 'A front pivot steps the free foot forward to face the basket or a target. A reverse pivot swings the body backward, away from pressure.', label: 'convention', sources: ['huber'] },
        { text: 'Pivot on both feet, forward and reverse, staying low in triple threat while pivoting.', label: 'convention', sources: ['huber', 'bb-jumpstop'] },
        { text: 'After picking up the dribble under pressure, pivoting keeps the ball safe until a pass is there.', label: 'convention', sources: ['huber'] },
      ],
      check: [
        { id: 'c4-1', kind: 'mc', lesson: 3, prompt: 'Your guard picks up the dribble and a defender crowds from the front. Which pivot protects the ball?', options: ['Front pivot toward the defender', 'Reverse pivot away from the defender'], answer: 1, explain: 'Swinging away puts the body between the defender and the ball.' },
      ],
    },
    {
      title: 'First moves from the triple threat',
      objective: 'Teach the jab step and the moves that read the defender\'s reaction to it.',
      read: [{ source: 'wootten' }],
      ideas: [
        { text: 'The jab step is short, about 6 inches (15 cm), to make the defense react. A long jab forces a reset and lets the defender recover.', label: 'convention', sources: ['wootten'] },
        { text: 'No reaction: take a longer step with the same foot, get head and shoulders past, attack with one dribble.', label: 'convention', sources: ['wootten'] },
        { text: 'Defender slides toward the jab: cross the same foot over and attack in a straight line. Defender backs off: shoot if in range.', label: 'convention', sources: ['wootten'] },
        { text: 'Use as few dribbles as possible and keep the head up to see help and teammates.', label: 'convention', sources: ['wootten'] },
      ],
      check: [
        { id: 'c5-1', kind: 'mc', lesson: 4, prompt: 'You jab and the defender steps back. What is the read?', options: ['Crossover step', 'Shoot the jumper if in range', 'Jab again, longer'], answer: 1, explain: 'A retreating defender gives space for the shot (Wootten & Wootten).' },
      ],
    },
    {
      title: 'Teaching footwork so it transfers',
      objective: 'Turn the first five lessons into drills that build decisions, not only reps.',
      read: [{ source: 'jrnba-curr', note: 'the curriculum updates' }, { source: 'bb-jumpstop', note: 'the progressions' }],
      ideas: [
        { text: 'The Jr. NBA curriculum moved toward skill-building games, small-sided play (1v1 to 3v3), random rather than stationary starts, drills that scale easier or harder, and decision-making.', label: 'convention', sources: ['jrnba-curr'] },
        { text: 'Breakthrough\'s jump stop drill builds the same way: add pivots, then a dribble, then random whistle timing, then called-out pivots.', label: 'convention', sources: ['bb-jumpstop'] },
        { text: 'This lines up with the learning-science finding that mixed, game-like practice tends to hold up better than repeating one movement. Module 2 covers that research.', label: 'research', sources: [] },
      ],
      check: [
        { id: 'c6-1', kind: 'short', lesson: 5, prompt: 'Name two ways to make a stationary pivot drill more game-like.', answer: 'Any two of: random starts or whistle timing, add a defender or make it 1v1, add a read or decision, scale it easier or harder, keep score.', explain: 'Each adds the uncertainty and pressure of a game.' },
      ],
      coachIt: 'Run a jump stop and pivot drill with random whistle timing for 8 minutes. Log what broke down first.',
    },
  ],
  test: [
    { id: 't1-1', kind: 'mc', lesson: 0, prompt: 'In a balanced stance, how far apart should the feet be?', options: ['Touching', 'A little wider than hip width', 'As wide as possible', 'It does not matter if the knees are bent'], answer: 1, explain: '"A little wider than hip width" (Breakthrough Basketball).', sources: ['bb-jumpstop'] },
    { id: 't1-2', kind: 'short', lesson: 0, prompt: 'Name the three threats in the triple-threat position.', answer: 'Shoot, pass, drive.', explain: 'All three must be live from the catch.', sources: ['wootten'] },
    { id: 't1-3', kind: 'mc', lesson: 1, prompt: 'A player stops and you hear a single sound. Which stop was it?', options: ['Stride stop', 'Jump stop', 'Either'], answer: 1, explain: 'A stride stop sounds like two steps; a jump stop like one (Huber).', sources: ['huber'] },
    { id: 't1-4', kind: 'mc', lesson: 2, prompt: 'A player catches a pass standing still, lifts the right foot and steps with it. The left foot stays down.', options: ['Legal', 'Travelling'], answer: 0, explain: 'On a stationary catch either foot can become the pivot; here it is the left.', sources: ['sloan'] },
    { id: 't1-5', kind: 'mc', lesson: 2, prompt: 'A player catches on the move and lands left foot, then right foot. Which foot is the pivot?', options: ['Left', 'Right', 'Either'], answer: 0, explain: 'The first foot down is the pivot.', sources: ['sloan'] },
    { id: 't1-6', kind: 'mc', lesson: 2, prompt: 'A stationary player lifts the pivot foot, then starts a dribble.', options: ['Legal', 'Travelling'], answer: 1, explain: 'The ball must leave the hand before the pivot lifts to start a dribble.', sources: ['sloan'] },
    { id: 't1-7', kind: 'mc', lesson: 2, prompt: 'A stationary player lifts the pivot foot and passes before it touches down again.', options: ['Legal', 'Travelling'], answer: 0, explain: 'Lifting the pivot is allowed if the pass or shot comes before it returns to the floor.', sources: ['sloan'] },
    { id: 't1-8', kind: 'mc', lesson: 2, prompt: 'A player gathers the dribble, jumps off one foot, lands on both feet at once, then pivots.', options: ['Legal', 'Travelling'], answer: 1, explain: 'After a one-to-two-foot jump stop, neither foot can be the pivot.', sources: ['sloan'] },
    { id: 't1-9', kind: 'short', lesson: 3, prompt: 'Your guard picks up the dribble and the defender pressures from the front. Which pivot keeps the ball safest, and why?', answer: 'A reverse pivot, turning away so the body is between the defender and the ball.', explain: 'Full credit needs both the pivot and the reason.', sources: ['huber'] },
    { id: 't1-10', kind: 'mc', lesson: 4, prompt: 'About how long should a jab step be?', options: ['6 inches (15 cm)', '18 inches', 'As long as possible', 'Length does not matter'], answer: 0, explain: 'Short, about 6 inches, so the player stays balanced and does not have to reset.', sources: ['wootten'] },
    { id: 't1-11', kind: 'mc', lesson: 4, prompt: 'Your player jabs and the defender slides toward the jab foot. What is the move?', options: ['Jab again', 'Crossover step with the same foot, attack in a straight line', 'Pass'], answer: 1, explain: 'Cross the same foot over, past the defender\'s foot, ball low (Wootten & Wootten).', sources: ['wootten'] },
    { id: 't1-12', kind: 'short', lesson: 5, prompt: 'Give two changes that make a stationary pivot drill more game-like.', answer: 'Any two of: random starts or whistle timing, a defender or 1v1, a read to make, scaling difficulty, keeping score.', explain: 'From the Jr. NBA curriculum updates and Breakthrough\'s progressions.', sources: ['jrnba-curr', 'bb-jumpstop'] },
  ],
}
