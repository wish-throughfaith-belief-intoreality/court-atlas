import type { Module } from '../types'

const OPENED = '2026-12-14'

export const m03: Module = {
  id: 'defense-basics',
  number: 3,
  title: 'On-ball and help-side defense',
  region: 'defense',
  tier: 'basics',
  minutes: 80,
  prereqs: ['footwork'],
  passMark: 0.8,
  goal: 'Teach a man-to-man defender where to stand and how to move: on the ball, one pass away, two passes away, closing out and helping. You will place defenders on The Floor and be scored on it.',
  sources: [
    { id: 'uw-pack3', author: 'University of Washington Women\'s Basketball', year: 'n.d.', title: 'Pack Line defense (team playbook)', url: 'https://static.arkansasrazorbacks.com/pdf/wbasketball/nabes/UWPACKLINE9142013.pdf', opened: OPENED, kind: 'playbook' },
    { id: 'jhuber-m2m', author: 'Huber, J.', year: 'n.d.', title: 'Man to man defense (coaching clinic notes)', publisher: 'ncacoach.org', url: 'https://ncacoach.org/wp-content/uploads/2022/07/BB-Jim-Huber-Man-to-Man-Defense.pdf', opened: OPENED, kind: 'clinic' },
    { id: 'bb-help', author: 'Breakthrough Basketball', year: 'n.d.', title: 'Basketball weak side defense and how to establish good help positioning', url: 'https://www.breakthroughbasketball.com/defense/help-positioning', opened: OPENED },
    { id: 'bb-m2m', author: 'Breakthrough Basketball', year: 'n.d.', title: 'Man to man defense', url: 'https://www.breakthroughbasketball.com/defense/Man-to-Man-Defense', opened: OPENED },
  ],
  lessons: [
    {
      title: 'The on-ball defender',
      objective: 'Teach a stance that can move in any direction and keep the ball in front.',
      read: [{ source: 'jhuber-m2m', note: 'the stance section' }],
      ideas: [
        { text: 'Stance: feet slightly wider than shoulder width, toes straight ahead, hips back, a flat back, head up, balanced to move any direction.', label: 'convention', sources: ['jhuber-m2m'] },
        { text: 'The on-ball defender stays between the ball and the basket. In The Floor\'s man-to-man, that is the "On ball" token sitting on the line from the ball to the rim.', label: 'convention', sources: ['bb-m2m'] },
        { text: '"Always stop the ball if it is in front of you." Every other defender\'s job starts from that.', label: 'convention', sources: ['bb-help'] },
      ],
      check: [
        { id: 'c3.1-1', kind: 'mc', lesson: 0, prompt: 'Which stance cue comes from Huber\'s notes?', options: ['Feet together, weight on toes', 'Feet slightly wider than shoulder width, hips back, flat back, head up', 'Stand tall to see the floor'], answer: 1, explain: 'Balanced and low enough to move any direction.' },
      ],
    },
    {
      title: 'Position by passes away',
      objective: 'Put each off-ball defender in the right spot for how many passes their player is from the ball.',
      read: [{ source: 'bb-help' }, { source: 'jhuber-m2m', note: 'one and two passes away' }],
      ideas: [
        { text: 'Stay between your player and the ball, and see both at all times. Keep your head looking between them so you never have to turn it.', label: 'convention', sources: ['bb-help'] },
        { text: 'One pass away: up the line, about a third to a half of the way toward the ball, with a hand or foot in the passing lane. Close stance, square to your player.', label: 'convention', sources: ['bb-help', 'jhuber-m2m'] },
        { text: 'Two passes away: at least one foot on the rim line (the line down the middle of the floor), in an open stance, square to the space between ball and player.', label: 'convention', sources: ['bb-help', 'jhuber-m2m'] },
        { text: 'A college playbook (Washington\'s pack line) puts the off-ball defender about halfway between their player and the ball, a step off the line, so they see both: "Positioning is your help." Compare it with the deny position above.', label: 'contested', sources: ['uw-pack3'] },
        { text: 'Whether one-pass-away defenders deny the catch or sit back and contest it is a team choice. Programs disagree; The Floor\'s man-to-man denies.', label: 'contested', sources: ['bb-help'] },
      ],
      scenes: [
        { title: 'Ball at the top, then swung', caption: 'Press Run it. Watch the wings deny (one pass away) while the corners sink toward the middle (two passes away). Every defender re-sets as the ball moves.', floor: { set: 'spread', scheme: 'man' } },
      ],
      check: [
        { id: 'c3.2-1', kind: 'place', lesson: 1, prompt: 'Ball at the top. Place X3, guarding the right-corner player, two passes away.', floor: { set: 'spread', scheme: 'man', beat: 0 }, hide: 2, tolerance: 1.5, explain: 'Two passes away with the ball up top, X3 sinks toward the nail and middle, seeing ball and player.' },
      ],
    },
    {
      title: 'Closeouts',
      objective: 'Teach a closeout that contests the shot without giving up the drive.',
      read: [{ source: 'jhuber-m2m', note: 'the closeout section' }],
      ideas: [
        { text: '"Move on the pass. Anticipate pass. Don\'t react and be slow." The closeout starts when the ball leaves the passer\'s hands, not on the catch.', label: 'convention', sources: ['jhuber-m2m'] },
        { text: 'Sprint, then chop your steps, both hands high, weight back, so you arrive balanced. Washington\'s playbook says the same: move on the air time of the pass, sprint, chop near the target, high active hands.', label: 'convention', sources: ['jhuber-m2m', 'uw-pack3'] },
        { text: 'Finish about an arm\'s length away, with your top foot on the shooter\'s top foot.', label: 'convention', sources: ['jhuber-m2m'] },
      ],
      check: [
        { id: 'c3.3-1', kind: 'mc', lesson: 2, prompt: 'When does the closeout start?', options: ['On the catch', 'On the pass', 'After the shooter squares up'], answer: 1, explain: 'Move on the pass, anticipating it.' },
      ],
    },
    {
      title: 'Help and recover',
      objective: 'Teach when to help on a drive and how to get back.',
      read: [{ source: 'jhuber-m2m', note: 'help and recover' }, { source: 'bb-m2m', note: 'the rotation diagrams' }],
      ideas: [
        { text: 'Give early help, but not too early. Stunt and recover, meet the ball, and force it sideways (east-west) rather than downhill.', label: 'convention', sources: ['jhuber-m2m'] },
        { text: 'When the ball moves, the nearest defender closes out and the others rotate into their new one-pass and two-pass spots.', label: 'convention', sources: ['bb-m2m'] },
        { text: 'After the pass out of help, recover by sprinting with hands up. Communication is "not a one time thing, it\'s an every time thing".', label: 'convention', sources: ['jhuber-m2m'] },
      ],
      scenes: [
        { title: 'Drive and skip', caption: 'Jump to beat 3 and run it. On the drive, help-side defenders drop to the middle; on the skip pass, watch who closes out.', floor: { set: 'spread', scheme: 'man', beat: 2 } },
      ],
      check: [
        { id: 'c3.4-1', kind: 'place', lesson: 3, prompt: 'The ball has been driven deep on the left. Place X3, guarding the right corner.', floor: { set: 'spread', scheme: 'man', beat: 2 }, hide: 2, tolerance: 1.5, explain: 'With the ball below the free-throw line, the help-side defender gets a foot on the help line, between the ball and the right-corner player.' },
      ],
      coachIt: 'Run a 4-on-4 shell where the coach passes the ball around the perimeter, and freeze it after each pass. Ask one defender per freeze: "How many passes away are you, and where should you be?"',
    },
  ],
  test: [
    { id: 't3-1', kind: 'mc', lesson: 0, prompt: 'Where does the on-ball defender stand in man-to-man?', options: ['Between the ball and the basket', 'On the ball side, letting the drive go baseline', 'Beside the ball handler, facing the sideline'], answer: 0, explain: 'In man-to-man the on-ball defender stays between the ball and the basket. (The no-middle scheme changes this; that is a later module.)', sources: ['bb-m2m'] },
    { id: 't3-2', kind: 'mc', lesson: 0, prompt: 'Which is part of Huber\'s stance?', options: ['Toes pointed out', 'Hips back and a flat back', 'Hands on knees'], answer: 1, explain: 'Feet slightly wider than shoulders, toes ahead, hips back, flat back, head up.', sources: ['jhuber-m2m'] },
    { id: 't3-3', kind: 'mc', lesson: 1, prompt: 'One pass away, roughly how far up the line toward the ball does the defender sit?', options: ['Right next to their player', 'A third to a half of the way', 'All the way to the ball'], answer: 1, explain: '"A 1/3 to 1/2 the distance up that imaginary line" (Breakthrough Basketball).', sources: ['bb-help'] },
    { id: 't3-4', kind: 'mc', lesson: 1, prompt: 'Two passes away, where should at least one foot be?', options: ['On the three-point line', 'On the rim line', 'In the corner'], answer: 1, explain: 'At least one foot on the rim line, the line through the middle of the floor.', sources: ['bb-help'] },
    { id: 't3-5', kind: 'mc', lesson: 1, prompt: 'Two passes away, which stance does Huber teach?', options: ['A closed stance, back to the ball', 'An open stance, square to the space between ball and player', 'A sprint stance'], answer: 1, explain: 'Open stance so the defender sees ball and player.', sources: ['jhuber-m2m'] },
    { id: 't3-6', kind: 'place', lesson: 1, prompt: 'Ball at the top. Place X2, guarding the left-corner player.', floor: { set: 'spread', scheme: 'man', beat: 0 }, hide: 1, tolerance: 1.5, explain: 'Two passes away: sink toward the middle so you can help, while still seeing your player.', sources: ['bb-help'] },
    { id: 't3-7', kind: 'place', lesson: 1, prompt: 'Ball at the top. Place X5, guarding the right wing, one pass away.', floor: { set: 'spread', scheme: 'man', beat: 0 }, hide: 4, tolerance: 1.5, explain: 'One pass away: up the line toward the ball, in the passing lane, denying.', sources: ['bb-help'] },
    { id: 't3-8', kind: 'mc', lesson: 2, prompt: 'How should a closeout finish?', options: ['Flying past the shooter to block it', 'About an arm\'s length away, chopping the feet, top foot on the shooter\'s top foot', 'Two steps away to stop the drive'], answer: 1, explain: 'Sprint, chop, arrive balanced at arm\'s length (Huber).', sources: ['jhuber-m2m'] },
    { id: 't3-9', kind: 'short', lesson: 2, prompt: 'Explain why the closeout should start on the pass and not on the catch.', answer: 'Starting on the pass gives the defender time to arrive balanced and under control. Starting on the catch means arriving late, out of control, and either giving up the shot or the drive.', explain: '"Move on the pass. Anticipate pass. Don\'t react and be slow."', sources: ['jhuber-m2m'] },
    { id: 't3-10', kind: 'mc', lesson: 3, prompt: 'Huber says help should be...', options: ['As early as possible, always', 'Early, but not too early: stunt, recover, meet the ball', 'Only after the ball reaches the rim'], answer: 1, explain: 'Early help, not too early; force the ball east-west.', sources: ['jhuber-m2m'] },
    { id: 't3-11', kind: 'place', lesson: 3, prompt: 'Ball driven deep on the left. Place X3, guarding the right corner.', floor: { set: 'spread', scheme: 'man', beat: 2 }, hide: 2, tolerance: 1.5, explain: 'Ball below the free-throw line: get a foot on the help line between ball and player.', sources: ['bb-help'] },
    { id: 't3-12', kind: 'mc', lesson: 3, prompt: 'The ball is passed out of a drive to the corner. Who closes out?', options: ['The defender who helped on the drive, or the nearest rotating defender', 'Nobody; stay in the paint', 'The on-ball defender who was beaten'], answer: 0, explain: 'The nearest defender closes out and everyone else rotates to new spots.', sources: ['bb-m2m'] },
  ],
}
