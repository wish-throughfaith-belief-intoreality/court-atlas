import type { Module } from '../types'

const OPENED = '2026-12-14'

export const m06: Module = {
  id: 'passing',
  number: 6,
  title: 'Passing and catching',
  region: 'fundamentals',
  tier: 'basics',
  minutes: 55,
  prereqs: ['footwork'],
  passMark: 0.8,
  goal: 'Pick the right pass for the situation, teach passes that arrive "on time and on target", teach catching as its own skill, and design drills that give players many real passing decisions.',
  sources: [
    { id: 'bb-pass', author: 'Breakthrough Basketball', year: 'n.d.', title: 'Basketball passing fundamentals, drills, & tips', url: 'https://www.breakthroughbasketball.com/fundamentals/passing', opened: OPENED },
    { id: 'kn-pass', author: 'Krause, J. V., & Nelson, C.', year: 'n.d.', title: 'Principles of passing and catching (excerpt from Basketball skills & drills, 4th ed.)', publisher: 'Human Kinetics', url: 'https://us.humankinetics.com/blogs/excerpt/principles-of-passing-and-catching', opened: OPENED, kind: 'book' },
    { id: 'jrnba-pass', author: 'Jr. NBA', year: 'n.d.', title: 'Passing', url: 'https://jr.nba.com/passing', opened: OPENED, kind: 'federation' },
    { id: 'uga-pass', author: 'UGA PEDB Program', year: 'n.d.', title: 'Fundamentals: Passing', publisher: 'University of Georgia Open (CC BY 4.0)', url: 'https://open.online.uga.edu/basketball/chapter/2-fundamentals-passing/', opened: OPENED },
    { id: 'klus12', author: 'Klusemann, M. J., Pyne, D. B., Foster, C., & Drinkwater, E. J.', year: '2012', title: 'Optimising technical skills and physical loading in small-sided basketball games', publisher: 'Journal of Sports Sciences, 30(14), 1463–1471', url: 'https://core.ac.uk/download/357371684.pdf', opened: OPENED, kind: 'research' },
  ],
  lessons: [
    {
      title: 'The passes and when to use them',
      objective: 'Choose the right pass for the defender and the distance.',
      read: [{ source: 'bb-pass', note: 'the pass types' }, { source: 'jrnba-pass' }, { source: 'uga-pass' }],
      ideas: [
        { text: 'The two passes every player must master: the two-hand chest pass and the two-hand bounce pass. Pass with the fingers and fingertips, not the palms.', label: 'convention', sources: ['jrnba-pass'] },
        { text: 'Chest pass: aim at the receiver\'s chest; low-to-high or high-to-low passes are hard to catch. Follow through, thumbs turning down, for backspin.', label: 'convention', sources: ['bb-pass'] },
        { text: 'Bounce pass: hits the floor roughly two-thirds to three-quarters of the way and arrives at the waist. Useful when the defender\'s hands are up.', label: 'convention', sources: ['bb-pass', 'uga-pass'] },
        { text: 'Overhead pass: common as the outlet after a rebound; aim at the chin. Some coaches say not to take the ball behind the head.', label: 'convention', sources: ['bb-pass', 'uga-pass'] },
        { text: 'Wrap-around pass: step around the defender with the non-pivot foot and pass with the outside hand, often a bounce pass into the post. Flashy passes (behind the back) only after heavy practice.', label: 'convention', sources: ['bb-pass'] },
      ],
      check: [
        { id: 'c6.1-1', kind: 'mc', lesson: 0, prompt: 'The defender has both hands high. Which pass fits?', options: ['Overhead pass', 'Bounce pass', 'Lob'], answer: 1, explain: 'Bounce passes work when the defender\'s hands are up.' },
      ],
    },
    {
      title: 'On time and on target',
      objective: 'Coach the principles that make a pass catchable and hard to steal.',
      read: [{ source: 'kn-pass' }],
      ideas: [
        { text: 'The goal is a pass that is "on time and on target". "A good pass is a pass a teammate can catch."', label: 'convention', sources: ['kn-pass', 'bb-pass'] },
        { text: 'Target: throw to the receiver\'s raised hand, held away from the defender.', label: 'convention', sources: ['kn-pass'] },
        { text: 'Speed: snappy and crisp, before the defender can react. Timing: deliver when the receiver is open, "not before or after".', label: 'convention', sources: ['kn-pass'] },
        { text: 'Deception: defenders read the passer\'s eyes, so use ball fakes and wide vision. Step toward the receiver to add power.', label: 'convention', sources: ['kn-pass', 'bb-pass'] },
      ],
      check: [
        { id: 'c6.2-1', kind: 'short', lesson: 1, prompt: 'Your point guard keeps getting passes picked off on the wing. Name two principles to check.', answer: 'Any two of: pass to the target hand away from the defender; pass quickly before the defender reacts; time it to when the receiver is open; fake to move the defender; don\'t stare down the receiver.', explain: 'Krause and Nelson\'s passing principles.' },
      ],
    },
    {
      title: 'Catching is a skill too',
      objective: 'Teach receivers to make the pass easy and be a threat on the catch.',
      read: [{ source: 'kn-pass', note: 'the catching principles' }],
      ideas: [
        { text: 'Meet the pass: the receiver shortens it by moving toward the ball, except on a breakaway.', label: 'convention', sources: ['kn-pass', 'bb-pass'] },
        { text: 'Show a target: both arms up, one as the target and one to ward off the defender.', label: 'convention', sources: ['kn-pass'] },
        { text: 'Two hands with a "click", or block with the outside hand and secure with the other.', label: 'convention', sources: ['kn-pass'] },
        { text: 'Rim, post, action: catch facing the basket and look at the rim first, then a cutter or the post, then move the ball.', label: 'convention', sources: ['kn-pass'] },
      ],
      check: [
        { id: 'c6.3-1', kind: 'mc', lesson: 2, prompt: 'In "rim, post, action", what does the receiver look at first?', options: ['The coach', 'The rim', 'The post'], answer: 1, explain: 'Catch facing the basket to look for the shot first.' },
      ],
      coachIt: 'For one drill, coach only the receiver: target hand, meeting the ball, eyes to the rim. Note whether turnovers drop.',
    },
    {
      title: 'Building passers',
      objective: 'Design practice that gives players many passing decisions, and avoid coaching that kills passing.',
      read: [{ source: 'klus12', note: 'abstract and Table I' }, { source: 'bb-pass', note: 'the common issues' }],
      ideas: [
        { text: 'Klusemann et al. (2012): 2v2 games produced about 60% more technical actions per player than 4v4, and half-court games about 20% more than full court.', label: 'research', sources: ['klus12'] },
        { text: 'Per player per game, passes rose from about 15 in 4v4 to 19 in 2v2, and from about 14 full court to 18 half court. Fewer players and less space mean more touches.', label: 'research', sources: ['klus12'] },
        { text: 'But 2v2 removes many real reads (help, skip passes, rotations). Use small games for touches and larger ones for decisions. That trade-off is an inference, not a finding.', label: 'contested', sources: ['klus12'] },
        { text: 'Young players often lack the strength and sense of space to judge passes that look open but are not. Punishing every bad pass can make players stop passing.', label: 'convention', sources: ['bb-pass'] },
      ],
      check: [
        { id: 'c6.4-1', kind: 'mc', lesson: 3, prompt: 'Which format gave each player the most technical actions in Klusemann et al. (2012)?', options: ['4v4 full court', '2v2', '5v5'], answer: 1, explain: 'About 60% more technical actions in 2v2 than 4v4.' },
      ],
    },
  ],
  test: [
    { id: 't6-1', kind: 'mc', lesson: 0, prompt: 'Which two passes does the Jr. NBA say every player must master?', options: ['Chest and bounce', 'Overhead and baseball', 'Bounce and behind-the-back'], answer: 0, explain: 'Two-hand chest and two-hand bounce pass.', sources: ['jrnba-pass'] },
    { id: 't6-2', kind: 'mc', lesson: 0, prompt: 'Where should a bounce pass arrive?', options: ['At the ankles', 'At the waist', 'Over the head'], answer: 1, explain: 'It should bounce up to the receiver\'s waist.', sources: ['bb-pass'] },
    { id: 't6-3', kind: 'mc', lesson: 0, prompt: 'After a defensive rebound, the classic pass to start the break is...', options: ['The overhead outlet pass', 'The wrap-around', 'The dribble pass'], answer: 0, explain: 'The overhead pass is often used as the outlet.', sources: ['uga-pass', 'bb-pass'] },
    { id: 't6-4', kind: 'short', lesson: 0, prompt: 'Describe the wrap-around pass and when to use it.', answer: 'Step around the defender with the non-pivot foot and pass with the outside hand, often a bounce pass into the post, when the defender blocks the direct lane.', explain: 'Breakthrough Basketball\'s description.', sources: ['bb-pass'] },
    { id: 't6-5', kind: 'mc', lesson: 1, prompt: 'Where should the passer aim?', options: ['The receiver\'s face', 'The receiver\'s target hand, away from the defender', 'Wherever the receiver is running'], answer: 1, explain: 'Throw to the spot target held away from the defender.', sources: ['kn-pass'] },
    { id: 't6-6', kind: 'mc', lesson: 1, prompt: 'Why use ball fakes?', options: ['Defenders read the passer\'s eyes and ball', 'It looks good', 'The rules require it'], answer: 0, explain: 'Fakes and big vision move the defender off the lane.', sources: ['kn-pass'] },
    { id: 't6-7', kind: 'mc', lesson: 1, prompt: 'When should the pass be delivered?', options: ['Before the receiver gets open', 'When the receiver is open', 'After the receiver calls for it twice'], answer: 1, explain: '"Not before or after."', sources: ['kn-pass'] },
    { id: 't6-8', kind: 'mc', lesson: 2, prompt: 'When should a receiver NOT move toward the pass?', options: ['On a breakaway', 'In the half-court', 'When guarded'], answer: 0, explain: 'Meet every pass except on a breakaway.', sources: ['kn-pass'] },
    { id: 't6-9', kind: 'short', lesson: 2, prompt: 'What should a well-coached receiver show before the pass arrives?', answer: 'Both arms up: one hand as the target, the other warding off the defender; and they move to meet the ball.', explain: 'Krause and Nelson\'s catching principles.', sources: ['kn-pass'] },
    { id: 't6-10', kind: 'mc', lesson: 3, prompt: 'Compared with full court, half-court small-sided games gave players...', options: ['Fewer passes', 'More passes', 'The same'], answer: 1, explain: 'About 18 vs 14 passes per player per game.', sources: ['klus12'] },
    { id: 't6-11', kind: 'short', lesson: 3, prompt: 'Why not run only 2v2 to build passers?', answer: 'It gives many touches but removes reads that need more players, like help defense, skip passes and rotations.', explain: 'Small games for volume, larger ones for decisions (inference).', sources: ['klus12'] },
    { id: 't6-12', kind: 'mc', lesson: 3, prompt: 'A young player throws two bad passes and you bench them. What risk does the source warn about?', options: ['They will stop passing', 'They will shoot better', 'None'], answer: 0, explain: 'Negative reinforcement after bad passes can make players reluctant to pass.', sources: ['bb-pass'] },
  ],
}
