import type { Module } from '../types'
import type { FloorSet } from '../../floor/engine'

const OPENED = '2026-12-14'

export const BOX_STS: FloorSet = {
  id: 'boxSts', name: 'Box BLOB: screen the screener', desc: 'Box set under your own basket. Shooter back-screens, then gets a screen.',
  beats: [
    { off: [[38, 2], [36, 18], [64, 18], [36, 40], [64, 40]], ball: [38, 2], types: { 2: 'back' },
      act: 'Box set', note: '1 inbounds on the baseline. 2 and 3 on the blocks, 4 and 5 at the elbows. 3 is your shooter.' },
    { off: [[38, 2], [36, 18], [62, 36], [36, 40], [64, 40]], ball: [38, 2], types: { 4: 'cut', 3: 'down' },
      act: 'Back screen', note: '3 back-screens for 5, who cuts to the rim: the first look is a layup.' },
    { off: [[38, 2], [24, 30], [62, 36], [56, 32], [52, 10]], ball: [38, 2], types: { 2: 'pop', 1: 'fill' },
      act: 'Screen the screener', note: '4 comes across and screens for 3, the screener. 2 clears to the corner as a safety outlet.' },
    { off: [[38, 2], [12, 14], [62, 60], [56, 32], [52, 10]], ball: [38, 2], pass: 'entry',
      act: 'Shooter at the top', note: 'If the defence jumped the layup, 3 is open at the top for a three. If they jump 3, watch the inbounder.' },
    { off: [[38, 2], [12, 14], [62, 60], [56, 32], [52, 10]], ball: [62, 60], act: 'Catch', note: 'Ball in. Score or flow into offence.' },
  ],
}

export const SLOB: FloorSet = {
  id: 'slobBox', name: 'SLOB: zipper decoy, rip and slip', desc: 'Angled box from the sideline, after the Raptors\' short-clock SLOB.',
  beats: [
    { off: [[97, 62], [40, 44], [40, 18], [62, 44], [62, 18]], ball: [97, 62], types: { 2: 'cut', 3: 'back' },
      act: 'Angled box', note: '1 inbounds from the sideline. The target (2) is at the weak-side elbow. 3 starts on the weak-side block as the decoy.' },
    { off: [[97, 62], [40, 44], [80, 50], [50, 44], [62, 18]], ball: [97, 62], types: { 1: 'cut', 3: 'slip' },
      act: 'Zipper and rip screen', note: '3 zippers up to the ball-side wing as a decoy. 4 sets a rip screen; 2 cuts off it toward the ball, away from the rim.' },
    { off: [[97, 62], [78, 72], [80, 50], [54, 14], [62, 18]], ball: [97, 62], pass: 'entry',
      act: 'Catch or slip lob', note: 'The target catches going toward the ball before 5 seconds. If the defence doubles the target, the screener (4) slipped to the rim for the lob.' },
    { off: [[97, 62], [78, 72], [80, 50], [54, 14], [62, 18]], ball: [78, 72], act: 'Ball in', note: 'Next: a handoff with the inbounder, which works like a pick-and-roll into the middle.' },
  ],
}

