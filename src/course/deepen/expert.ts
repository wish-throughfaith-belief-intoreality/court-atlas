import type { FloorSet } from '../../floor/engine'
import type { Lesson, Question, Source } from '../types'

/** Expert-level additions: the Carleton weak-hand defence (Module 13) and shooting biomechanics (Module 4). */
const OPENED = '2026-12-14'

// ---------- Module 13: force the weak hand ----------

/** Swing to the offense's right wing, drive (forced middle), kick back to the left. Data x < 50 is the offense's left. */
export const WEAK_DEMO: FloorSet = {
  id: 'weakDemo', name: 'Weak-hand demo: swing right, drive, kick left', desc: 'Watch the defence change shape as the ball crosses the middle.',
  beats: [
    { off: [[50, 62], [12, 18], [88, 18], [26, 48], [74, 46]], ball: [50, 62], pass: 'swing',
      act: 'Ball at the top', note: 'Up top, forcing left sends the ball toward the offense\'s left side, where the defence plays no-middle.' },
    { off: [[50, 62], [12, 18], [88, 18], [26, 48], [74, 46]], ball: [74, 46], types: { 4: 'drive' },
      act: 'Swing to the right wing', note: 'Right side: left hand means the middle. The on-ball defender shades the right hand; the help is packed in the gaps.' },
    { off: [[50, 62], [12, 18], [88, 18], [26, 48], [58, 30]], ball: [58, 30], pass: 'kick',
      act: 'Driven left, into the pack', note: 'The drive goes where the defence wants it: into the middle, toward the help, with the left hand.' },
    { off: [[50, 62], [12, 18], [88, 18], [26, 48], [58, 30]], ball: [26, 48],
      act: 'Kick to the left wing', note: 'Back on the left side, the defence returns to no-middle and sends this catch to the sideline.' },
  ],
}

export const WEAK_SOURCES: Source[] = [
  { id: 'sperber20', author: 'Sperber, J.', year: '2020', title: 'O Canada! (HV Weekly: 8/23/2020)', publisher: 'Hoop Vision', url: 'https://hoopvision.substack.com/p/o-canada-hv-weekly-8232020', opened: OPENED, kind: 'film' },
  { id: 'johannsen-left', author: 'Johannsen, E.', year: 'n.d.', title: 'Defence: Forcing left', publisher: 'Basketball Systems, Skills & Drills', url: 'https://www.hoopsplaybook.ca/defences/forcing_left.html', opened: OPENED, kind: 'article' },
]

