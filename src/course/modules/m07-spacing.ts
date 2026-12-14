import type { Module } from '../types'

const OPENED = '2026-12-14'

export const m07: Module = {
  id: 'spacing',
  number: 7,
  title: 'Spacing and the court',
  region: 'offense',
  tier: 'basics',
  minutes: 50,
  prereqs: ['passing'],
  passMark: 0.8,
  goal: 'Teach players where to stand and why: the distances coaches use, the spots in a 4-out 1-in, how the court\'s lines shape spacing, and how weak the research on measuring spacing still is.',
  sources: [
    { id: 'haefner-3', author: 'Haefner, J.', year: 'n.d.', title: '3 things on offense every youth coach should teach', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/offense/3-every-youth', opened: OPENED },
    { id: 'peel17', author: 'Peel, A.', year: '2017', title: 'Eight principles for sound offense', publisher: 'Coaching Toolbox', url: 'https://coachingtoolbox.net/eight-principles-for-sound-offense', opened: OPENED },
    { id: 'bfc-4o1i', author: 'Basketball for Coaches', year: 'n.d.', title: '4 out 1 in motion offense: Complete coaching guide', url: 'https://www.basketballforcoaches.com/4-out-1-in-offense/', opened: OPENED },
    { id: 'fiba26', author: 'FIBA', year: '2026', title: 'Official basketball rules 2026 (v1.0)', url: 'https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2026-v1-0.pdf', opened: OPENED, kind: 'rules' },
    { id: 'liu26', author: 'Liu, Y., Zhang, W., Zhang, M., Su, Q., & Xu, X.', year: '2026', title: 'Beyond traditional metrics: A systematic review of spatial and spatiotemporal indicators in 5-on-5 basketball', publisher: 'Journal of Sports Science and Medicine, 25(3), 586–605', url: 'https://www.jssm.org/jssm-25-586.xml-Fulltext', opened: OPENED, kind: 'research' },
  ],
  lessons: [
    {
      title: 'Why spacing, and how far apart',
      objective: 'Explain what spacing does for the offense and give the distance rules of thumb, knowing they differ.',
      read: [{ source: 'haefner-3' }, { source: 'peel17', note: 'principle 2' }],
      ideas: [
        { text: 'Spacing makes one defender guard one player. If two defenders can easily guard one offensive player, you are too close together.', label: 'convention', sources: ['peel17'] },
        { text: 'If a pass needs extra air under it, you are too far apart.', label: 'convention', sources: ['peel17'] },
        { text: 'Stated distances vary: about 12–15 feet for youth teams (Haefner), 15–18 feet "for any offense" (Peel, attributing the principles to Tex Winter), and about 18 feet between perimeter players in a 4-out 1-in.', label: 'contested', sources: ['haefner-3', 'peel17', 'bfc-4o1i'] },
        { text: 'The likely reason for the spread: the right distance grows with players\' passing range and the size of the court. That is an inference; none of the sources tests a number.', label: 'contested', sources: ['haefner-3', 'peel17'] },
        { text: '"String spacing": imagine a tight string between you and the ball handler. If they move toward you, move away to keep it tight. If your defender helps, move to where you are open.', label: 'convention', sources: ['haefner-3'] },
      ],
      scenes: [
        { title: 'Spread spacing', caption: 'Five players spread along the arc. On a FIBA court, top-to-wing here is about 4 m (13 ft) and wing-to-corner about 4.7 m (15 ft). Run it and watch one swing pass move all five defenders.', floor: { set: 'spread', scheme: 'man' } },
      ],
      check: [
        { id: 'c7.1-1', kind: 'mc', lesson: 0, prompt: 'Two defenders are comfortably guarding your wing and your slot at the same time. What does that tell you?', options: ['Spacing is too wide', 'Spacing is too tight', 'Spacing is fine'], answer: 1, explain: 'If two defenders can guard one player, you are too close together.' },
      ],
    },
    {
      title: 'The 4-out 1-in spots and rules',
      objective: 'Place five players in a 4-out 1-in and teach the pass, cut and fill rules that keep the spacing.',
      read: [{ source: 'bfc-4o1i' }],
      ideas: [
        { text: 'Perimeter spots are the two slots and two wings, a step outside the arc; the corners are used sometimes. The post works the blocks and elbows and usually stays weak side.', label: 'convention', sources: ['bfc-4o1i'] },
        { text: 'Pass and cut: every pass is followed by a cut, and teammates fill the open spot toward the ball.', label: 'convention', sources: ['bfc-4o1i'] },
        { text: 'Getting open: V-cut if your defender is within a step of the passing line; blast cut if they are two or more steps off.', label: 'convention', sources: ['bfc-4o1i'] },
        { text: 'Drive rule: if you can beat your defender to the rim, go, in as straight a line as possible. On a baseline drive from the wing, the post goes to the front of the rim.', label: 'convention', sources: ['bfc-4o1i'] },
      ],
      check: [
        { id: 'c7.2-1', kind: 'short', lesson: 1, prompt: 'The wing passes to the slot. What do the 4-out 1-in rules ask of the wing and the other perimeter players?', answer: 'The wing cuts; the others fill the open spots toward the ball so the four spots stay filled.', explain: 'Pass, cut and fill keeps spacing while the ball moves.' },
      ],
      coachIt: 'Play 4-on-0 pass, cut and fill for two minutes, then add defense. Freeze it once and ask each player: "Is your string tight?"',
    },
    {
      title: 'How the lines shape spacing',
      objective: 'Use the court\'s rules and geometry to explain where spacers stand.',
      read: [{ source: 'fiba26', note: 'Article 2 (court and lines) and Article 26 (3 seconds)' }],
      ideas: [
        { text: 'FIBA court: 28 m by 15 m. The three-point arc has a 6.75 m radius from the point under the basket, and its straight lines run 0.90 m inside each sideline.', label: 'rule', sources: ['fiba26'] },
        { text: 'So the corner three is shorter: 7.5 m (half the court width) minus 0.9 m is 6.6 m from the basket, against 6.75 m on the arc. That arithmetic is ours, from the rule dimensions.', label: 'rule', sources: ['fiba26'] },
        { text: 'A player may not stay in the opponents\' restricted area (the painted lane) for more than 3 consecutive seconds while their team controls a live ball in the frontcourt. Rules like this push offenses to keep the lane clear for drives.', label: 'rule', sources: ['fiba26'] },
        { text: 'Many high school leagues play under other rule books with different line distances. Check which one your league uses; the principle (corners are closer, the lane must clear) holds either way.', label: 'convention', sources: ['fiba26'] },
      ],
      check: [
        { id: 'c7.3-1', kind: 'mc', lesson: 2, prompt: 'On a FIBA court, how far is the corner three from the basket?', options: ['About 6.6 m', '6.75 m', '7.24 m'], answer: 0, explain: '7.5 m half-width minus the 0.9 m gap to the sideline.' },
      ],
    },
    {
      title: 'Can spacing be measured?',
      objective: 'Know what research measures about team spacing, and why its coaching use is still limited.',
      read: [{ source: 'liu26', note: 'abstract and the collective-organisation section' }],
      ideas: [
        { text: 'Researchers measure team shape with tracking data: team width, spread, stretch index, the team\'s centre point, area covered, and attacker-to-defender distance.', label: 'research', sources: ['liu26'] },
        { text: 'A 2026 systematic review of 16 studies found these describe team shape but do not directly measure tactical quality. A wide shape can mean good spacing or players who are disconnected.', label: 'research', sources: ['liu26'] },
        { text: 'Studies define and calculate these measures differently, so results are hard to compare. For now, spacing rules for coaches rest on coaching experience, not tested numbers.', label: 'contested', sources: ['liu26'] },
      ],
      check: [
        { id: 'c7.4-1', kind: 'mc', lesson: 3, prompt: 'What did the 2026 review conclude about spacing measures like team width?', options: ['They directly measure tactical quality', 'They describe shape but not tactical quality', 'They predict wins'], answer: 1, explain: 'A wide shape can mean good spacing or disconnection.' },
      ],
    },
  ],
  test: [
    { id: 't7-1', kind: 'mc', lesson: 0, prompt: 'A pass from the slot to the wing needs a high, floating arc to get there. What is wrong?', options: ['Too far apart', 'Too close together', 'Nothing'], answer: 0, explain: 'If a pass needs extra air under it, you are too far apart (Peel).', sources: ['peel17'] },
    { id: 't7-2', kind: 'mc', lesson: 0, prompt: 'What youth spacing distance does Haefner give?', options: ['6–8 feet', '12–15 feet', '25–30 feet'], answer: 1, explain: 'About 12 to 15 feet apart.', sources: ['haefner-3'] },
    { id: 't7-3', kind: 'short', lesson: 0, prompt: 'Explain string spacing to a player.', answer: 'Imagine a tight string between you and the ball handler; if they move toward you, move away to keep it tight, so one defender cannot guard both of you.', explain: 'Haefner\'s cue.', sources: ['haefner-3'] },
    { id: 't7-4', kind: 'mc', lesson: 0, prompt: 'Sources give 12–15, 15–18 and about 18 feet. The best reading?', options: ['One source is wrong', 'The right distance depends on players\' range and the court; none is a tested number', 'Always use 18 feet'], answer: 1, explain: 'These are coaching rules of thumb, not tested values.', sources: ['haefner-3', 'peel17', 'bfc-4o1i'] },
    { id: 't7-5', kind: 'mc', lesson: 1, prompt: 'In a 4-out 1-in, where does the post usually stay?', options: ['Strong side, on the ball', 'Weak side, on the blocks and elbows', 'At the top of the key'], answer: 1, explain: 'The post generally stays weak side.', sources: ['bfc-4o1i'] },
    { id: 't7-6', kind: 'mc', lesson: 1, prompt: 'Your defender is three steps off the passing line. Which cut?', options: ['V-cut', 'Blast cut', 'No cut'], answer: 1, explain: 'Two or more steps off: blast cut.', sources: ['bfc-4o1i'] },
    { id: 't7-7', kind: 'mc', lesson: 1, prompt: 'The wing drives baseline. Where does the post go?', options: ['To the front of the rim', 'Out to the arc', 'Stays put'], answer: 0, explain: 'On a baseline drive from the wing, the post goes to the front of the rim.', sources: ['bfc-4o1i'] },
    { id: 't7-8', kind: 'mc', lesson: 2, prompt: 'Under FIBA rules, how far from the sideline do the straight parts of the three-point line run?', options: ['0.90 m', '1.25 m', '0.5 m'], answer: 0, explain: 'Article 2: 0.90 m from the inner edge of the sidelines.', sources: ['fiba26'] },
    { id: 't7-9', kind: 'mc', lesson: 2, prompt: 'Why does the corner three matter for spacing?', options: ['It is the shortest three, so a corner shooter stretches the defense cheaply', 'It is worth four points', 'Defenders may not guard it'], answer: 0, explain: 'About 6.6 m versus 6.75 m on the arc (FIBA).', sources: ['fiba26'] },
    { id: 't7-10', kind: 'mc', lesson: 2, prompt: 'Under FIBA rules, when does the 3-second count apply?', options: ['Always', 'When the team controls a live ball in its frontcourt with the clock running', 'Only in the last two minutes'], answer: 1, explain: 'Article 26.1.1.', sources: ['fiba26'] },
    { id: 't7-11', kind: 'short', lesson: 3, prompt: 'Name two ways researchers measure team spacing.', answer: 'Any two of: team width, spread, stretch index, team centre point, area covered, attacker-to-defender distance.', explain: 'From the 2026 systematic review.', sources: ['liu26'] },
    { id: 't7-12', kind: 'mc', lesson: 3, prompt: 'What should a coach take from the spacing research today?', options: ['Use its numbers as rules', 'It describes shape well but does not yet tell you the best spacing', 'Ignore spacing'], answer: 1, explain: 'Measures differ and do not directly capture tactical quality.', sources: ['liu26'] },
  ],
}
