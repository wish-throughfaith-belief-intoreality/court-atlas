import type { Module } from '../types'

const OPENED = '2026-12-14'

export const m05: Module = {
  id: 'handling',
  number: 5,
  title: 'Ball handling and finishing',
  region: 'fundamentals',
  tier: 'basics',
  minutes: 60,
  prereqs: ['footwork'],
  passMark: 0.8,
  goal: 'Teach handling that holds up against a defender (pace, protection, a move and a counter) and a layup progression that goes from no ball to finishing through a chaser.',
  sources: [
    { id: 'jrnba-dribble', author: 'Jr. NBA', year: 'n.d.', title: 'Dribbling', url: 'https://jr.nba.com/dribbling', opened: OPENED, kind: 'federation' },
    { id: 'haefner-handle', author: 'Haefner, J.', year: 'n.d.', title: '5 things you need to know to be a good ball handler', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/fundamentals/everything-good-ball-handler', opened: OPENED },
    { id: 'huber-layup', author: 'Huber, J.', year: 'n.d.', title: 'Tired of missed layups? Teach young players the right way with these youth finishing drills', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/coaching/layup-drill-progression', opened: OPENED },
    { id: 'kelbick-layup', author: 'Kelbick, D.', year: 'n.d.', title: 'Basic lay-ups', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/fundamentals/layups', opened: OPENED },
    { id: 'bb-rip', author: 'Breakthrough Basketball', year: 'n.d.', title: 'A lay up tip that every youth & NBA player needs (video by J. Huber, with coach comments)', url: 'https://www.breakthroughbasketball.com/training/finish-every-player', opened: OPENED },
    { id: 'bb-sameleg', author: 'Breakthrough Basketball', year: 'n.d.', title: 'Get fewer blocked shots with this lay up tip (and drill progressions)', url: 'https://www.breakthroughbasketball.com/fundamentals/kyrie-same-leg', opened: OPENED },
  ],
  lessons: [
    {
      title: 'Feel first, then functional',
      objective: 'Split handling time between feel drills and game-like handling, and know which should dominate.',
      read: [{ source: 'haefner-handle', note: 'point 1' }],
      ideas: [
        { text: 'Feel for the ball comes from stationary and slow drills (Maravich series, one and two balls). Haefner keeps this to about 5–6 minutes a practice.', label: 'convention', sources: ['haefner-handle'] },
        { text: '"The majority of your ball handling should be functional", meaning it looks like the game: moving, against pressure, ending in a pass or shot.', label: 'convention', sources: ['haefner-handle'] },
        { text: 'Link to Module 2: stationary drills can look impressive while transferring little. That is an inference from the learning-versus-performance research, not a handling study.', label: 'research', sources: ['haefner-handle'] },
      ],
      check: [
        { id: 'c5.1-1', kind: 'mc', lesson: 0, prompt: 'Roughly how much practice time does Haefner give stationary feel drills?', options: ['5–6 minutes', '20–30 minutes', 'None'], answer: 0, explain: 'Short daily feel work; most handling should be functional.' },
      ],
    },
    {
      title: 'Pace, eyes and the back-up dribble',
      objective: 'Teach speed changes and ball protection that beat a set defender.',
      read: [{ source: 'haefner-handle', note: 'points 2–4' }],
      ideas: [
        { text: 'Dribble at any speed with either hand, eyes up, from a walk to a sprint.', label: 'convention', sources: ['haefner-handle'] },
        { text: 'The NBA\'s youth curriculum gives the base cues: "Keep your head up and your eyes on the game," fingertips not palm, bounce no higher than the waist, and shield the ball with your body and off arm.', label: 'convention', sources: ['jrnba-dribble'] },
        { text: 'Change of pace beats defenders: walk, slow, medium, fast, full. The defender has to guess your speed as well as your direction.', label: 'convention', sources: ['haefner-handle'] },
        { text: 'The back-up dribble gets a handler out of pressure while protecting the ball. Drill it with a sprint, hockey stop, and a few shuffle steps backward.', label: 'convention', sources: ['haefner-handle'] },
      ],
      check: [
        { id: 'c5.2-1', kind: 'short', lesson: 1, prompt: 'Your guard is trapped near the sideline. Which dribble from this lesson helps, and why?', answer: 'The back-up dribble: retreat a few steps while protecting the ball to create space and see the floor.', explain: 'Haefner\'s point 4.' },
      ],
    },
    {
      title: 'A move and a counter',
      objective: 'Build each handler a go-to move plus a counter for when defenders adjust.',
      read: [{ source: 'haefner-handle', note: 'point 5' }],
      ideas: [
        { text: 'Every handler needs a primary move and a counter. Haefner prefers the crossover as the primary and the inside-out as its counter; a hesitation into a crossover is another pairing.', label: 'convention', sources: ['haefner-handle'] },
        { text: '"If you perfect a go-to move that\'s very difficult to stop, good defenders will adjust to stop it." The counter punishes the adjustment.', label: 'convention', sources: ['haefner-handle'] },
        { text: 'Which move is "best" is a matter of preference and the player\'s body; the principle (move plus counter) matters more than the menu.', label: 'contested', sources: ['haefner-handle'] },
      ],
      check: [
        { id: 'c5.3-1', kind: 'mc', lesson: 2, prompt: 'A defender starts overplaying your guard\'s crossover. What does this lesson say they need?', options: ['A faster crossover', 'A counter move, like the inside-out', 'To stop dribbling'], answer: 1, explain: 'The counter beats the defender\'s adjustment.' },
      ],
      coachIt: 'Ask two guards to name their go-to move and their counter. If they cannot name a counter, build one this week.',
    },
    {
      title: 'Teaching the layup',
      objective: 'Run a three-step layup progression and fix the common footwork and ball-protection faults.',
      read: [{ source: 'huber-layup' }, { source: 'kelbick-layup' }, { source: 'bb-rip' }],
      ideas: [
        { text: 'Right-hand layup: plant the left foot and drive the right knee up. Left side mirrors it. Start without a ball, circling the paint, so players can think only about their feet.', label: 'convention', sources: ['huber-layup', 'kelbick-layup'] },
        { text: 'Progression: circle layups with no ball, then 0-step layups from the block (inside foot steps, outside knee drives), then add one dribble at a time out to the arc, then 1v1 with a chaser.', label: 'convention', sources: ['huber-layup'] },
        { text: 'Aim at the top corner of the square on the same side. "Jump high, don\'t jump forward."', label: 'convention', sources: ['huber-layup'] },
        { text: 'Add a defender only once layups are consistent; then shrink the chaser\'s head start as players improve.', label: 'convention', sources: ['huber-layup'] },
        { text: 'Protecting the ball from a defender on the inside hip: Huber teaches "rip the ball to the ear". A college coach in the comments argues for bringing it up through the outside hip instead. Same goal, different method.', label: 'contested', sources: ['bb-rip'] },
        { text: 'Same-leg and inside-hand finishes make players harder to block; some coaches teach the outside-foot, inside-hand finish early. Teach the standard layup first, then add these.', label: 'contested', sources: ['bb-sameleg'] },
      ],
      check: [
        { id: 'c5.4-1', kind: 'mc', lesson: 3, prompt: 'For a standard right-hand layup, which foot do players jump off?', options: ['Right', 'Left', 'Both'], answer: 1, explain: 'Plant left, drive the right knee up (Huber; Kelbick).' },
        { id: 'c5.4-2', kind: 'mc', lesson: 3, prompt: 'When does Huber add a defender to the layup progression?', options: ['From the first rep', 'Once players make layups consistently', 'Never'], answer: 1, explain: 'Defense comes after consistency, then the head start shrinks.' },
      ],
      coachIt: 'Run the 1v1 chaser drill with a big head start, then cut it by a step each round. Note the distance where finishes break down.',
    },
  ],
  test: [
    { id: 't5-1', kind: 'mc', lesson: 0, prompt: 'What does "functional" ball handling mean?', options: ['Two-ball stationary drills', 'Handling that simulates game situations', 'Dribbling with eyes closed'], answer: 1, explain: 'Game-like handling should be most of the work (Haefner).', sources: ['haefner-handle'] },
    { id: 't5-2', kind: 'short', lesson: 0, prompt: 'Why might a player who looks great in stationary drills still turn it over in games?', answer: 'Stationary performance does not guarantee transfer; games add movement, pressure and decisions that the drill lacked.', explain: 'Feel drills have a place, but functional handling should dominate.', sources: ['haefner-handle'] },
    { id: 't5-3', kind: 'mc', lesson: 1, prompt: 'Which skill makes a defender guess your speed as well as your direction?', options: ['Change of pace', 'The Maravich series', 'Pound dribbles'], answer: 0, explain: 'Walk, slow, medium, fast, full (Haefner).', sources: ['haefner-handle'] },
    { id: 't5-4', kind: 'mc', lesson: 1, prompt: 'The back-up dribble drill Haefner describes goes...', options: ['Sprint, hockey stop, shuffle back', 'Crossover, spin, layup', 'Stand still, pound, pass'], answer: 0, explain: 'Run forward, hockey stop, then shuffle backward a few steps.', sources: ['haefner-handle'] },
    { id: 't5-5', kind: 'mc', lesson: 2, prompt: 'Haefner\'s preferred primary move and counter?', options: ['Spin and behind-the-back', 'Crossover and inside-out', 'Hesitation and spin'], answer: 1, explain: 'Crossover primary, inside-out counter.', sources: ['haefner-handle'] },
    { id: 't5-6', kind: 'short', lesson: 2, prompt: 'Explain why a great go-to move is not enough on its own.', answer: 'Good defenders adjust to take it away; a counter beats that adjustment.', explain: 'Move plus counter.', sources: ['haefner-handle'] },
    { id: 't5-7', kind: 'mc', lesson: 3, prompt: 'Why does Huber start layups without a ball?', options: ['To save balls', 'So players can focus on their feet', 'To build hand strength'], answer: 1, explain: '"It\'s hard to focus on your feet and the ball at the same time."', sources: ['huber-layup'] },
    { id: 't5-8', kind: 'mc', lesson: 3, prompt: 'A player keeps floating under the rim on layups. Which cue fits?', options: ['Jump high, don\'t jump forward', 'Rip it to the ear', 'Eyes on the ball'], answer: 0, explain: 'Huber\'s cue for drifting forward.', sources: ['huber-layup'] },
    { id: 't5-9', kind: 'mc', lesson: 3, prompt: 'Where does Huber say to aim a right-hand layup?', options: ['Front of the rim', 'Upper right corner of the square', 'Centre of the backboard'], answer: 1, explain: 'Top corner of the square on the shooting side.', sources: ['huber-layup'] },
    { id: 't5-10', kind: 'mc', lesson: 3, prompt: 'In the 0-step layup, which foot steps and which knee drives?', options: ['Inside foot steps, outside knee drives', 'Outside foot steps, inside knee drives', 'Both feet jump together'], answer: 0, explain: 'Start in a lunge, inside foot steps and plants, outside knee drives up.', sources: ['huber-layup'] },
    { id: 't5-11', kind: 'short', lesson: 3, prompt: 'A defender is on your driver\'s inside hip and keeps swiping the ball. What are the two protection options from the sources?', answer: 'Rip the ball up to the ear (Huber), or bring it up through the outside hip (the coach in the comments). Both keep the ball away from the inside hip.', explain: 'Coaches disagree on the method; the goal is the same.', sources: ['bb-rip'] },
    { id: 't5-12', kind: 'mc', lesson: 3, prompt: 'How do you make the 1v1 chaser drill harder?', options: ['Give the defender less distance to make up', 'Give the offense a bigger head start', 'Remove the defender'], answer: 0, explain: 'Shrink the head start as players improve (Huber).', sources: ['huber-layup'] },
  ],
}
