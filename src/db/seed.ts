import type { Edge, Item, Place } from '../core/types'

// Seed content: the 12 Spine stops from the blueprint, one place each, with
// cue cards. This is a first draft written by Claude. Papers named here are
// cited from memory and should be checked before you lean on them. Edit
// anything that does not match how you coach; the app lets you edit cards.

const ACCEPTED = '2026-12-13T00:00:00.000Z'

type SeedPlace = Omit<Place, 'acceptedAt'> & { cards: Omit<Item, 'placeId' | 'type'>[] }

const P: SeedPlace[] = [
  {
    id: 'skills-learned', spine: 1, region: 'learning', tier: 'basics', kind: 'concept',
    title: 'How skills are learned',
    summary: 'Practice that sticks versus practice that only looks good. Performance is what you see today; learning is what is still there next week and shows up in games.',
    evidence: 'evidence',
    sourceNote: 'Shea & Morgan (1979); Barreiros et al. (2007); Roediger & Karpicke (2006); Soderstrom & Bjork (2015). Cited from memory: verify.',
    guessPrompt: 'Two groups take 60 shots. Group A takes 20 in a row from each of 3 spots. Group B changes spot every shot. Which group shoots better today, and which shoots better a week later?',
    guessAnswer: 'Group A usually shoots better today. Group B usually holds up as well or better a week later. In real sport settings that later advantage is smaller and less reliable than in lab studies, so treat it as a lean, not a law.',
    teach: [
      'Learning and performance are different things. Performance is how well players do right now; learning is what persists and transfers to a new day or a game. Practice can raise one and leave the other flat.',
      'Blocked practice (same skill, many reps in a row) makes performance look good during practice. Mixed or random practice feels messier but tends to produce better retention. This is called contextual interference.',
      'Retrieval beats re-hearing. Making a player produce the answer ("what is your read here?") strengthens memory more than telling them again. This app runs on the same idea for you.',
    ],
    cards: [
      { id: 'sl-1', prompt: 'Blocked versus random practice: which looks better during the session, and which usually holds up better later?', answer: 'Blocked looks better during the session. Random or mixed usually holds up better on a later test (contextual interference). In applied sport the effect is smaller and less consistent than in the lab.', hints: ['Think about what "looks good" and "sticks" each measure.', 'Contextual interference: more mixing, more effort now.', 'Blocked = better today. Random = ...?'] },
      { id: 'sl-2', prompt: 'What is the difference between performance and learning?', answer: 'Performance is what you observe during practice. Learning is the relatively lasting change that shows up later, on a delay or in a new situation like a game.', hints: ['One is about now, one is about later.', 'Which one shows up in Friday\'s game?', 'Performance = during practice. Learning = ...'] },
      { id: 'sl-3', prompt: 'Why does making a player answer ("what\'s your read?") help more than telling them again?', answer: 'Retrieving information strengthens memory more than re-studying it (the testing effect). The effort of producing the answer is part of what makes it stick.', hints: ['What does the player have to do in each case?', 'The testing effect.', 'Producing an answer strengthens ... more than hearing it.'] },
    ],
  },
  {
    id: 'footwork-stance', spine: 2, region: 'fundamentals', tier: 'basics', kind: 'skill',
    title: 'Footwork and stance',
    summary: 'The base under every other skill: triple-threat, pivots, and how a player stops on a catch.',
    evidence: 'convention',
    sourceNote: 'Coaching convention and the travelling rule (NFHS-style wording; check your league\'s rulebook).',
    guessPrompt: 'A player catches the ball on the move and lands right foot, then left foot. Which foot is their pivot foot, and what if they had landed both feet at once?',
    guessAnswer: 'Landing 1-2 (stride stop), the first foot down (right) is the pivot. Landing both feet together (jump stop), they can choose either foot as the pivot.',
    teach: [
      'Triple-threat means the player can shoot, pass, or drive from the catch. Ball in the shooting pocket, knees bent, eyes on the rim, so the defender has to respect all three.',
      'A jump stop lands both feet at once and keeps both pivot options. A stride stop lands one foot then the other, and the first foot becomes the pivot.',
      'Front pivot turns forward toward the basket or a target. Reverse pivot swings the body away from pressure to protect the ball.',
    ],
    cards: [
      { id: 'fs-1', prompt: 'Triple-threat: what are the three threats, and what does the stance look like?', answer: 'Shoot, pass, drive. Knees bent, feet about shoulder-width, ball in the shooting pocket near the hip, eyes up to the rim.', hints: ['What can a player do with the ball from a catch?', 'Three verbs. Then: where is the ball, where are the eyes?', 'Shoot, pass, ... and the ball sits in the ...'] },
      { id: 'fs-2', prompt: 'Jump stop versus stride stop: which foot can be the pivot after each?', answer: 'Jump stop (both feet land together): either foot can be the pivot. Stride stop (1-2): the first foot down is the pivot.', hints: ['Count how many feet hit the floor first.', 'Two feet at once keeps options open.', 'Jump stop = either foot. Stride stop = ...'] },
      { id: 'fs-3', prompt: 'When would you teach a reverse pivot instead of a front pivot?', answer: 'Reverse (back) pivot swings the body away from pressure to protect the ball or open a passing angle. Front pivot turns forward to face the basket or attack.', hints: ['Where is the defender in each case?', 'One protects the ball, one faces up.', 'Reverse = away from pressure. Front = ...'] },
    ],
  },
  {
    id: 'shooting-form', spine: 3, region: 'fundamentals', tier: 'basics', kind: 'skill',
    title: 'Shooting form and its biomechanics',
    summary: 'The shot is a chain: force starts at the floor and flows up through legs, hips, shoulder, elbow and wrist.',
    evidence: 'convention',
    sourceNote: 'Kinetic-chain description is standard biomechanics teaching. External focus cueing: Wulf (2013), cited from memory.',
    guessPrompt: 'Late in practice a player\'s shots keep falling short. Is the first thing to check the arm or the legs?',
    guessAnswer: 'The legs. Most of the shot\'s distance comes from the lower body; tired legs are the usual reason shots fall short, and players often compensate by pushing with the arm, which wrecks the release.',
    teach: [
      'A jump shot is a kinetic chain: legs, then hips and trunk, then shoulder, elbow, wrist and fingers. Each segment passes force to the next.',
      'Short shots late in practice usually mean the legs stopped contributing. Fixing the arm first treats the symptom.',
      'Arc gives the ball more room to go in, because a steeper entry makes the hoop effectively wider. Very flat shots need near-perfect distance.',
    ],
    cards: [
      { id: 'sf-1', prompt: 'Name the order of the kinetic chain in a jump shot.', answer: 'Legs, then hips and trunk, then shoulder, elbow, and finally wrist and fingers. Force flows from the floor up.', hints: ['Where does the force start?', 'Ground up: big segments to small ones.', 'Legs, hips, ... wrist.'] },
      { id: 'sf-2', prompt: 'What does more arc buy a shooter?', answer: 'A steeper entry angle makes the rim effectively larger from the ball\'s point of view, so small distance errors still go in. Flat shots need near-perfect distance.', hints: ['Picture the hoop from above versus from the side.', 'Entry angle and the size of the target.', 'Steeper entry = the rim looks ...'] },
      { id: 'sf-3', prompt: 'Give an external-focus cue and an internal-focus cue for a shot. Which does the research tend to favour?', answer: 'Internal: "snap your wrist", "elbow in". External: "drop it over the front of the rim", "high arc". External focus cues usually produced better learning in experiments (Wulf, 2013).', hints: ['One cue is about the body, one about the effect on the ball or rim.', 'Body part versus result.', 'Internal = "snap your wrist". External = "..."'] },
    ],
  },
  {
    id: 'handling-finishing', spine: 4, region: 'fundamentals', tier: 'basics', kind: 'skill',
    title: 'Ball handling and finishing',
    summary: 'Keep the ball safe on the way to the rim, then pick the finish that fits the defence.',
    evidence: 'convention',
    sourceNote: 'Coaching convention.',
    guessPrompt: 'Driving on the right side, with a defender on your left hip: which hand do you finish the layup with, and why?',
    guessAnswer: 'Usually the right hand, the hand away from the defender, so your body shields the ball. Most coaches call it the outside hand.',
    teach: [
      'Low and eyes up: a low dribble spends less time exposed and is easier to control, and eyes up lets the handler see help and open teammates.',
      'Finish with the hand away from the defender so the body protects the ball.',
      'One-foot finishes keep speed and beat the defence there. Two-foot finishes give balance, absorb contact, and allow pump fakes and pivots.',
    ],
    cards: [
      { id: 'hf-1', prompt: 'Why teach "low and eyes up" for dribbling?', answer: 'A low dribble spends less time exposed and is quicker to control. Eyes up lets the handler see help defence and open teammates.', hints: ['What can a defender reach?', 'Time in the air, and what the eyes are for.', 'Low = less time exposed. Eyes up = ...'] },
      { id: 'hf-2', prompt: 'One-foot versus two-foot finish: when does each fit?', answer: 'One foot: speed, beating the defence to the rim from further out. Two feet: balance, absorbing contact, and the option to pump fake or pivot.', hints: ['What does each trade away?', 'Speed versus balance.', 'One foot = speed. Two feet = ...'] },
      { id: 'hf-3', prompt: 'Which hand finishes the layup, and what is the principle?', answer: 'The hand away from the defender (usually the outside hand), so the body shields the ball.', hints: ['Where is the defender?', 'Use the body as a wall.', 'Right side with defender on the left: ... hand.'] },
    ],
  },
  {
    id: 'onball-help-defense', spine: 5, region: 'defense', tier: 'basics', kind: 'concept',
    title: 'On-ball and help-side defense',
    summary: 'Pressure the ball, and position everyone else by how many passes away they are.',
    evidence: 'convention',
    sourceNote: 'Coaching convention (pack-line, man-to-man shell). Teams differ on exact positions.',
    guessPrompt: 'The ball is on the right wing. Where should the defender guarding the opposite (left) wing stand?',
    guessAnswer: 'Off their player and toward the ball, near the middle of the floor (on or near the help line), in a position where they can see both the ball and their player.',
    teach: [
      'Ball-you-man: every off-ball defender stands in the triangle between the ball and their player, seeing both.',
      'One pass away: closer to your player, in a gap or denial position depending on your system. Two passes away: sink to help, near the middle of the floor.',
      'On the ball: low stance, wide base, active hands, and keep the ball in front. Which way to force the ball (sideline or middle) is a team rule, and coaches disagree on it.',
    ],
    cards: [
      { id: 'od-1', prompt: 'Ball on the wing: where is the weak-side defender?', answer: 'Off their player toward the ball, on or near the help line in the middle of the floor, seeing both ball and player.', hints: ['Where is the ball? Where is their player?', 'Think "help line".', 'Two passes away means sink to ...'] },
      { id: 'od-2', prompt: 'What does "ball-you-man" mean?', answer: 'Position yourself between the ball and your player, seeing both, closer to your player the closer they are to the ball.', hints: ['Three points in a line, or a triangle.', 'The defender is the middle point.', 'Ball, then you, then ...'] },
      { id: 'od-3', prompt: 'One pass away versus two passes away: how does position change?', answer: 'One pass away: closer to your player, in the gap or denying. Two passes away: sink toward the middle to help on drives.', hints: ['How fast could your player get the ball?', 'Close to the ball = tight. Far = help.', 'One pass away = gap or deny. Two passes = ...'] },
    ],
  },
  {
    id: 'spacing-cutting', spine: 6, region: 'offense', tier: 'basics', kind: 'concept',
    title: 'Spacing and cutting rules',
    summary: 'Space so one defender cannot guard two, and cut off what the defence gives you.',
    evidence: 'convention',
    sourceNote: 'Coaching convention. The 15 to 18 foot spacing figure is a common guideline, not a measured optimum.',
    guessPrompt: 'Your wing is being denied hard: the defender is in the passing lane. What cut beats it?',
    guessAnswer: 'A backdoor cut: plant, then cut behind the defender to the basket.',
    teach: [
      'Good spacing (often taught as 15 to 18 feet apart) stops one defender from guarding two and opens driving lanes.',
      'Cut off the defence: if they deny, go backdoor. If they turn their head or sag to help, cut to the basket in front of them.',
      'When a teammate cuts, someone fills the spot they left, so the floor stays balanced.',
    ],
    cards: [
      { id: 'sc-1', prompt: 'Why space players roughly 15 to 18 feet apart?', answer: 'So one defender cannot guard two players, help has to travel further, and driving lanes stay open.', hints: ['What can one defender do if two attackers stand close?', 'Help distance.', 'Too close = one defender guards ...'] },
      { id: 'sc-2', prompt: 'Defender overplays the passing lane. Which cut?', answer: 'Backdoor cut behind the defender to the basket.', hints: ['Where is the open space?', 'Behind the defender.', 'Back...'] },
      { id: 'sc-3', prompt: 'A teammate cuts from the wing. What does the next player do?', answer: 'Fill the spot they left (replace), so spacing stays balanced and the cutter has an outlet.', hints: ['What happens to the empty spot?', 'Keep the floor balanced.', 'Cut, then ...'] },
    ],
  },
  {
    id: 'pick-and-roll', spine: 7, region: 'offense', tier: 'basics', kind: 'decision',
    title: 'The pick-and-roll, read from both sides',
    summary: 'The ball-handler and screener read the screen defender; the defence picks a coverage.',
    evidence: 'contested',
    sourceNote: 'Coverage choice (drop, hedge, switch, blitz) is contested: systems disagree and each has trade-offs.',
    guessPrompt: 'The ball-handler comes off a screen and the screener\'s defender jumps out high to stop them. Who is open first?',
    guessAnswer: 'Usually the screener rolling to the basket, because their defender left them to slow the ball.',
    teach: [
      'The key defender is the screener\'s defender. Their choice tells both attackers what to do.',
      'Drop (sits back): ball-handler can pull up or keep attacking. Hedge or blitz (jumps out): the screener rolls or pops and gets the ball. Switch: attack the mismatch.',
      'Coverage choice is contested. Each coverage gives something up, and good coaches disagree about which fits their players.',
    ],
    cards: [
      { id: 'pr-1', prompt: 'Screener\'s defender drops back toward the paint. What is the ball-handler\'s read?', answer: 'The pull-up jumper or keep attacking downhill; the space in front of the drop defender is open.', hints: ['Where is the space?', 'Between the ball and the drop defender.', 'Drop = pull-up or ...'] },
      { id: 'pr-2', prompt: 'Screener\'s defender hedges or blitzes. Who is open, and how does the ball get there?', answer: 'The screener: roll to the rim (or pop if they shoot). The ball-handler gets rid of it early, often with a pocket or over-the-top pass.', hints: ['Who left whom?', 'Two defenders on the ball means ...', 'Hedge or blitz = hit the ...'] },
      { id: 'pr-3', prompt: 'Name four pick-and-roll coverages in one line each.', answer: 'Drop: big sits back. Hedge: big jumps out then recovers. Blitz (trap): both defenders go at the ball. Switch: defenders swap assignments.', hints: ['Where does the big go in each?', 'Back, out-and-back, both on the ball, swap.', 'Drop, hedge, ..., ...'] },
    ],
  },
  {
    id: 'drill-types', spine: 8, region: 'drills', tier: 'basics', kind: 'concept',
    title: 'Drill types and when each fits',
    summary: 'Blocked, random, small-sided, constraints-led, and competitive drills each do a different job.',
    evidence: 'convention',
    sourceNote: 'Labels follow motor-learning terms; which drill fits when is mostly coaching convention.',
    guessPrompt: 'You want players to stop over-dribbling and move the ball. What rule could you add to a 3v3 game instead of telling them?',
    guessAnswer: 'A constraint such as no dribbling, or a limit of one or two dribbles, or points only for scores after a pass. The rule makes passing and cutting the solution without a lecture.',
    teach: [
      'Blocked drills repeat one skill. They fit the first exposure to a new movement or a quick fix.',
      'Random or mixed drills alternate skills. Small-sided games (like 3v3) add reads and give every player more touches.',
      'Constraints-led drills change the rules, space or task so the right solution emerges. Competitive drills keep score to add pressure.',
    ],
    cards: [
      { id: 'dt-1', prompt: 'When does a blocked drill fit best?', answer: 'Early in learning a new movement, or for a quick technical fix. It is weaker at building transfer to games.', hints: ['Who benefits most from many identical reps?', 'Beginners on a new movement.', 'Early learning, or a ...'] },
      { id: 'dt-2', prompt: 'What is a constraints-led drill? Give an example.', answer: 'A drill that changes rules, space or the task so the desired solution emerges. Example: 3v3 with no dribble to force passing and cutting.', hints: ['Change the game, not the instruction.', 'Rules, space, task.', 'Example: 3v3 with no ...'] },
      { id: 'dt-3', prompt: 'What do small-sided games add over 5v5 or line drills?', answer: 'More touches and decisions per player, with game-like reads and pressure.', hints: ['Count the touches.', 'Fewer players, more ...', 'Touches and ...'] },
    ],
  },
  {
    id: 'practice-plan', spine: 9, region: 'drills', tier: 'basics', kind: 'decision',
    title: 'Building a practice plan',
    summary: 'A 2 to 3 hour session built from short segments, each with one goal, one or two cues, and a way to measure it.',
    evidence: 'convention',
    sourceNote: 'Convention, with links to the learning places. Segment lengths are rules of thumb.',
    guessPrompt: 'Where in a practice do you put the teaching of a brand-new concept: the start, the middle, or the end?',
    guessAnswer: 'Most coaches teach new material early, after the warm-up, while players are fresh and attentive. Hard conditioning goes later or is built into competitive drills.',
    teach: [
      'Open with a warm-up that also protects players, such as a neuromuscular warm-up with landing and balance work.',
      'Keep segments short (often 8 to 15 minutes), each with one goal, one or two cues, and a measure.',
      'Teach new material while players are fresh; mix and compete later. Spread one skill across several short segments rather than one long block.',
    ],
    cards: [
      { id: 'pp-1', prompt: 'What does every practice segment need?', answer: 'One goal, one or two cues, and a way to measure it (score, makes, a count).', hints: ['Why does the segment exist?', 'Goal, cue, measure.', 'One goal, one or two ..., and a ...'] },
      { id: 'pp-2', prompt: 'Where does new teaching go in a practice, and why?', answer: 'Early, after the warm-up, while players are fresh and attentive.', hints: ['When is attention highest?', 'Before fatigue.', 'Early, after ...'] },
      { id: 'pp-3', prompt: 'Why spread one skill over two or three short segments instead of one long block?', answer: 'Spacing and mixing help retention, and short segments hold attention and keep quality high.', hints: ['Link to "How skills are learned".', 'Spacing and mixing.', 'Short and spread = better ...'] },
    ],
  },
  {
    id: 'feedback-communication', spine: 10, region: 'craft', tier: 'basics', kind: 'skill',
    title: 'Feedback and communication with teenagers',
    summary: 'One cue at a time, about the effect of the movement, and not after every single rep.',
    evidence: 'evidence',
    sourceNote: 'Wulf (2013) on attentional focus; Salmoni, Schmidt & Walter (1984) on feedback frequency. Cited from memory: verify.',
    guessPrompt: 'A player lands stiff on rebounds. Which cue is likely to work better: "bend your knees" or "land quiet"?',
    guessAnswer: '"Land quiet" is an external-focus cue about the effect of the movement. External cues usually led to better learning than body-part cues in experiments.',
    teach: [
      'Cues about the effect of a movement (external focus) often beat cues about body parts (internal focus) for learning.',
      'Give one cue at a time. Working memory is small, and more so when a teenager is also reading a defence.',
      'Feedback after every rep can make players depend on it. Fading it, or giving it after a few reps, can help them learn to self-correct.',
    ],
    cards: [
      { id: 'fc-1', prompt: 'Turn "bend your knees on landing" into an external-focus cue.', answer: 'Something about the effect, such as "land quiet", "land soft like a spring", or "push the floor away".', hints: ['What would the effect look or sound like?', 'Talk about the floor, sound, or ball, not the body.', '"Land ..."'] },
      { id: 'fc-2', prompt: 'How many cues per rep, and why?', answer: 'One. Working memory is limited, and the player is also reading the play.', hints: ['How much can someone hold in mind while moving?', 'Working memory.', 'One cue, because ...'] },
      { id: 'fc-3', prompt: 'Is feedback after every rep always best?', answer: 'No. Constant feedback can create dependence; fading it or summarising after several reps helps players learn to self-correct (the guidance idea).', hints: ['What happens when the coach is not there?', 'Dependence.', 'No, because constant feedback can ...'] },
    ],
  },
  {
    id: 'landing-injury', spine: 11, region: 'biomechanics', tier: 'basics', kind: 'concept',
    title: 'Landing mechanics and injury-risk basics',
    summary: 'Knees caving in and stiff landings are the patterns to watch; regular neuromuscular warm-ups reduce ACL injuries.',
    evidence: 'evidence',
    sourceNote: 'Webster & Hewett (2018), cited from memory: verify. Higher ACL risk in female athletes is widely reported.',
    guessPrompt: 'Watching players land from a rebound, what one thing would you look for that signals higher knee-injury risk?',
    guessAnswer: 'The knees caving inward (dynamic valgus), especially with a stiff, upright landing.',
    teach: [
      'Risky landing patterns: knees collapsing inward, landing stiff-legged and upright, and landing off balance on one leg.',
      'Neuromuscular warm-up programs (landing, balance, strength and agility with technique feedback) reduced ACL injuries across many trials.',
      'They work when done regularly, several times a week, which makes the warm-up the natural place for them.',
    ],
    cards: [
      { id: 'li-1', prompt: 'Name two landing patterns linked to higher knee-injury risk.', answer: 'Knees caving inward (dynamic valgus) and stiff, upright landings. Off-balance one-leg landings too.', hints: ['Watch the knees from the front.', 'Inward knees, straight legs.', 'Knees caving ..., and stiff ...'] },
      { id: 'li-2', prompt: 'What goes into a neuromuscular warm-up program?', answer: 'Landing and jumping technique, balance, strength, and agility work, with feedback on technique, done regularly.', hints: ['Four kinds of work.', 'Landing, balance, strength, ...', 'And how often?'] },
      { id: 'li-3', prompt: 'Where in practice do injury-prevention exercises fit best?', answer: 'In the warm-up, every practice or several times a week, because the benefit depends on doing them regularly.', hints: ['When is every player already doing something together?', 'Regular dose.', 'The ...-up.'] },
    ],
  },
  {
    id: 'film-study', spine: 12, region: 'craft', tier: 'basics', kind: 'skill',
    title: 'Film study: your own team',
    summary: 'Watch with one question at a time, tag possessions simply, and use film with players as guess-first teaching.',
    evidence: 'convention',
    sourceNote: 'Convention. Video with cues on what to look at helped more than video alone in early research (Rothstein & Arnold, 1976, cited from memory).',
    guessPrompt: 'You have 40 minutes of your team\'s game film. Do you watch it straight through, or with a single question in mind?',
    guessAnswer: 'With a single question per pass, such as "only our help-side on drives". Watching everything at once spreads attention too thin to see patterns.',
    teach: [
      'Watch with one question per pass. A second pass gets a second question.',
      'Tag each possession simply: result, plus one reason (shot quality, turnover, breakdown).',
      'With players, show short clips and ask before you show: "what is the read here?" That is guess-first teaching on film.',
    ],
    cards: [
      { id: 'fm-1', prompt: 'How should you watch your own team\'s film?', answer: 'One question per pass (for example only help-side on drives), then a new pass for the next question.', hints: ['How much can you see at once?', 'One question per ...', 'One ... per pass.'] },
      { id: 'fm-2', prompt: 'A simple way to tag possessions?', answer: 'Tag the result plus one reason, such as shot quality, turnover type or defensive breakdown.', hints: ['Two fields per possession.', 'Result and ...', 'Result + one ...'] },
      { id: 'fm-3', prompt: 'How do you use film with players so they learn, not just watch?', answer: 'Short clips, a question before the answer ("what is the read?"), good and bad examples, and one focus per session.', hints: ['Link it to guess-first.', 'Pause before the decision.', 'Ask before you ...'] },
    ],
  },
]

export const SEED_PLACES: Place[] = P.map(({ cards: _cards, ...p }) => ({ ...p, acceptedAt: ACCEPTED }))

export const SEED_ITEMS: Item[] = P.flatMap((p) =>
  p.cards.map((c) => ({ ...c, placeId: p.id, type: 'cue_card' as const })),
)

/** Light prerequisites: the Spine is a suggestion, so only real dependencies gate. */
export const SEED_EDGES: Edge[] = [
  { from: 'skills-learned', to: 'drill-types' },
  { from: 'drill-types', to: 'practice-plan' },
  { from: 'footwork-stance', to: 'shooting-form' },
  { from: 'footwork-stance', to: 'handling-finishing' },
  { from: 'footwork-stance', to: 'onball-help-defense' },
  { from: 'spacing-cutting', to: 'pick-and-roll' },
  { from: 'onball-help-defense', to: 'pick-and-roll' },
  { from: 'skills-learned', to: 'feedback-communication' },
]

export const SEED_VERSION = 1