export const WEAK_LESSON: Lesson = {
  title: 'Force the weak hand (Carleton)',
  objective: 'Explain how forcing every driver to his weak hand becomes no-middle on one side and pack line on the other, and when it is worth it.',
  read: [{ source: 'sperber20', note: 'watch the embedded film session' }, { source: 'johannsen-left', note: 'help rules for a force-left shell' }],
  ideas: [
    { text: 'Yes, it exists. Carleton (U Sports, Dave Smart) forces right-handed drivers to their left hand and left-handers to their right. Hoop Vision\'s film study says it usually looks like a pack line on the right side of the floor and like no-middle on the left.', label: 'convention', sources: ['sperber20'] },
    { text: 'Why the two looks: for a right-hander, "left" points at the sideline when the ball is on the offense\'s left side, and at the middle when it is on the right. One rule, two shapes. That geometric reading is ours.', label: 'convention', sources: ['sperber20'] },
    { text: 'Smart: "Our defense is based on the individual players and what they like and don\'t like doing", and calling it a weak-hand defence oversimplifies: "we\'re not forcing anybody anywhere early." The main target is passing: forcing the weak hand makes on-time, on-target passes, especially skips to the corner, harder.', label: 'convention', sources: ['sperber20'] },
    { text: 'On ball screens Carleton changes coverage during games but tends to go under, with a "shock and under": the big jumps out briefly while the guard slides under, inviting pull-up twos.', label: 'convention', sources: ['sperber20'] },
    { text: 'Results: 15 of the last 18 U Sports titles and over 94% wins since 2000 (as of 2020). Jay Wright: "Their defensive system is the most unique I\'ve seen," and he asked Smart to teach it to his staff.', label: 'convention', sources: ['sperber20'] },
    { text: 'Force-left shells deny the attacking right, help from the back of the defence, and are vulnerable to backdoor cuts and quick reversal (Johannsen). A left-handed driver is forced right instead.', label: 'convention', sources: ['johannsen-left'] },
    { text: 'The Floor\'s "Force weak hand" scheme is our model of this idea, built from the description above and the no-middle rules you already know. It is not Carleton\'s playbook.', label: 'contested', sources: ['sperber20'] },
  ],
  data: [{
    title: 'Did the force actually work?', kind: 'measured', sample: 'Hoop Vision (Sperber, 2020), play-type data for the 2019-20 season.',
    columns: ['Defence', 'Share of opponent isolations or drives going left', 'Comparison'],
    rows: [['Carleton (isolations)', '64%', 'OUA league average 52.4%'], ['Texas Tech, no-middle (drives)', '51%', 'No direction forced by hand'], ['Virginia, pack line (drives)', '48%', 'No direction forced by hand']],
    takeaways: ['Carleton moved isolations about 12 points to the left of its league\'s average: a real, measurable effect.', 'Pack line and no-middle teams end up near 50/50, because they force by court position, not by hand.', 'The article gives no efficiency split for left vs right drives, so we cannot say how many points it saved.'],
    caveat: 'One team, one season, U Sports competition. Data on direction, not on points.',
    sources: ['sperber20'],
  }],
  scenes: [
    { title: 'One rule, two shapes', caption: 'Step through. At the top and on the left wing the defence plays no-middle; when the ball swings to the right wing it packs in and lets the drive come middle, left-handed. Remember: the court is drawn with the basket at the bottom, so the offense\'s left is on the right of your screen.', floor: { set: 'weakDemo', scheme: 'weak', sets: [WEAK_DEMO] } },
    { title: 'Same action, plain no-middle', caption: 'Compare with ordinary no-middle on the same play: it forces the sideline on both wings.', floor: { set: 'weakDemo', scheme: 'nomid', sets: [WEAK_DEMO] } },
  ],
  check: [
    { id: 'c13.5-1', kind: 'mc', lesson: 4, prompt: 'Forcing a right-hander left on the offense\'s right wing sends him...', options: ['Toward the middle, into packed help', 'Toward the sideline', 'Toward the baseline'], answer: 0, explain: 'That is why Carleton looks like a pack line on the right side.' },
    { id: 'c13.5-2', kind: 'mc', lesson: 4, prompt: 'What does Hoop Vision say Carleton\'s force is mainly trying to take away?', options: ['On-time, on-target passing, especially skips to the corner', 'Layups only', 'Free throws'], answer: 0, explain: 'Forcing the weak hand disrupts passing more than scoring.' },
  ],
  coachIt: 'Chart 20 of an opponent\'s drives from film: which hand, which side. If most of their guards are right-handed and drive right, try forcing left for one quarter and count again.',
}

