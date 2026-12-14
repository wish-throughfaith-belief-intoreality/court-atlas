import type { Module } from '../types'

const OPENED = '2026-12-14'

export const m13: Module = {
  id: 'systems-defense',
  number: 13,
  title: 'Defensive systems: pack line, no-middle, zones, presses',
  region: 'defense',
  tier: 'building',
  minutes: 85,
  prereqs: ['defense-basics', 'pnr'],
  passMark: 0.8,
  goal: 'Compare the major defensive systems by what each takes away and what each concedes, see them on The Floor, and know how a coach measures whether one is working.',
  sources: [
    { id: 'uw-pack', author: 'University of Washington Women\'s Basketball', year: 'n.d.', title: 'Pack Line defense (team playbook)', url: 'https://static.arkansasrazorbacks.com/pdf/wbasketball/nabes/UWPACKLINE9142013.pdf', opened: OPENED, kind: 'playbook' },
    { id: 'dauster15', author: 'Dauster, R.', year: '2015', title: 'Film session: How does Virginia\'s Pack-Line defense work, and how do you beat it?', publisher: 'NBC Sports', url: 'https://www.nbcsports.com/college-basketball/news/film-session-how-does-virginias-pack-line-defense-work-and-how-do-you-beat-it', opened: OPENED, kind: 'film' },
    { id: 'wabc3d', author: 'World Association of Basketball Coaches', year: 'n.d.', title: 'Coaching manual, Level 3', publisher: 'FIBA', url: 'https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-3-eng.pdf', opened: OPENED, kind: 'federation' },
    { id: 'wabc-press', author: 'World Association of Basketball Coaches', year: 'n.d.', title: '2-2-1 full-court zone press (coaching manual Level 2, section 1.3.1)', publisher: 'FIBA', url: 'https://wabc-chn.fiba.com/?p=1182', opened: OPENED, kind: 'federation' },
    { id: 'hart22', author: 'Hart, M.', year: '2022', title: 'Ways to attack the no-middle defense', publisher: 'System Basketball', url: 'https://coachmarchart.substack.com/p/ways-to-attack-the-no-middle-defense', opened: OPENED, kind: 'film' },
    { id: 'haefner-bb', author: 'Haefner, J.', year: 'n.d.', title: 'On-ball defense against dribble penetration: Don\'t force middle or baseline? Beard vs. Bennett', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/defense/beardbennettposition', opened: OPENED },
    { id: 'mandel10', author: 'Mandel, S.', year: '2010', title: 'In the zone: \'Cuse\'s commitment to defense may be ticket to Final Four', publisher: 'Sports Illustrated', url: 'https://www.si.com/more-sports/2010/03/24/syracuse-zone', opened: OPENED, kind: 'article' },
    { id: 'pesca13', author: 'Pesca, M.', year: '2013', title: 'Syracuse\'s 2-3 zone (radio report, transcript)', publisher: 'NPR', url: 'https://www.npr.org/transcripts/176408777', opened: OPENED, kind: 'article' },
    { id: 'beilein131', author: 'X\'s & O\'s of Basketball (blog)', year: '2007', title: 'A killer 1-3-1 half-court trap John Beilein would be proud of', url: 'https://coachingbetterbball.blogspot.com/2007/09/killer-1-3-1-half-court-trap-john.html', opened: OPENED, kind: 'article' },
  ],
  lessons: [
    {
      title: 'The pack line',
      objective: 'Describe the pack line\'s rules and the trade it makes.',
      read: [{ source: 'uw-pack' }, { source: 'dauster15' }],
      ideas: [
        { text: 'A man-to-man containment defence: the on-ball defender pressures, the other four stay inside the "pack", about one step inside the three-point arc (roughly 16 feet).', label: 'convention', sources: ['uw-pack', 'dauster15'] },
        { text: 'Off the ball: about halfway between your player and the ball, a step off the line. "Positioning is your help": help comes from where you stand, not from rotating late.', label: 'convention', sources: ['uw-pack'] },
        { text: 'On the ball: "Guard your yard." Do not get beaten to the outside or straight-line; contain about three feet either way. Close out on the air time of the pass.', label: 'convention', sources: ['uw-pack'] },
        { text: 'Virginia\'s version: hard hedge on ball screens, no passes into the paint, and often big-to-big doubles on post catches. It concedes contested jump shots and bets you will not make enough.', label: 'convention', sources: ['dauster15'] },
        { text: 'How teams beat it: handlers who create off the dribble, shooters who hit contested threes, and weak-side screening that pulls helpers out of the pack.', label: 'convention', sources: ['dauster15'] },
        { text: 'FIBA\'s manual suggests measuring a pack line by how often the ball is reversed and how often penetration is stopped, not only by points allowed.', label: 'convention', sources: ['wabc3d'] },
      ],
      check: [
        { id: 'c13.1-1', kind: 'mc', lesson: 0, prompt: 'Where is the "pack line"?', options: ['At half court', 'About a step inside the three-point arc', 'On the lane lines'], answer: 1, explain: 'One step inside the arc, roughly 16 feet.' },
      ],
    },
    {
      title: 'No-middle',
      objective: 'Explain no-middle defence and how it differs from the pack line on drives.',
      read: [{ source: 'hart22' }, { source: 'haefner-bb' }],
      ideas: [
        { text: '"The purpose of the no middle is to keep the ball on the sideline and to make it difficult to reverse the ball." Texas Tech under Chris Beard and Baylor are the film examples.', label: 'convention', sources: ['hart22'] },
        { text: 'Beard\'s on-ball rule: no middle penetration, toes pointed to the sideline on the wing. Help attacks a drive early and aggressively.', label: 'convention', sources: ['haefner-bb'] },
        { text: 'Bennett\'s pack line instead takes away baseline drives, because its help comes from the middle. Two elite programmes, opposite force directions: this is a genuine coaching disagreement.', label: 'contested', sources: ['haefner-bb', 'dauster15'] },
        { text: 'Ways to attack no-middle from film: baseline drives, Iverson cuts, ball screens (Duke rejected side ball screens against Texas Tech), and handoffs to split a switch.', label: 'convention', sources: ['hart22'] },
      ],
      scenes: [
        { title: 'No-middle on The Floor', caption: 'Same drive-and-kick action as before, but with the no-middle scheme. Watch the on-ball defender force the sideline and the low man sit on the ball side.', floor: { set: 'spread', scheme: 'nomid' } },
      ],
      check: [
        { id: 'c13.2-1', kind: 'mc', lesson: 1, prompt: 'Which direction does a no-middle defence force the ball?', options: ['To the middle', 'To the sideline', 'Toward half court'], answer: 1, explain: 'Keep it on the sideline; make reversal hard.' },
        { id: 'c13.2-2', kind: 'place', lesson: 1, prompt: 'No-middle, ball swung to the left slot. Place X2, guarding the left corner.', floor: { set: 'spread', scheme: 'nomid', beat: 1 }, hide: 1, tolerance: 1.75, explain: 'In no-middle the ball-side helpers load toward the ball and the sideline so the ball cannot get back to the middle.' },
      ],
    },
    {
      title: 'Zones: the 2-3 and the 1-3-1',
      objective: 'Describe the two most common half-court zones and what each gives up.',
      read: [{ source: 'mandel10' }, { source: 'pesca13' }, { source: 'beilein131' }],
      ideas: [
        { text: 'Syracuse under Jim Boeheim played the 2-3 almost exclusively. In 2010 opponents took about 40% of their shots from three against it and made 30.4%. Boeheim: "When you don\'t make threes against us, it\'s going to be a tough day."', label: 'convention', sources: ['mandel10'] },
        { text: 'Syracuse\'s zone was aggressive, trapping and recovering "with a high hand"; a player said it moves "more like a man-to-man." Its known weakness was the inside: Gonzaga scored early with lobs.', label: 'convention', sources: ['mandel10'] },
        { text: 'Boeheim\'s case for committing: "if you spent 5 percent of your time on something you\'re not going to be very good." He also called the idea that his teams were longer than everyone "a myth".', label: 'contested', sources: ['pesca13', 'mandel10'] },
        { text: 'The 1-3-1 half-court trap (John Beilein ran it as a base defence) traps near the sidelines and corners, contests every layup, and accepts some open threes. The more it traps, the bigger the holes if the trap is broken.', label: 'convention', sources: ['beilein131'] },
      ],
      scenes: [
        { title: '2-3 zone', caption: 'The same perimeter ball movement against a 2-3. Watch the guards and wings slide; the middle of the zone is the soft spot.', floor: { set: 'spread', scheme: 'z23' } },
        { title: '1-3-1', caption: 'Now a 1-3-1. Watch the wings and point squeeze the ball toward the sideline and corners.', floor: { set: 'spread', scheme: 'z131' } },
      ],
      check: [
        { id: 'c13.3-1', kind: 'mc', lesson: 2, prompt: 'What did Syracuse\'s 2-3 tend to concede?', options: ['Lots of three-point attempts', 'Lots of free throws', 'Fast breaks'], answer: 0, explain: 'About 40% of opponents\' shots were threes (2010).' },
      ],
    },
    {
      title: 'Presses and measuring a defence',
      objective: 'Use a zone press to change tempo, and pick the right numbers to judge any defence.',
      read: [{ source: 'wabc-press' }, { source: 'wabc3d', note: 'p. 41, metrics' }],
      ideas: [
        { text: 'A 2-2-1 zone press defends areas based on the ball, not players. Front-line defenders contain the dribbler and must not allow "face cuts"; the safety (X5) guards the basket.', label: 'convention', sources: ['wabc-press'] },
        { text: 'A press is also a tempo tool: "This \'stealing time\' can often be as valuable as stealing the ball itself."', label: 'convention', sources: ['wabc-press'] },
        { text: 'Measure a full-court trap by shot-clock time left when the ball crosses half court and by deflections. Measure a zone by shot locations and post touches.', label: 'convention', sources: ['wabc3d'] },
        { text: 'Before adopting a tactic, understand the help behind it: FIBA notes that doubling the post "may result in more open outside shots."', label: 'convention', sources: ['wabc3d'] },
      ],
      check: [
        { id: 'c13.4-1', kind: 'mc', lesson: 3, prompt: 'Which number best tells you a full-court press is working, by FIBA\'s suggestion?', options: ['Shot-clock time left when the ball crosses half court', 'Your team\'s points', 'Number of timeouts'], answer: 0, explain: 'It measures the time the press steals.' },
      ],
      coachIt: 'Pick one metric for your main defence (ball reversals, paint touches, or shot-clock time) and have an assistant chart it for one game.',
    },
  ],
  test: [
    { id: 't13-1', kind: 'mc', lesson: 0, prompt: 'In the pack line, where does help come from?', options: ['Late rotation', 'Positioning in the gap, before the drive', 'Trapping every dribble'], answer: 1, explain: '"Positioning is your help."', sources: ['uw-pack'] },
    { id: 't13-2', kind: 'mc', lesson: 0, prompt: 'What does the pack line deliberately concede?', options: ['Layups', 'Contested jump shots', 'Post touches'], answer: 1, explain: 'It bets opponents will not hit enough contested jumpers.', sources: ['dauster15'] },
    { id: 't13-3', kind: 'short', lesson: 0, prompt: 'You face a pack-line team. Name two ways to attack it.', answer: 'Any two: handlers who create off the dribble, shooters who make contested threes, weak-side screens to pull helpers out, ball movement to force closeouts.', explain: 'From the NBC film session.', sources: ['dauster15'] },
    { id: 't13-4', kind: 'mc', lesson: 1, prompt: 'Beard\'s on-ball rule in no-middle?', options: ['Toes to the sideline, no middle penetration', 'Force middle into help', 'Always trap'], answer: 0, explain: 'Toes pointed to the sideline on the wing.', sources: ['haefner-bb'] },
    { id: 't13-5', kind: 'mc', lesson: 1, prompt: 'Bennett and Beard disagree on...', options: ['Whether to take away baseline or middle drives', 'Whether to play man-to-man', 'Whether to rebound'], answer: 0, explain: 'Pack line takes away baseline; no-middle takes away middle.', sources: ['haefner-bb'] },
    { id: 't13-6', kind: 'mc', lesson: 1, prompt: 'Which is listed as a way to attack no-middle?', options: ['Baseline drives', 'Holding the ball at half court', 'Only post-ups'], answer: 0, explain: 'Baseline drives, Iverson cuts, ball screens, screening actions.', sources: ['hart22'] },
    { id: 't13-7', kind: 'place', lesson: 1, prompt: 'No-middle, ball at the top. Place X3, guarding the right corner.', floor: { set: 'spread', scheme: 'nomid', beat: 0 }, hide: 2, tolerance: 1.75, explain: 'In The Floor\'s no-middle scheme (from your No-Middle Board), X3 here is the goalie, or low man: in the lane, protecting the rim, still able to recover to the corner. That role assignment is the board\'s rule set, not a rule from the cited article.', sources: ['hart22'] },
    { id: 't13-8', kind: 'mc', lesson: 2, prompt: 'Boeheim\'s argument for playing only zone?', options: ['Zone is always better', 'A defence you spend 5% of your time on will not be very good', 'His players were longer'], answer: 1, explain: 'Commitment and repetition; he called the length idea "a myth".', sources: ['pesca13'] },
    { id: 't13-9', kind: 'mc', lesson: 2, prompt: 'The usual weak spot of a 2-3 zone?', options: ['The middle and inside (high post, lobs)', 'The corners only', 'None'], answer: 0, explain: 'Gonzaga scored early with lobs against Syracuse.', sources: ['mandel10'] },
    { id: 't13-10', kind: 'mc', lesson: 2, prompt: 'Where does a 1-3-1 half-court trap like to trap?', options: ['Near the sidelines and corners', 'In the lane', 'At the free-throw line'], answer: 0, explain: 'Sideline and corner traps; contest every layup.', sources: ['beilein131'] },
    { id: 't13-11', kind: 'mc', lesson: 3, prompt: 'In a 2-2-1 press, what is a "face cut" defenders must prevent?', options: ['An offensive player getting between them and the ball', 'A shot to the face', 'A pass over the top'], answer: 0, explain: 'Front-line defenders must not let cutters get between them and the ball.', sources: ['wabc-press'] },
    { id: 't13-12', kind: 'short', lesson: 3, prompt: 'Pick two metrics to judge your 2-3 zone, per FIBA\'s manual.', answer: 'Shot locations (how many threes and where) and post touches; also how often penetration or the high post is reached.', explain: 'Measure more than points allowed.', sources: ['wabc3d'] },
  ],
}