export const m15: Module = {
  id: 'blob-slob',
  number: 15,
  title: 'Out-of-bounds plays (BLOB and SLOB)',
  region: 'offense',
  tier: 'building',
  minutes: 60,
  prereqs: ['named-sets'],
  passMark: 0.8,
  goal: 'Know the throw-in rules that shape every inbound play, run a box BLOB and a sideline SLOB with layered options, and measure whether your inbound plays are actually scoring.',
  sources: [
    { id: 'fiba26-in', author: 'FIBA', year: '2026', title: 'Official basketball rules 2026 (v1.0), Article 17 (throw-in)', url: 'https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2026-v1-0.pdf', opened: OPENED, kind: 'rules' },
    { id: 'wabc-blob', author: 'World Association of Basketball Coaches', year: 'n.d.', title: 'Baseline out of bounds (coaching manual Level 3, section 2.5.1)', publisher: 'FIBA', url: 'https://wabc.fiba.com/?p=1339', opened: OPENED, kind: 'federation' },
    { id: 'sperber19', author: 'Sperber, J.', year: '2019', title: 'The one about BLOBs (HV Weekly 9/15/19)', publisher: 'Hoop Vision', url: 'https://hoopvision.substack.com/p/the-one-about-blobs-hv-weekly-91519', opened: OPENED, kind: 'research' },
    { id: 'hudl19', author: 'Hudl', year: '2019', title: 'Sideline to baseline: How efficiency numbers make all the difference when inbounding', url: 'https://www.hudl.com/blog/sideline-to-baseline-how-efficiency-numbers-make-all-the-difference-when-inbounding', opened: OPENED, kind: 'article' },
    { id: 'hch-blob', author: 'Half Court Hoops', year: 'n.d.', title: 'NBA baseline out of bounds plays', url: 'https://halfcourthoops.substack.com/p/nba-baseline-out-of-bounds-plays', opened: OPENED, kind: 'film' },
    { id: 'smither18', author: 'Smither, C.', year: '2018', title: 'Raptors playbook: Short clock SLOB 4', publisher: 'Raptors Republic', url: 'https://www.raptorsrepublic.com/2018/01/31/raptors-playbook-short-clock-slob-4', opened: OPENED, kind: 'film' },
    { id: 'aldridge17', author: 'Aldridge, D.', year: '2017', title: 'Morning tip: What makes a great after-timeout play?', publisher: 'NBA.com', url: 'https://www.nba.com/article/2017/05/29/morning-tip-what-makes-great-after-timeout-play-nba', opened: OPENED, kind: 'article' },
  ],
  lessons: [
    {
      title: 'The throw-in rules',
      objective: 'Know the rules that limit the inbounder and the defence.',
      read: [{ source: 'fiba26-in', note: 'Article 17' }],
      ideas: [
        { text: 'The inbounder has 5 seconds to release the ball, may not step onto the court holding it, and may move sideways no more than a total of 1 m before releasing (moving straight back is allowed).', label: 'rule', sources: ['fiba26-in'] },
        { text: 'Exception: after a made basket or last free throw, the inbounder may move along the endline or backwards; the 5-second count still runs.', label: 'rule', sources: ['fiba26-in'] },
        { text: 'Defenders may not reach over the boundary line before the ball crosses it. Where there is less than 2 m between the line and an obstruction, they must stay 1 m away. In the last 2 minutes of the 4th quarter and overtime, the first offence is a warning, and a repeat is a technical foul.', label: 'rule', sources: ['fiba26-in'] },
        { text: 'In the last 2 minutes of the 4th quarter or overtime, after a timeout by the team entitled to a backcourt throw-in, the head coach may choose to take it in the frontcourt. That is why late-game sideline plays (SLOBs) matter.', label: 'rule', sources: ['fiba26-in'] },
        { text: 'High school leagues may use different rule books; check yours for the same points (5 seconds, movement, frontcourt advance).', label: 'convention', sources: ['fiba26-in'] },
      ],
      check: [
        { id: 'c15.1-1', kind: 'mc', lesson: 0, prompt: 'Under FIBA rules, how far may the inbounder move sideways before passing (no made basket)?', options: ['Not at all', 'A total of 1 m', 'Anywhere along the line'], answer: 1, explain: 'Article 17.3.1.' },
      ],
    },
    {
      title: 'BLOB principles',
      objective: 'Apply FIBA\'s principles to any baseline out-of-bounds play.',
      read: [{ source: 'wabc-blob' }],
      ideas: [
        { text: 'The first job is to get the ball in, not necessarily to score. A violation "is almost always better than an intercepted pass."', label: 'convention', sources: ['wabc-blob'] },
        { text: 'Building blocks: cut away from the ball to open space, cut to the ball without stopping, screen the screener, the "little-big" screen (a guard screens a big to force a mismatch), and always a safety catch away from the basket.', label: 'convention', sources: ['wabc-blob'] },
        { text: 'The inbounder: "fake a pass to make a pass", step back from the baseline if the defender is right on it, and be a scoring option after the pass.', label: 'convention', sources: ['wabc-blob'] },
        { text: 'NBA coaches on after-timeout plays: Rick Carlisle, "you better get the ball inbounds"; good ATOs move the defence away from the eventual shooter and have the next option ready as soon as one is taken away.', label: 'convention', sources: ['aldridge17'] },
      ],
      check: [
        { id: 'c15.2-1', kind: 'mc', lesson: 1, prompt: 'The defender is tight on your inbounder at the baseline. FIBA\'s tip?', options: ['Step back from the line', 'Throw it off the defender', 'Call timeout every time'], answer: 0, explain: 'Step back to create a passing angle; fake a pass to make a pass.' },
      ],
    },
    {
      title: 'The box BLOB and screen the screener',
      objective: 'Run a box BLOB with layered options.',
      read: [{ source: 'hch-blob' }],
      ideas: [
        { text: 'Screen the screener (STS, also called "Triangle") is one of the most common NBA BLOB actions: a shooter back-screens for a player near the free-throw line who looks for a layup, then the shooter comes off a screen himself.', label: 'convention', sources: ['hch-blob'] },
        { text: '"When teams try and jump out on the action for the shooter, this can leave the inbounder open for a cut." Every option is built to punish the defence\'s answer to the one before.', label: 'convention', sources: ['hch-blob'] },
        { text: 'NBA variations: the Heat run it high; the Pelicans add a double screen and slip; the Mavericks cut straight to the rim against switching, then post their star.', label: 'convention', sources: ['hch-blob'] },
      ],
      scenes: [
        { title: 'Box BLOB on The Floor', caption: 'Step through: back screen for the layup, screen the screener for the three, corner safety outlet.', floor: { set: 'boxSts', scheme: 'man', sets: [BOX_STS] } },
      ],
      check: [
        { id: 'c15.3-1', kind: 'mc', lesson: 2, prompt: 'In screen the screener, who receives the second screen?', options: ['The player who set the first screen', 'The inbounder', 'The corner safety'], answer: 0, explain: 'The first screener gets screened.' },
      ],
      coachIt: 'Install one box BLOB with three options and a safety. Run it 5-on-5 and chart which option the defence took away first.',
    },
    {
      title: 'SLOBs and measuring inbound plays',
      objective: 'Run a sideline play with decoys and know what good inbound efficiency looks like.',
      read: [{ source: 'smither18' }, { source: 'sperber19' }, { source: 'hudl19' }],
      ideas: [
        { text: 'Raptors short-clock SLOB: from an angled box, a decoy wing zippers up, the target uses a rip screen to cut toward the ball, the screener slips for a lob if the defence doubles, and the last option is a handoff with the inbounder.', label: 'convention', sources: ['smither18'] },
        { text: 'Why it works: the defence gets "tugged north-south and east-west", so one coverage mistake is enough.', label: 'convention', sources: ['smither18'] },
        { text: 'Hoop Vision (college data): BLOBs averaged 0.84 points per play, almost the same as other half-court plays (0.85). Team BLOB and half-court efficiency correlated only moderately (r = 0.50).', label: 'research', sources: ['sperber19'] },
        { text: 'Some defences forced turnovers on 30% or more of BLOBs; Stephen F. Austin (2015) put its tallest player on the inbounder and switched everything else.', label: 'research', sources: ['sperber19'] },
        { text: 'Hudl\'s benchmarks: about 1.2 points per BLOB/SLOB for a top college team, about 0.9 for strong high school teams. These are rules of thumb from coaches, not a dataset.', label: 'contested', sources: ['hudl19'] },
      ],
      scenes: [
        { title: 'SLOB on The Floor', caption: 'Step through: decoy zipper, rip screen for the target, slip for the lob.', floor: { set: 'slobBox', scheme: 'man', sets: [SLOB] } },
      ],
      check: [
        { id: 'c15.4-1', kind: 'mc', lesson: 3, prompt: 'Compared with other half-court plays, how efficient were college BLOBs in Hoop Vision\'s data?', options: ['Much better', 'About the same (0.84 vs 0.85)', 'Much worse'], answer: 1, explain: 'Nearly identical points per play.' },
      ],
    },
  ],
  test: [
    { id: 't15-1', kind: 'mc', lesson: 0, prompt: 'How long does the inbounder have to release the ball?', options: ['3 seconds', '5 seconds', '8 seconds'], answer: 1, explain: 'FIBA Article 17.3.1.', sources: ['fiba26-in'] },
    { id: 't15-2', kind: 'mc', lesson: 0, prompt: 'After a made basket, the inbounder may...', options: ['Run along the endline or move back', 'Step onto the court', 'Take 10 seconds'], answer: 0, explain: 'Article 17.2.10; the 5-second count still applies.', sources: ['fiba26-in'] },
    { id: 't15-3', kind: 'mc', lesson: 0, prompt: 'With 1:30 left in the 4th, a defender reaches over the line for the first time. Under FIBA rules...', options: ['Technical foul', 'Warning first, technical on a repeat', 'No rule'], answer: 1, explain: 'Article 17.3.3.', sources: ['fiba26-in'] },
    { id: 't15-4', kind: 'short', lesson: 0, prompt: 'Explain why sideline plays matter so much in the last two minutes under FIBA rules.', answer: 'After a timeout, the team with a backcourt throw-in can choose to inbound in the frontcourt, so a SLOB starts the last possessions.', explain: 'Article 17.2.4.', sources: ['fiba26-in'] },
    { id: 't15-5', kind: 'mc', lesson: 1, prompt: 'What is the first job of any BLOB, per FIBA\'s coaching manual?', options: ['Score a three', 'Get the ball in safely', 'Draw a foul'], answer: 1, explain: 'A violation is almost always better than an interception.', sources: ['wabc-blob'] },
    { id: 't15-6', kind: 'mc', lesson: 1, prompt: 'A "little-big" screen is...', options: ['A guard screening for a big to create a mismatch', 'A big screening a big', 'A screen at half court'], answer: 0, explain: 'FIBA manual building block.', sources: ['wabc-blob'] },
    { id: 't15-7', kind: 'mc', lesson: 1, prompt: 'Why does every BLOB need a "safety catch" away from the basket?', options: ['So the ball can still be inbounded if every scoring option is covered', 'To shoot a half-court shot', 'It is a rule'], answer: 0, explain: 'Get it in first.', sources: ['wabc-blob'] },
    { id: 't15-8', kind: 'mc', lesson: 2, prompt: 'In STS, the defence jumps out hard on the shooter. Who is often open?', options: ['The inbounder, cutting', 'Nobody', 'The coach'], answer: 0, explain: 'Half Court Hoops: the inbounder can be open for a cut.', sources: ['hch-blob'] },
    { id: 't15-9', kind: 'short', lesson: 2, prompt: 'Name the first two options in a box BLOB screen-the-screener.', answer: 'A back screen for a cutter to the rim (layup), then a screen for the original screener (shot at the top); plus a safety and the inbounder.', explain: 'Layered options.', sources: ['hch-blob'] },
    { id: 't15-10', kind: 'mc', lesson: 3, prompt: 'In the Raptors SLOB, what is the zipper cut for?', options: ['A decoy that drags the defence', 'The main shot', 'Getting back on defence'], answer: 0, explain: 'The decoy wing pulls attention away from the target.', sources: ['smither18'] },
    { id: 't15-11', kind: 'mc', lesson: 3, prompt: 'Stephen F. Austin\'s BLOB defence in 2015?', options: ['Tallest player on the inbounder, switch everything else', 'Zone with nobody on the ball', 'Full-court press'], answer: 0, explain: 'And they forced turnovers on 30%+ of BLOBs.', sources: ['sperber19'] },
    { id: 't15-12', kind: 'short', lesson: 3, prompt: 'How would you know if your inbound plays are working?', answer: 'Chart points per BLOB/SLOB (and turnovers) over several games; compare with your half-court efficiency and benchmarks around 0.9 for strong high school teams; drop plays that don\'t produce.', explain: 'Track it like special teams.', sources: ['hudl19', 'sperber19'] },
  ],
}