export const WEAK_TEST: Question[] = [
  { id: 't13-w4', kind: 'place', lesson: 4, prompt: 'Weak-hand defence, ball on the offense\'s right wing. Place X5, on the ball.', floor: { set: 'weakDemo', scheme: 'weak', beat: 1, sets: [WEAK_DEMO] }, hide: 4, tolerance: 1.75, explain: 'From The Floor\'s weak-hand model: shade the right hand and send him left, into the middle.' },
  { id: 't13-w1', kind: 'mc', lesson: 4, prompt: 'Hoop Vision: what share of opponent isolations went left against Carleton?', options: ['64%, against a league average of 52.4%', '90%', '50%'], answer: 0, explain: 'Sperber (2020).', sources: ['sperber20'] },
  { id: 't13-w2', kind: 'mc', lesson: 4, prompt: 'Which coach built the force-the-weak-hand system at Carleton?', options: ['Dave Smart', 'Tony Bennett', 'Chris Beard'], answer: 0, explain: 'Smart later became director of basketball operations.', sources: ['sperber20'] },
  { id: 't13-w3', kind: 'short', lesson: 4, prompt: 'Explain why one "force left" rule looks like no-middle on one side and pack line on the other.', answer: 'For a right-hander, left points toward the sideline when the ball is on the offense\'s left side (so the defence plays no-middle) and toward the middle when it is on the right side (so the help packs in and waits).', explain: 'Geometric reading of Hoop Vision\'s description (ours).', sources: ['sperber20'] },
]
export const WEAK_PRACTICE: Question[] = [
  { id: 'p13-w4', kind: 'place', lesson: 4, prompt: 'Weak-hand defence, ball swung to the offense\'s right wing. Place X5, on the ball.', floor: { set: 'weakDemo', scheme: 'weak', beat: 1, sets: [WEAK_DEMO] }, hide: 4, tolerance: 1.75, explain: 'From The Floor\'s weak-hand model: X5 shades the driver\'s right hand, so the only way is left, into the middle where the help waits.' },
  { id: 'p13-w5', kind: 'place', lesson: 4, prompt: 'Weak-hand defence, ball on the offense\'s right wing. Place X4, guarding the offense\'s left wing, two passes away.', floor: { set: 'weakDemo', scheme: 'weak', beat: 1, sets: [WEAK_DEMO] }, hide: 3, tolerance: 1.75, explain: 'From The Floor\'s model: sink toward the middle, where the forced drive is heading.' },
  { id: 'p13-w1', kind: 'mc', lesson: 4, prompt: 'Step through the board to the swing (beat 2). Where is the on-ball defender, and why?', options: ['On the driver\'s right hand, so the only way is left, into the middle', 'Between the driver and the sideline', 'Behind the driver'], answer: 0, explain: 'On the right side, forcing left means forcing middle.', floor: { set: 'weakDemo', scheme: 'weak', sets: [WEAK_DEMO] }, sources: ['sperber20'] },
  { id: 'p13-w2', kind: 'mc', lesson: 4, prompt: 'The opponent\'s best guard is left-handed. What does a Carleton-style defence do with him?', options: ['Force him right, his weak hand', 'Force him left like everyone else', 'Double-team every catch'], answer: 0, explain: 'The force follows each player\'s weak hand.', sources: ['sperber20', 'johannsen-left'] },
  { id: 'p13-w3', kind: 'short', lesson: 4, prompt: 'Name two ways an offence could beat a force-left defence.', answer: 'Backdoor cuts against the denial of the attacking right, quick ball reversal before the weak side is set, or using ball screens to get the handler back to his strong hand.', explain: 'Johannsen lists backdoors and quick reversal; the ball-screen idea is our inference.', sources: ['johannsen-left'] },
]

// ---------- Module 4: ball path, the dip and the legs ----------

export const SHOT_SOURCES: Source[] = [
  { id: 'penner21', author: 'Penner, L. S. J.', year: '2021', title: 'Mechanics of the jump shot: The "dip" increases the accuracy of elite basketball shooters', publisher: 'Frontiers in Psychology, 12, 658102', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8273237', opened: OPENED, kind: 'research' },
  { id: 'okazaki12', author: 'Okazaki, V. H. A., & Rodacki, A. L. F.', year: '2012', title: 'Increased distance of shooting on basketball jump shot', publisher: 'Journal of Sports Science & Medicine, 11(2), 231–237', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3737873', opened: OPENED, kind: 'research' },
  { id: 'cabarkapa22', author: 'Cabarkapa, D., Fry, A. C., Cabarkapa, D. V., Myers, C. A., Jones, G. T., Philipp, N. M., Yu, D., & Deane, M. A.', year: '2022', title: 'Differences in biomechanical characteristics between made and missed jump shots in male basketball players', publisher: 'Biomechanics, 2(3), 352–360', url: 'https://mdpi.com/2673-7078/2/3/28', opened: OPENED, kind: 'research' },
  { id: 'chen26', author: 'Chen et al.', year: '2026', title: 'Effects of playing experience on joint kinetics and ball-release velocity in mid- and long-range basketball jump shots', publisher: 'PeerJ, 14, e20757', url: 'https://peerj.com/articles/20757', opened: OPENED, kind: 'research' },
]

export const SHOT_LESSON: Lesson = {
  title: 'Ball path, the dip and the legs',
  objective: 'Explain what research shows about the ball\'s path before the set point, how the legs feed the arms, and which shooting claims are still lore.',
  read: [{ source: 'penner21', note: 'the only study we found on the dip' }, { source: 'okazaki12', note: 'what changes as the shot gets longer' }, { source: 'cabarkapa22' }],
  ideas: [
    { text: 'The dip: lowering the ball below the shooting pocket (toward the waist or thighs) before it rises into the shot. Penner (2021) had 36 elite Manitoba players (18 university, 18 high school) shoot 20 dipped and 20 non-dipped shots from four distances. Dipped shots scored about 7–9% better on a shot-quality scale, and even habitual non-dippers improved with it.', label: 'research', sources: ['penner21'] },
    { text: 'Penner did not measure energy, power, efficiency or release time. The paper calls itself a foundation for future studies; the researcher was also a coach who taught the dip.', label: 'contested', sources: ['penner21'] },
    { text: 'As shots get longer (2.8 m to 6.4 m), expert shooters kept their leg angles and leg speeds about the same, while elbow and shoulder speeds rose sharply. Close shots were released after the top of the jump; long shots on the way up. The authors suggest energy from the jump is passed to the arms, but they inferred that rather than measured it.', label: 'research', sources: ['okazaki12'] },
    { text: 'Made threes vs missed threes (29 players, 580 shots): made shots had a higher release angle (53° vs 48°), a more upright hip angle, a higher elbow and a higher jump (heel height). Knee, ankle and shoulder angles did not differ.', label: 'research', sources: ['cabarkapa22'] },
    { text: 'Experienced college shooters produced more peak power at the knee than novices (9.08 vs 7.27 W/kg from 4.8 m), and release speed rose about 13–16% from 4.8 m to 6.75 m in both groups.', label: 'research', sources: ['chen26'] },
    { text: 'So, "the ball should come up in front of the hips to maximise energy efficiency"? The dip part has one supportive study, on accuracy. "Energy efficiency" has not been measured in any study here. The legs-to-arms transfer is a reasonable inference from Okazaki and Rodacki, not a finding. Treat it as a good cue with partial evidence.', label: 'contested', sources: ['penner21', 'okazaki12'] },
  ],
  data: [
    { title: 'Dip vs no dip (shot quality, 1–6 scale)', kind: 'study', sample: 'Penner (2021): 36 elite male Manitoba players, 20 dipped and 20 non-dipped shots at each distance.',
      columns: ['Distance', 'High school: dip', 'High school: no dip', 'University: dip', 'University: no dip'],
      rows: [['3.1 m', 4.79, 4.57, 5.03, 4.52], ['4.9 m', 4.41, 4.11, 4.85, 4.45], ['6.0 m', 4.25, 3.8, 4.48, 4.13], ['6.75 m', 4.29, 3.47, 4.38, 4.02]],
      takeaways: ['The dip helped at every distance in both groups, and the gap was biggest for high schoolers at the three-point line (4.29 vs 3.47).', 'Shot quality is a rating of how the shot entered, not makes alone.'],
      caveat: 'One study, men only, one province, only 5 high-school non-dippers, no defence, release speed not measured.',
      sources: ['penner21'] },
    { title: 'What changes as the shot gets longer', kind: 'study', sample: 'Okazaki and Rodacki (2012): 10 expert male players, jump shots from 2.8, 4.6 and 6.4 m.',
      columns: ['Measure', '2.8 m', '4.6 m', '6.4 m'],
      rows: [['Accuracy', '59%', '—', '37%'], ['Release speed (m/s)', 4.39, 5.75, 6.89], ['Release height (m)', 2.46, 2.38, 2.33], ['Elbow speed at release (°/s)', 539, 645, 742], ['Shoulder speed at release (°/s)', 223, 273, 347], ['Leg joint angles and speeds', 'no significant change', '', ''], ['Release timing', 'after jump peak', 'on the way up', 'on the way up']],
      takeaways: ['Range comes from the arms speeding up and releasing earlier in the jump, not from a different leg action.', 'Teaching reading (ours): for long shots, release on the way up so the jump\'s upward speed adds to the ball.'],
      caveat: 'Ten experts; accuracy at 4.6 m not reported in the abstract we read.',
      sources: ['okazaki12'] },
    { title: 'Claim check: shooting cues', kind: 'lore', sample: 'Common coaching cues compared with the studies in this lesson.',
      columns: ['Cue', 'Status', 'Evidence'],
      rows: [['"Dip the ball before you shoot"', 'Partly supported', 'One study: about 7–9% better shot quality (Penner, 2021)'], ['"Ball rises in front of the hips for energy efficiency"', 'Lore (mechanism untested)', 'Energy efficiency not measured; leg-to-arm transfer inferred (Okazaki & Rodacki, 2012)'], ['"Use your legs for range"', 'Partly supported', 'Leg action stayed the same with distance; arm speed rose (Okazaki & Rodacki, 2012); experienced shooters had more knee power (Chen et al., 2026)'], ['"Higher arc on threes"', 'Supported', 'Made threes released at 53° vs 48° for misses (Cabarkapa et al., 2022)']],
      takeaways: ['A cue can be useful before the science catches up. Say which part is measured when you teach it.'],
      sources: ['penner21', 'okazaki12', 'chen26', 'cabarkapa22'] },
  ],
  check: [
    { id: 'c4.6-1', kind: 'mc', lesson: 5, prompt: 'In Penner (2021), what happened to shot quality when players dipped?', options: ['It rose by about 7–9%', 'It fell', 'No change'], answer: 0, explain: 'Both high school and university players.' },
    { id: 'c4.6-2', kind: 'mc', lesson: 5, prompt: 'As shots got longer in Okazaki and Rodacki (2012), what changed most?', options: ['Arm speed and release timing', 'Knee bend', 'Foot position'], answer: 0, explain: 'Leg angles and speeds did not change significantly.' },
  ],
  coachIt: 'Film one shooter from the side with phone slow-motion: 10 shots from the free-throw line, 10 from three. Mark whether they dip, and whether the long shots leave the hand on the way up.',
}

export const SHOT_TEST: Question[] = [
  { id: 't4-s1', kind: 'mc', lesson: 5, prompt: 'Which of these did Penner (2021) NOT measure?', options: ['Energy efficiency or release time', 'Shot quality', 'Distance'], answer: 0, explain: 'So "the dip is more efficient" is untested.', sources: ['penner21'] },
  { id: 't4-s2', kind: 'mc', lesson: 5, prompt: 'Made threes in Cabarkapa et al. (2022) had a release angle of about...', options: ['53°, vs 48° for misses', '40°', '70°'], answer: 0, explain: 'Plus higher elbow and jump.', sources: ['cabarkapa22'] },
  { id: 't4-s3', kind: 'short', lesson: 5, prompt: 'A player asks, "Is it true the ball should come up from my hips for energy?" Give an honest two-part answer.', answer: 'Dipping the ball toward the waist before shooting improved shot quality by about 7–9% in one study. But no study here measured energy efficiency, and the legs-to-arms transfer is an inference, so treat it as a good cue, not a proven mechanism.', explain: 'Penner (2021); Okazaki & Rodacki (2012).', sources: ['penner21', 'okazaki12'] },
]
export const SHOT_PRACTICE: Question[] = [
  { id: 'p4-s1', kind: 'mc', lesson: 5, prompt: 'Your shooter is short on threes but fine at the free-throw line. Using Okazaki and Rodacki, what is the first thing to look at?', options: ['Whether the ball leaves on the way up, with faster arm extension', 'A deeper knee bend', 'A wider stance'], answer: 0, explain: 'Long shots were released earlier in the jump with faster elbow and shoulder speed; leg action did not change.', sources: ['okazaki12'] },
  { id: 'p4-s2', kind: 'mc', lesson: 5, prompt: 'Which group in Penner (2021) gained the most from the dip at the three-point line?', options: ['High schoolers (4.29 vs 3.47)', 'University players', 'Neither'], answer: 0, explain: 'The biggest gap in the table.', sources: ['penner21'] },
]
