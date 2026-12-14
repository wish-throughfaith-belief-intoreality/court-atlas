// The Floor, ported from the user's own artifact "The Floor" into an
// embeddable engine. The court, the offensive sets, the defensive schemes
// and the solvers are the artifact's code, unchanged except where marked:
// it renders inside a shadow root (so the app's styles cannot leak in),
// takes options, can be destroyed, and has a placement-quiz mode.
/* eslint-disable */
import CSS from './floor.css?inline'
import MARKUP from './floor.html?raw'

const EMBED_CSS = `
.wrap.embedded .hdr, .wrap.embedded .notes, .wrap.embedded .foot { display: none }
.wrap.embedded { padding: 0 !important; max-width: none !important }
.wrap.lesson #controls, .wrap.lesson .spots { display: none }
.wrap.quiz #controls, .wrap.quiz .spots, .wrap.quiz .trans, .wrap.quiz .row2, .wrap.quiz .expl { display: none }
.wrap.quiz .court { cursor: crosshair }
:host { display: block; }
`

/**
 * opts: { mode: 'full' | 'lesson' | 'quiz', set, scheme, coverage, beat,
 *         sets: [{ id, name, desc, beats }], locked,
 *         quiz: { hide, onAnswer(metres, target) } }
 */
export function createFloor(host, opts = {}) {
const shadow = host.shadowRoot || host.attachShadow({ mode: "open" });
shadow.innerHTML = "<style>" + CSS + EMBED_CSS + "</style>" + MARKUP;
const MODE = opts.mode || "full";
const QUIZ = MODE === "quiz" ? opts.quiz : null;
let DEAD = false;
const wrapEl = shadow.getElementById("wrap");
if (MODE !== "full") wrapEl.classList.add("embedded", MODE);

/* ===================== Coaching content (verbatim from the Manifest prototype) ===================== */
const OFF_SETS = [
  { id: "horns", name: "Horns — high ball screen", desc: "1 up top, 4 and 5 above the elbows, 2 and 3 in the corners. Both screens are live.",
    spots: [[50, 62], [8, 12], [92, 12], [38, 41], [62, 41]] },
  { id: "hornsElbow", name: "Horns — elbow entry, high-low", desc: "Entry pass to the elbow, opposite big dives and seals. Classic high-low.",
    spots: [[50, 62], [8, 12], [92, 12], [38, 41], [62, 41]] },
  { id: "side", name: "Side pick-and-roll", desc: "Ball screen in the outer third — the spot most teams Ice.",
    spots: [[78, 46], [40, 60], [10, 14], [26, 40], [66, 44]] },
  { id: "pindown", name: "Pin down into a catch", desc: "Down screen at the lane line: curl it, pop it, or back-cut it.",
    spots: [[50, 62], [64, 10], [10, 14], [62, 38], [36, 12]] },
  { id: "split", name: "Split action — high post", desc: "Enter the high post, then the two guards screen for each other off his shoulder.",
    spots: [[60, 58], [36, 58], [10, 14], [50, 46], [66, 12]] },
  { id: "ghost", name: "Ghost screen", desc: "Sell the ball screen, never set it, slip out of it.",
    spots: [[65, 58], [10, 14], [90, 12], [22, 50], [44, 44]] },
  { id: "spread", name: "4-out 1-in drive & kick", desc: "Max spacing. One pass moves all five defenders.",
    spots: [[50, 60], [12, 18], [88, 18], [26, 48], [74, 44]] }
];
const COVERAGES = [
  { id: "drop", name: "Drop", desc: "Big sits between ball and rim. Concedes the pull-up, walls off the paint.",
    note: "Drop. The guard chases over the top and the big sits below the level of the screen, between the ball and the rim. It keeps the action 2-on-2 — nobody else has to help, so nobody else is open." },
  { id: "level", name: "At the level", desc: "Big meets the ball at the screen, then retreats. Kills the pull-up.",
    note: "At the level. The big is at or just below the screen, hands low to take away the pocket pass, then retreats. Less rim protection than drop, far less pull-up room." },
  { id: "hedge", name: "Hard hedge (show)", desc: "Big steps above the screen to redirect the ball, then recovers.",
    note: "Hard hedge. The big takes two steps out with the ball to send it back toward half court — Coach K called it a fake trap. It buys time, but it needs a third defender to tag the roller." },
  { id: "switch", name: "Switch", desc: "Defenders trade men. No help needed, but you live with the mismatch.",
    note: "Switch. The two defenders trade men, so the action is dead on contact — but now a guard is on the roller and a big is on the ball. The offense's answer is to slip early or attack the mismatch before help arrives." },
  { id: "blitz", name: "Blitz (trap)", desc: "Both defenders attack the ball. The other three zone up behind it.",
    note: "Blitz. Both defenders jump the ball to force it out of the handler's hands. The other three zone up: low man tags the roller, and the defense plays 3-on-4 until the ball is picked up." },
  { id: "ice", name: "Ice (down / blue)", desc: "On-ball jumps to the high side, ball goes baseline. Big stays in the drop.",
    note: "Ice. The on-ball defender jumps to the high side so the ball can't use the screen or get to the middle — the sideline becomes a sixth defender. The big stays closer to the handler's path than a true drop to cut off baseline." }
];
const SCHEMES = [
  { id: "man", name: "Man to man", desc: "Ball, deny, help — and a live ball-screen coverage.", zones: false,
    note: "Man to man. On the ball, stay between your man and the rim. One pass away, deny the passing lane. Two passes away, get to the nail and see ball-and-man." },
  /* New for this install. Rules follow Mark Adams' Texas Tech "Side Defense — No Middle" clinic
     (gaps, goalie, ball-side corner, smash down, side ride), with the dropper and zoner as charted from film. */
  { id: "nomid", name: "No middle (side)", desc: "Keep it on one side. Gaps jump to the ball, the goalie owns the baseline.", zones: false, nomid: true,
    note: "No middle. Keep the ball on one side of the floor. On the ball, sit between your man and the middle, feet toward the sideline. One pass away, jump to the ball and sit in the gap. The goalie — the help-side defender nearest the rim — waits on the ball side of the lane for the baseline drive." },
  /* New for Court Atlas. Modelled on Carleton (Dave Smart) as described by Hoop Vision (Sperber, 2020): force every
     right-handed driver to his left hand. On the offense's left side that is the sideline, so it plays like no-middle;
     on the right side it is the middle, so it plays like a pack line with help waiting in the gaps. Rules are our model. */
  { id: "weak", name: "Force weak hand (left)", desc: "Force left everywhere: no-middle on the left side, pack line on the right.", zones: false, weak: true,
    note: "Force the weak hand. Every on-ball defender shades the driver's right hand and sends him left. On the offense's left side that means the sideline, so the defense plays no-middle. On the right side, left means the middle, so the help packs in and waits in the gaps for him." },
  { id: "z23", name: "2-3 zone", desc: "Two guards own top-to-wing, three bigs own corner-to-corner.", zones: true,
    mirror: [1, 0, 3, 2, 4],
    roles: [
      { label: "Guard", rx: 28, ry: 24, color: "#E07B39" },
      { label: "Guard", rx: 28, ry: 24, color: "#E07B39" },
      { label: "Forward", rx: 26, ry: 22, color: "#2C8267" },
      { label: "Forward", rx: 26, ry: 22, color: "#2C8267" },
      { label: "Center", rx: 30, ry: 20, color: "#3E5C76" }
    ],
    slots: {
      top:    [[40, 48], [60, 48], [26, 17], [74, 17], [50, 13]],
      wing:   [[46, 42], [72, 45], [32, 13], [72, 14], [58, 14]],
      corner: [[46, 43], [70, 40], [30, 15], [85, 12], [63, 12]]
    },
    regionNotes: {
      top: "Ball on top: guards pinch to stop the drive and deny the high post. Forwards sit on the blocks, center owns the rim.",
      wing: "Ball on the wing: the ball-side low defender picks it up until the top guard bumps him back down. Ball-side forward is in the short corner or fronting the post; the weak guard drops a step to kill the high post.",
      corner: "Ball in the corner: ball-side forward closes out, the center slides to the ball-side block, and the weak-side forward takes the backside — that's the rebound and the skip pass."
    },
    note: "2-3 zone. Nobody chases a man; everybody owns a patch of floor and the shape slides on every pass. The hard shift is the skip to the opposite wing — that's when you'll see the bump." },
  { id: "z131", name: "1-3-1 zone", desc: "Chaser up top, wings, middle, and a tail running the baseline.", zones: true,
    mirror: [0, 2, 1, 3, 4],
    roles: [
      { label: "Chaser", rx: 28, ry: 22, color: "#E07B39" },
      { label: "Wing", rx: 26, ry: 26, color: "#2C8267" },
      { label: "Wing", rx: 26, ry: 26, color: "#2C8267" },
      { label: "Middle", rx: 26, ry: 20, color: "#7A5BA6" },
      { label: "Tail", rx: 34, ry: 16, color: "#3E5C76" }
    ],
    slots: {
      top:    [[50, 55], [30, 42], [70, 42], [50, 30], [50, 10]],
      wing:   [[62, 52], [36, 34], [78, 43], [52, 28], [58, 10]],
      corner: [[44, 42], [30, 30], [86, 22], [58, 17], [86, 10]]
    },
    regionNotes: {
      top: "Ball on top: the chaser pressures it and tries to keep it on one side. Wings, middle and tail hold the 1-3-1 shape.",
      wing: "Ball on the wing: the ball-side wing takes it, the chaser slides over to make the reversal hard, the weak wing drops diagonal to kill the skip, and the middle fronts anything flashing.",
      corner: "Ball in the corner: wing and tail trap it. Middle drops to the ball-side block, and the chaser has the whole weak side — that's why the skip out is the answer."
    },
    note: "1-3-1. Big pressure up top and one runner covering the entire baseline. It's a trapping shape: corner catches are an invitation." },
  { id: "box1", name: "Box and 1", desc: "Four in a box zone, one chaser denying their best scorer.", zones: true, box: true, chase: 1,
    mirror: [1, 0, 3, 2],
    roles: [
      { label: "Box high", rx: 26, ry: 22, color: "#E07B39" },
      { label: "Box high", rx: 26, ry: 22, color: "#E07B39" },
      { label: "Box low", rx: 26, ry: 20, color: "#3E5C76" },
      { label: "Box low", rx: 26, ry: 20, color: "#3E5C76" }
    ],
    slots: {
      top:    [[40, 38], [60, 38], [37, 14], [63, 14]],
      wing:   [[44, 34], [72, 42], [42, 12], [64, 14]],
      corner: [[44, 32], [70, 36], [50, 12], [84, 12]]
    },
    regionNotes: {
      top: "Ball on top: box highs sit near the elbows to deter the high post, box lows keep a foot in the lane. The chaser denies, full out.",
      wing: "Ball on the wing: the ball-side high closes out. The weak high drops into the gap and denies the middle; the weak low slides across to the block.",
      corner: "Ball in the corner: the ball-side low closes out and takes away the baseline drive. The weak low covers the block, the highs drop back to kill the pass out of the middle."
    },
    note: "Box and 1. Four play a box zone, one chases their best scorer everywhere and never helps. Beat it by keeping that scorer moving and playing four-on-four behind him." }
];
const NOMID_NOTES = {
  drive: "Baseline drive. The on-ball defender side-rides on the driver's middle hip. The goalie meets the ball outside the restricted area, the top defender smashes down to the block, and the dropper gets inside the big the goalie left. The zoner is guarding two shooters at once.",
  breach: "Middle breach. The ball got to the middle, so it's a full rotation: the beaten defender recovers, the weak side stops the ball and gets back, and nobody gives up a three on the strong side.",
  iceSide: "No middle on a side ball screen: Ice it. The on-ball defender jumps to the high side so the ball can't use the screen, and it goes baseline — away from the middle. The big stays low in the drop to cut off the baseline.",
  dropMid: "No middle on a middle ball screen: there's no side to push it to yet, so the big drops and the guard chases over the top until the ball is back on a side."
};
const BEAT_MS = 2600;
const SPEEDS = [["0.5×", .5], ["1×", 1], ["1.5×", 1.5], ["2×", 2]];
const ROUTE_KIND = {
  cut:    { color: "#1E2227", dash: false, head: "arrow", word: "Cut" },
  drive:  { color: "#1E2227", dash: false, head: "arrow", word: "Drive" },
  screen: { color: "#7A5BA6", dash: false, head: "bar",   word: "Ball screen" },
  down:   { color: "#7A5BA6", dash: false, head: "bar",   word: "Down screen" },
  pin:    { color: "#7A5BA6", dash: false, head: "bar",   word: "Pin down" },
  back:   { color: "#7A5BA6", dash: false, head: "bar",   word: "Back screen" },
  roll:   { color: "#7A5BA6", dash: false, head: "arrow", word: "Roll" },
  slip:   { color: "#7A5BA6", dash: true,  head: "arrow", word: "Slip" },
  ghost:  { color: "#7A5BA6", dash: true,  head: "arrow", word: "Ghost" },
  pop:    { color: "#7A5BA6", dash: true,  head: "arrow", word: "Pop" },
  fade:   { color: "#7A5BA6", dash: true,  head: "arrow", word: "Flare" },
  dive:   { color: "#7A5BA6", dash: false, head: "arrow", word: "Dive / seal" },
  curl:   { color: "#1E2227", dash: false, head: "arrow", word: "Curl" },
  lift:   { color: "#1E2227", dash: false, head: "arrow", word: "Lift" },
  fill:   { color: "#1E2227", dash: true,  head: "arrow", word: "Fill" },
  entry:  { color: "#E07B39", dash: true,  head: "arrow", word: "Entry pass" },
  swing:  { color: "#E07B39", dash: true,  head: "arrow", word: "Swing" },
  pocket: { color: "#E07B39", dash: true,  head: "arrow", word: "Pocket pass" },
  kick:   { color: "#E07B39", dash: true,  head: "arrow", word: "Kick out" },
  highlow:{ color: "#E07B39", dash: true,  head: "arrow", word: "High-low" },
  pass:   { color: "#E07B39", dash: true,  head: "arrow", word: "Pass" },
  skip:   { color: "#E07B39", dash: true,  head: "arrow", word: "Skip pass" }
};
const BEATS = {
  horns: [
    { off: [[50, 62], [8, 12], [92, 12], [38, 41], [62, 41]], ball: [50, 62], types: { 4: "screen" }, screener: 4,
      act: "Horns set", note: "1 up top, 4 and 5 above the elbows, 2 and 3 in the corners. Both elbow screens are live, so the defense has to guard two ball screens with one plan." },
    { off: [[60, 54], [8, 12], [92, 12], [44, 45], [57, 48]], ball: [60, 54], types: { 4: "roll", 3: "pop" }, screener: 4,
      act: "Ball screen right", note: "1 comes off 5's screen going right. 4 pops to the top so there's no help at the nail. Read the big's feet, not the screen." },
    { off: [[70, 38], [8, 12], [92, 12], [48, 52], [58, 20]], ball: [70, 38], types: { 2: "lift" }, pass: "kick", screener: 4,
      act: "Roll and pop", note: "5 rolls, 4 pops. Turning the corner is the first read; the pocket pass to the roller is the second." },
    { off: [[70, 38], [8, 12], [86, 20], [48, 52], [56, 14]], ball: [86, 20],
      act: "Kick to the corner", note: "The roll drags the low man in and the corner lifts into the space he left. That's the shot the set was built for." }
  ],
  hornsElbow: [
    { off: [[50, 62], [8, 12], [92, 12], [38, 41], [62, 41]], ball: [50, 62], pass: "entry",
      act: "Entry pass to the elbow", note: "The other Horns entry: instead of using the screen, 1 throws it to the elbow. With both bigs high, every off-ball defender is in a denial and nobody is home to help." },
    { off: [[30, 40], [8, 12], [92, 12], [38, 41], [60, 16]], ball: [38, 41], types: { 0: "cut", 4: "dive" }, pass: "highlow",
      act: "Dive and seal", note: "As 4 catches at the elbow, 5 dives to the opposite block and seals his man on the way. 1 cuts through to the strong-side corner and empties the middle." },
    { off: [[20, 12], [8, 30], [92, 12], [40, 44], [58, 14]], ball: [58, 14], types: { 1: "lift" },
      act: "High-low pass", note: "Elbow to block, over the top. Feeding the post from the middle is the good angle — with the ball on top there's no help side to dig at it." },
    { off: [[20, 12], [8, 30], [92, 12], [40, 44], [56, 12]], ball: [56, 12],
      act: "Finish or kick", note: "If the low man digs down, the ball comes back out to the corner 1 just filled. If nobody helps, it's a layup and the read was right." }
  ],
  side: [
    { off: [[78, 46], [40, 60], [10, 14], [26, 40], [66, 44]], ball: [78, 46], types: { 4: "screen" }, screener: 4,
      act: "Wing catch", note: "Ball screen in the outer third. 5 walks into it on the high side — the side coverages are built to take away." },
    { off: [[84, 36], [40, 60], [10, 14], [26, 42], [74, 40]], ball: [84, 36], types: { 4: "roll" }, screener: 4,
      act: "Use it — or get pushed baseline", note: "This is the decision point. Drop or hedge and the ball turns the corner; Ice and it never gets to the middle at all." },
    { off: [[86, 24], [40, 60], [10, 14], [24, 44], [62, 16]], ball: [86, 24], types: { 3: "lift" }, pass: "skip", screener: 4,
      act: "Roll and tag", note: "5 dives. Somebody has to tag him off the weak side, and whoever does it is leaving a shooter." },
    { off: [[86, 24], [40, 60], [10, 14], [24, 44], [58, 12]], ball: [24, 44],
      act: "Weak-side skip", note: "If the tag is late or the weak side over-helps, the skip out of the short side is open every single time." }
  ],
  pindown: [
    { off: [[50, 62], [64, 10], [10, 14], [62, 38], [36, 12]], ball: [50, 62], types: { 3: "pin" },
      act: "Down screen", note: "4 screens down at the lane line for 2 on the block. Chest to the baseline, pinning the defender in — that's what makes it a pin down." },
    { off: [[50, 62], [76, 34], [10, 14], [62, 24], [36, 12]], ball: [50, 62], types: { 1: "curl" }, pass: "entry",
      act: "Read the screen", note: "Four reads off one screen: curl if he chases over, pop to the wing if he goes under, back-cut if he cheats the top, and 4 slips if his man helps." },
    { off: [[46, 56], [82, 42], [10, 14], [64, 30], [36, 12]], ball: [82, 42], types: { 3: "pop" },
      act: "Catch on the wing", note: "The catch has to come with feet ready. If the closeout is long, it's a shot; if it's short, it's a drive to the middle." },
    { off: [[46, 56], [82, 42], [10, 14], [70, 40], [36, 12]], ball: [82, 42], types: { 3: "screen" }, screener: 3,
      act: "Into a ball screen", note: "The screener becomes the screener again. Pin down straight into a side ball screen is how good teams get two actions out of one possession." }
  ],
  split: [
    { off: [[60, 58], [36, 58], [10, 14], [50, 46], [66, 12]], ball: [60, 58], pass: "entry",
      act: "High-post entry", note: "1 gives it up to the big flashing above the free-throw line. The post is the trigger — once he catches it facing the rim, the defense has to turn its head, and everything after this happens behind their eyes." },
    { off: [[46, 56], [36, 58], [10, 14], [50, 46], [66, 12]], ball: [50, 46], types: { 0: "down" },
      act: "Split the post", note: "The passer screens for the other guard right off the big's shoulder. Two men, one screen, both threats — this is why it's called splitting the post." },
    { off: [[40, 60], [54, 30], [10, 14], [50, 46], [66, 12]], ball: [50, 46], types: { 1: "curl", 0: "pop" }, pass: "pass",
      act: "Curl or fade", note: "Read it off the defender: chased over the top means curl to the rim, cheated under means fade to the corner, top-locked means back-cut. The screener is the second option, popping to the top." },
    { off: [[40, 60], [54, 30], [10, 14], [50, 46], [66, 12]], ball: [54, 30],
      act: "Dish, or hit the popper", note: "Big hands it to the curl for a layup. If they switch the split, the screener is open at the top; if the low man steps up, the corner never got guarded at all." }
  ],
  ghost: [
    { off: [[65, 58], [10, 14], [90, 12], [22, 50], [44, 44]], ball: [65, 58], types: { 4: "screen" }, screener: 4,
      act: "Sell the screen", note: "5 sprints in like he's setting it. Everything about ghost action depends on the defense believing the screen is real." },
    { off: [[59, 54], [10, 14], [90, 12], [22, 50], [48, 42]], ball: [59, 54], types: { 4: "ghost" }, screener: 4,
      act: "Ghost it", note: "Against a switch or an aggressive hedge, the screener never makes contact — he ghosts out of it and the two defenders are guarding air." },
    { off: [[57, 52], [10, 14], [90, 12], [20, 54], [50, 24]], ball: [50, 24], types: { 4: "slip", 3: "lift" }, pass: "pocket",
      act: "Slip to the rim", note: "The pocket pass hits him running downhill at a defense that's still two steps out of position." },
    { off: [[57, 52], [12, 20], [90, 12], [20, 54], [50, 16]], ball: [12, 20],
      act: "Kick out", note: "Rim help has to commit to the slip, and the pass back out is the shot the whole fake was for." }
  ],
  spread: [
    { off: [[50, 60], [12, 18], [88, 18], [26, 48], [74, 44]], ball: [50, 60], types: { 0: "drive" },
      act: "4-out spacing", note: "Four out, one in. Nothing is happening yet, on purpose — every defender is already stretched to a shooter." },
    { off: [[28, 50], [12, 18], [88, 18], [40, 54], [74, 44]], ball: [28, 50], types: { 0: "drive", 3: "fill" }, pass: "swing",
      act: "Swing pass", note: "One pass and all five defenders have to move. The next drive attacks a defense that's still closing out." },
    { off: [[40, 24], [12, 18], [88, 18], [30, 52], [74, 44]], ball: [40, 24], pass: "skip",
      act: "Downhill drive", note: "Two defenders are on the ball now. That means two shooters are open somewhere — find the second one, not the first." },
    { off: [[40, 24], [12, 18], [84, 18], [30, 52], [74, 44]], ball: [84, 18],
      act: "Skip pass", note: "Skip it before they recover. The pass has to beat the rotation, not the defender standing in front of you." }
  ]
};
const BALL_SPOTS = [
  { label: "Top", x: 50, y: 62 }, { label: "Right wing", x: 80, y: 46 },
  { label: "Right corner", x: 90, y: 14 }, { label: "Left wing", x: 20, y: 46 }
];
/* The prototype's spots were drawn on a 50 x 47 ft (NFHS) half court. On FIBA's 15 x 14 m court
   the arc is deeper and the corner three is only 0.9 m from the sideline, so 16 spots that were
   threes became twos. A spot that was behind the NFHS line is moved straight out until it is
   0.2 m behind the FIBA line; corner spots slide toward the sideline. Every other spot is untouched. */
function wasThreeNFHS(x, y) { const fx = (x - 50) * .5, fy = (y - 11.17) * .47; if (Math.abs(fx) >= 19.75) return true; return fy >= 0 && Math.hypot(fx, fy) >= 19.75; }
function isThreeFIBA(x, y) { const mx = (x - 50) * .15, my = (y - 11.25) * .14; if (Math.abs(mx) >= 6.6 && my <= 1.42) return true; return Math.hypot(mx, my) >= 6.75; }
function toFIBA(p) {
  const x = p[0], y = p[1];
  if (!wasThreeNFHS(x, y) || isThreeFIBA(x, y)) return p;
  const mx = (x - 50) * .15, my = (y - 11.25) * .14;
  if (my <= 1.42) return [x < 50 ? 4 : 96, y];                       // corner: 0.6 m off the sideline
  const r = Math.hypot(mx, my), k = 6.95 / r;
  return [+(50 + mx * k / .15).toFixed(1), +(11.25 + my * k / .14).toFixed(1)];
}
OFF_SETS.forEach(o => { o.spots = o.spots.map(toFIBA); });
Object.keys(BEATS).forEach(k => BEATS[k].forEach(b => { b.off = b.off.map(toFIBA); b.ball = toFIBA(b.ball); }));
BALL_SPOTS.forEach(b => { const q = toFIBA([b.x, b.y]); b.x = q[0]; b.y = q[1]; });
(opts.sets || []).forEach(x => { OFF_SETS.push({ id: x.id, name: x.name, desc: x.desc, spots: x.beats[0].off }); BEATS[x.id] = x.beats; });
const WEAK_NOTE = "On a middle screen there's no sideline to push toward, so Ice becomes Weak: the on-ball defender takes away the screen side and forces the handler to his weak hand.";

/* ===================== FIBA geometry ===================== */
// Percent space: x 0–100 across the 15 m baseline, y 0–100 from the baseline over 14 m.
const MX = 0.15, MY = 0.14;
const RIM = { x: 50, y: 11.25 };      // rim centre 1.575 m from the baseline
const NAIL = { x: 50, y: 41.43 };     // middle of the free-throw line, 5.8 m out
function feet(a, b) { return Math.hypot((a.x - b.x) * MX, (a.y - b.y) * MY) * 3.28084; }

/* ===================== State ===================== */
const S = { setId: opts.set || "horns", schemeId: opts.scheme || "nomid", coverageId: opts.coverage || "drop", off: null, ball: null, drag: null,
  showOff: true, showDef: true, showZones: true, showLabels: true, showRoutes: true, showRead: !QUIZ, showTrails: true, showCompare: false,
  menu: null, simTime: 0, simOn: false, simSpeed: 1, simDir: 1, wide: false };
// Displayed positions live outside render so they survive a remount: the board eases, never re-seeds.
const BOARD = { disp: null, trail: [], mem: {}, trailTs: 0, frameTs: -1 };
const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

function offSet(id) { return OFF_SETS.find(o => o.id === (id || S.setId)) || OFF_SETS[0]; }
function scheme(id) { return SCHEMES.find(sc => sc.id === (id || S.schemeId)) || SCHEMES[0]; }
function beats() { return BEATS[S.setId] || BEATS.horns; }
function offPositions() { if (S.off) return S.off; return offSet().spots.map(p => ({ x: p[0], y: p[1] })); }
function ballPos() { if (S.ball) return S.ball; const p = offSet().spots[0]; return { x: p[0], y: p[1] }; }
function clampPt(x, y) { return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) }; }
function toward(from, to, t) { return clampPt(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t); }
function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }

// Sticky nearest-player pick: a defender only changes assignment when someone is clearly closer.
function pickIndex(memKey, cands, ball, exclude) {
  const mem = KF ? KF.mem : BOARD.mem;
  let best = -1, bd = 1e9;
  cands.forEach((p, i) => { if (i === exclude) return; const dd = dist(p, ball); if (dd < bd) { bd = dd; best = i; } });
  const prev = mem[memKey];
  if (prev != null && prev !== exclude && cands[prev] && dist(cands[prev], ball) < bd + 6) return prev;
  mem[memKey] = best;
  return best;
}

function simFrame() {
  const bs = beats();
  const total = (bs.length - 1) * BEAT_MS;
  const clamped = Math.max(0, Math.min(total, S.simTime));
  const i = Math.min(bs.length - 2, Math.floor(clamped / BEAT_MS));
  const raw = (clamped - i * BEAT_MS) / BEAT_MS;
  // reduced motion: step beat to beat, no interpolation
  const t = reduce ? (raw > .55 ? 1 : 0) : raw * raw * (3 - 2 * raw);
  const a = bs[i], b = bs[i + 1];
  const mix = (p, q2) => ({ x: p[0] + (q2[0] - p[0]) * t, y: p[1] + (q2[1] - p[1]) * t });
  return { off: a.off.map((p, j) => mix(p, b.off[j])), ball: mix(a.ball, b.ball),
    note: (t > .55 ? b : a).note, beat: (t > .55 ? i + 1 : i) + 1, beats: bs.length,
    progress: total ? clamped / total : 0, a: a, b: b, atEnd: clamped >= total, i: i, raw: raw };
}
function rawFrame() {
  const sim = (S.off || S.ball) ? null : simFrame();
  const off = sim ? sim.off : offPositions();
  const b = sim ? sim.ball : ballPos();
  return { sim, off: off.map(p => ({ x: p.x, y: p.y })), ball: { x: b.x, y: b.y } };
}

// Hysteresis: the region (and side) only changes once the ball is ~2 units past the line,
// so a ball sitting on a boundary can't make the zone shape flip back and forth.
function ballRegion(ball) {
  const mem = KF ? KF.mem : BOARD.mem, prev = mem.region, ps = mem.regionSide;
  const side = ps == null ? (ball.x >= 50 ? 1 : -1) : (ps > 0 ? (ball.x >= 48 ? 1 : -1) : (ball.x > 52 ? 1 : -1));
  const wide = Math.abs(ball.x - 50);
  let c = 27, w1 = 20, w2 = 15;
  if (prev === "corner") { c += 2; w1 -= 2; } else if (prev === "wing") { c -= 2; w1 += 2; w2 -= 2; } else if (prev === "top") { w2 += 2; }
  const zone = (ball.y <= c && wide > w1) ? "corner" : (wide > w2 ? "wing" : "top");
  mem.region = zone; mem.regionSide = side;
  return { zone, side };
}
function liveScreener(off, ball, staticBoard) {
  if (KF) return KF.screener;
  const bs = beats();
  if (!staticBoard && (S.simOn || S.simTime > 0)) {
    const i = Math.min(bs.length - 1, Math.round(S.simTime / BEAT_MS));
    const b = bs[i];
    if (b && b.screener != null) return b.screener;
    return -1;
  }
  const handler = pickIndex("man:handler", off, ball, -1);
  const cand = pickIndex("man:big", off, ball, handler);
  return cand >= 0 && dist(off[cand], ball) < 24 ? cand : -1;
}

/* ===================== No-middle solver =====================
   Works in metres-scaled board units (1 unit = 0.1 m; rim at 75,15.75; lane 50.5–99.5; FT line y 58)
   and converts back to percent. Same rule set as the No-Middle Board, checked against Mark Adams' clinic. */
const NB = { RIM: { x: 75, y: 15.75 }, L: 50.5, R: 99.5, FT: 58 };
function nNorm(x, y) { const l = Math.hypot(x, y) || 1; return { x: x / l, y: y / l }; }
function nClamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
let NM_FORCE = 0;   // set by the weak-hand scheme to force one direction everywhere
function nForceSide(B) {
  if (NM_FORCE) return NM_FORCE;
  if (B.x >= NB.L && B.x <= NB.R && B.y >= NB.FT) return -1;          // up top: send it left (weak hand)
  const mem = KF ? KF.mem : BOARD.mem, prev = mem.nmSide;
  const s = prev === -1 ? (B.x < 79 ? -1 : 1) : prev === 1 ? (B.x < 71 ? -1 : 1) : (B.x < 75 ? -1 : 1);
  mem.nmSide = s; return s;
}
function nIsPost(p) { return p.y < 35 && Math.abs(p.x - 75) < 35; }
function nSolve(off, b, mode) {
  const B = off[b], s = nForceSide(B), res = {};
  const u = nNorm(NB.RIM.x - B.x, NB.RIM.y - B.y);
  res[b] = mode === "drive" ? { x: B.x - s * 2.5, y: B.y + 4.5, role: "trail" }
                            : { x: B.x - s * 6.5 + u.x * 4.5, y: B.y + u.y * 4.5, role: "on" };
  const ballSide = i => { const p = off[i]; if (p.x >= NB.L && p.x <= NB.R && p.y > NB.FT) return true; return s < 0 ? p.x < 75 : p.x >= 75; };
  const others = [0, 1, 2, 3, 4].filter(i => i !== b);
  const help = others.filter(i => !ballSide(i));
  let low = null;
  help.forEach(i => { if (low === null || Math.hypot(off[i].x - 75, off[i].y - 15.75) < Math.hypot(off[low].x - 75, off[low].y - 15.75)) low = i; });
  const rest = help.filter(i => i !== low);
  let drop = null;
  if (low !== null && rest.length >= 2) rest.forEach(i => { if (drop === null || Math.hypot(off[i].x - off[low].x, off[i].y - off[low].y) < Math.hypot(off[drop].x - off[low].x, off[drop].y - off[low].y)) drop = i; });
  const zSet = help.filter(i => !(i === low && nIsPost(off[i])));
  const zc = { x: 0, y: 0 }; zSet.forEach(i => { zc.x += off[i].x / zSet.length; zc.y += off[i].y / zSet.length; });
  const zLane = { x: 75 - s * 6, y: 40 };
  others.forEach(i => {
    const p = off[i];
    if (i === low) {
      if (mode === "drive") res[i] = { x: 75 + s * 29, y: nClamp(B.y - 2, 8, 18), role: "meet" };
      else res[i] = { x: 75 + s * 6, y: B.y < 70 ? 20 : 20 + (B.y - 70) * .8, role: "low" };
    } else if (i === drop) {
      if (mode === "drive") { const lp = off[low], r0 = nNorm(NB.RIM.x - lp.x, NB.RIM.y - lp.y); res[i] = { x: lp.x + r0.x * 3.5, y: lp.y + r0.y * 3.5, role: "drop" }; }
      else { const td = { x: 75 - s * 2, y: 22 }; res[i] = { x: p.x + (td.x - p.x) * .55, y: p.y + (td.y - p.y) * .55, role: "drop" }; }
    } else if (!ballSide(i)) {
      res[i] = { x: zc.x + (zLane.x - zc.x) * .45, y: zc.y + (zLane.y - zc.y) * .45, role: "zoner" };
    } else if (nIsPost(p)) {
      const v = B.y >= p.y + 4 ? nNorm(B.x - p.x, Math.max(B.y - p.y, 4)) : nNorm(B.x - p.x, -6);
      res[i] = { x: p.x + v.x * 3.5, y: p.y + v.y * 3.5, role: "post" };
    } else if (p.y < 32 && Math.abs(p.x - 75) > 45) {   // ball-side corner (FIBA corner three runs to ~3 m)
      const rc = nNorm(NB.RIM.x - p.x, NB.RIM.y - p.y);
      res[i] = { x: p.x + (B.x - p.x) * .18 + rc.x * 3, y: p.y + (B.y - p.y) * .18 + rc.y * 3, role: "stunt" };
    } else if (mode === "drive" && p.x >= NB.L && p.x <= NB.R && p.y > NB.FT) {
      res[i] = { x: 75 + s * 9, y: 22, role: "smash" };
    } else {
      const r = nNorm(NB.RIM.x - p.x, NB.RIM.y - p.y);
      res[i] = { x: p.x + (B.x - p.x) * .5 + r.x * 8, y: p.y + (B.y - p.y) * .5 + r.y * 8, role: "gap" };
    }
  });
  if (mode === "drive") {
    // A ball-side post defender is already in the driver's path, so he is the first helper
    // (same-side post drops to stop the baseline drive). The smash / dropper gets inside the big he left,
    // and the help-side low man stays home — no threes.
    const postI = others.find(i => ballSide(i) && nIsPost(off[i]));
    if (postI != null) {
      const pp = off[postI], r0 = nNorm(NB.RIM.x - pp.x, NB.RIM.y - pp.y);
      const inside = { x: pp.x + r0.x * 3.5, y: pp.y + r0.y * 3.5 };
      res[postI] = { x: 75 + s * 29, y: nClamp(B.y - 2, 8, 18), role: "meet" };
      let cover = null, cd = 1e9;
      others.forEach(i => {
        if (i === postI || !(res[i].role === "smash" || res[i].role === "drop")) return;
        const d = Math.hypot(res[i].x - inside.x, res[i].y - inside.y); if (d < cd) { cd = d; cover = i; }
      });
      if (cover === null && low !== null) cover = low;
      if (cover !== null) res[cover] = { x: inside.x, y: inside.y, role: cover === low ? "drop" : (res[cover].role === "smash" ? "smash" : "drop") };
      if (low !== null && cover !== low) {
        const lp = off[low];
        res[low] = { x: lp.x + (zLane.x - lp.x) * .3, y: lp.y + (zLane.y - lp.y) * .3, role: "zoner" };
      }
    }
  }
  return res;
}
// Two defenders never share a spot: push overlapping tokens apart (the on-ball defender holds his ground).
function separate(res, keep) {
  const MIN = 6;
  for (let it = 0; it < 4; it++) for (let a = 0; a < res.length; a++) for (let b = a + 1; b < res.length; b++) {
    const A = res[a], Bq = res[b]; if (!A || !Bq) continue;
    let dx = Bq.x - A.x, dy = Bq.y - A.y, d = Math.hypot(dx, dy);
    if (d >= MIN) continue;
    if (d < .01) { dx = 1; dy = 0; d = 1; }
    const push = (MIN - d) / 2, ux = dx / d, uy = dy / d;
    const wa = a === keep ? 0 : (b === keep ? 2 : 1), wb = b === keep ? 0 : (a === keep ? 2 : 1);
    A.x -= ux * push * wa; A.y -= uy * push * wa; Bq.x += ux * push * wb; Bq.y += uy * push * wb;
  }
  res.forEach(q => { if (q) { q.x = Math.max(3, Math.min(97, q.x)); q.y = Math.max(3, Math.min(97, q.y)); } });
  return res;
}
const NM_ROLE = {
  on: ["On ball", "#C0503E"], trail: ["Side ride", "#C0503E"], gap: ["Gap", "#E07B39"], stunt: ["No 3s", "#E07B39"],
  post: ["¾ front", "#3E5C76"], low: ["Goalie", "#2C8267"], meet: ["Goalie", "#2C8267"],
  zoner: ["Zoner", "#7A5BA6"], drop: ["Dropper", "#7A5BA6"], smash: ["Smash", "#7A5BA6"]
};
function toB(p) { return { x: p.x * 1.5, y: p.y * 1.4 }; }
function nmContext(off, ball, staticBoard) {
  const handler = pickIndex("man:handler", off, ball, -1);
  const screener = liveScreener(off, ball, staticBoard);
  // scripted beats name their screener; on the live board a screen only counts when the screener is at the ball
  const scripted = !!KF || (!staticBoard && (S.simOn || S.simTime > 0));
  const live = screener >= 0 && screener !== handler && dist(off[screener], ball) < (scripted ? 30 : 8);
  const hb = toB(ball);
  const inside = Math.hypot(hb.x - 75, hb.y - 15.75) < 60;
  const outsideLane = hb.x < NB.L || hb.x > NB.R;
  const drive = !live && inside && outsideLane && hb.y < 45;
  const breach = hb.x >= NB.L && hb.x <= NB.R && hb.y < NB.FT;
  const sideScreen = Math.abs(ball.x - 50) > 16.33;
  return { handler, screener, live, drive, breach, sideScreen };
}
function solveNoMiddle(off, ball, staticBoard) {
  const c = nmContext(off, ball, staticBoard);
  const B = off.map(toB); B[c.handler] = toB(ball);
  const r = nSolve(B, c.handler, c.drive ? "drive" : "set");
  const res = off.map((man, i) => {
    const q = r[i], m = NM_ROLE[q.role];
    return { x: Math.max(3, Math.min(97, q.x / 1.5)), y: Math.max(3, Math.min(97, q.y / 1.4)), label: m[0], role: m[0], color: m[1], zone: false, guards: i };
  });
  if (c.live) {
    const man = off[c.handler], scr = off[c.screener];
    if (c.sideScreen) {
      const tx = scr.x - man.x, ty = scr.y - man.y, len = Math.hypot(tx, ty) || 1;
      const p = clampPt(man.x + (tx / len) * 7, man.y + (ty / len) * 7 - 1);
      res[c.handler] = { x: p.x, y: p.y, label: "Ice", role: "On ball", color: "#C0503E", zone: false, guards: c.handler };
      const d = toward({ x: (ball.x + RIM.x) / 2, y: ball.y - 8 }, RIM, .3);
      res[c.screener] = { x: d.x, y: d.y, label: "Drop", role: "Drop", color: "#3E5C76", zone: false, guards: c.handler };
    } else {
      const p = toward(man, scr, .3);
      res[c.handler] = { x: p.x, y: p.y, label: "Over", role: "On ball", color: "#C0503E", zone: false, guards: c.handler };
      const d = toward({ x: (ball.x + RIM.x) / 2, y: (ball.y + RIM.y) / 2 }, RIM, .3);
      res[c.screener] = { x: d.x, y: d.y, label: "Drop", role: "Drop", color: "#3E5C76", zone: false, guards: c.handler };
    }
  }
  return separate(res, c.handler);
}

/* ===================== Defense (man + zones verbatim from the prototype) ===================== */
function solveDefense(schemeId, off, ball, coverageId, staticBoard) {
  const sc = scheme(schemeId);
  if (sc.nomid) return solveNoMiddle(off, ball, staticBoard);
  if (sc.weak) return solveWeakHand(off, ball, coverageId, staticBoard);
  if (sc.zones) {
    const reg = ballRegion(ball);
    const flip = reg.side < 0 && reg.zone !== "top";
    const slots = (sc.slots[reg.zone] || sc.slots.top).map(p => flip ? [100 - p[0], p[1]] : [p[0], p[1]]);
    const order = flip && sc.mirror ? sc.mirror : sc.roles.map((r, i) => i);
    const raw = sc.roles.map((r, i) => clampPt(slots[order[i]][0], slots[order[i]][1]));
    const onBall = pickIndex("zone:" + sc.id, raw, ball, -1);
    const out = sc.roles.map((r, i) => {
      const pos = i === onBall && dist(raw[i], ball) < 26 ? toward(raw[i], ball, .55) : raw[i];
      return { x: pos.x, y: pos.y, label: i === onBall && dist(raw[i], ball) < 26 ? "On ball" : r.label,
        role: r.label, color: r.color, rx: r.rx, ry: r.ry, zone: true, guards: null };
    });
    if (sc.box) {
      const c = Math.min(off.length - 1, sc.chase);
      const man = off[c] || { x: 50, y: 50 };
      const p = toward(man, ball, .26);
      out.push({ x: p.x, y: p.y, label: "Chaser", role: "Chaser", color: "#C0503E", zone: false, guards: c });
    }
    return out;
  }
  const cov = COVERAGES.find(c => c.id === (coverageId || S.coverageId)) || COVERAGES[0];
  const handler = pickIndex("man:handler", off, ball, -1);
  const screener = liveScreener(off, ball, staticBoard);
  const live = screener >= 0 && screener !== handler && dist(off[screener], ball) < 30;
  const side = ball.x >= 50 ? 1 : -1;
  const res = [];
  let tagger = -1;
  if (live && (cov.id === "hedge" || cov.id === "blitz")) {
    let bd = 1e9;
    off.forEach((man, i) => { if (i === handler || i === screener) return; const d = dist(man, RIM); if (d < bd) { bd = d; tagger = i; } });
  }
  off.forEach((man, i) => {
    if (i === handler) {
      if (live && cov.id === "switch") { const sp = toward(off[screener], RIM, .18); res.push({ x: sp.x, y: sp.y, label: "Switch", role: "Switch", color: "#7A5BA6", zone: false, guards: screener }); return; }
      if (live && cov.id === "ice" && Math.abs(ball.x - 50) <= 16.33) {
        // middle screen: no sideline to push to, so force the weak (left) hand: sit on his right, screen side shut
        const p = clampPt(man.x + 5, man.y + 2);
        res.push({ x: p.x, y: p.y, label: "Weak", role: "On ball", color: "#C0503E", zone: false, guards: i }); return;
      }
      if (live && cov.id === "ice") {
        const tx = off[screener].x - man.x, ty = off[screener].y - man.y, len = Math.hypot(tx, ty) || 1;
        const p = clampPt(man.x + (tx / len) * 7, man.y + (ty / len) * 7 - 1);
        res.push({ x: p.x, y: p.y, label: "Ice", role: "On ball", color: "#C0503E", zone: false, guards: i }); return;
      }
      if (live && cov.id === "blitz") { const p = toward(man, { x: man.x - side * 6, y: man.y + 5 }, 1); res.push({ x: p.x, y: p.y, label: "Blitz", role: "On ball", color: "#C0503E", zone: false, guards: i }); return; }
      if (live) { const p = toward(man, off[screener], .3); res.push({ x: p.x, y: p.y, label: "Over", role: "On ball", color: "#C0503E", zone: false, guards: i }); return; }
      const p = toward(man, RIM, .17);
      res.push({ x: p.x, y: p.y, label: "On ball", role: "On ball", color: "#C0503E", zone: false, guards: i }); return;
    }
    if (i === screener && live) {
      if (cov.id === "drop") { const p = toward({ x: (ball.x + RIM.x) / 2, y: (ball.y + RIM.y) / 2 }, RIM, .3); res.push({ x: p.x, y: p.y, label: "Drop", role: "Drop", color: "#3E5C76", zone: false, guards: handler }); return; }
      if (cov.id === "ice" && Math.abs(ball.x - 50) <= 16.33) { const p = toward({ x: ball.x - 8, y: ball.y - 6 }, RIM, .2); res.push({ x: p.x, y: p.y, label: "Contain", role: "Drop", color: "#3E5C76", zone: false, guards: handler }); return; }
      if (cov.id === "ice") { const p = toward({ x: (ball.x + RIM.x) / 2, y: ball.y - 8 }, RIM, .3); res.push({ x: p.x, y: p.y, label: "Drop", role: "Drop", color: "#3E5C76", zone: false, guards: handler }); return; }
      if (cov.id === "level") { const p = toward(man, ball, .55); res.push({ x: p.x, y: p.y, label: "Level", role: "At the level", color: "#3E5C76", zone: false, guards: i }); return; }
      if (cov.id === "hedge") { const p = clampPt(ball.x + side * 4, ball.y + 6); res.push({ x: p.x, y: p.y, label: "Hedge", role: "Hedge", color: "#3E5C76", zone: false, guards: i }); return; }
      if (cov.id === "blitz") { const p = clampPt(ball.x + side * 7, ball.y + 3); res.push({ x: p.x, y: p.y, label: "Blitz", role: "Blitz", color: "#3E5C76", zone: false, guards: handler }); return; }
      if (cov.id === "switch") { const p = toward(ball, RIM, .16); res.push({ x: p.x, y: p.y, label: "Switch", role: "Switch", color: "#7A5BA6", zone: false, guards: handler }); return; }
    }
    if (i === tagger) { const p = toward(off[screener], RIM, .3); res.push({ x: p.x, y: p.y, label: "Tag", role: "Tag", color: "#2C8267", zone: false, guards: i }); return; }
    if (live && cov.id === "blitz") { const p = toward(man, NAIL, .5); res.push({ x: p.x, y: p.y, label: "Zone", role: "Zone", color: "#7A5BA6", zone: false, guards: i }); return; }
    const away = dist(man, ball);
    if (away < 32) { const p = toward(man, ball, .24); res.push({ x: p.x, y: p.y, label: "Deny", role: "Deny", color: "#E07B39", zone: false, guards: i }); return; }
    if (ball.y < NAIL.y) {
      // ball below the free-throw line: help-side defenders get a foot on the help line (the split line)
      const hp = { x: 50 + (man.x < 50 ? -3 : 3), y: Math.max(RIM.y + 3, Math.min(NAIL.y, (man.y + ball.y) / 2)) };
      const p = toward(man, hp, .85);
      res.push({ x: p.x, y: p.y, label: "Help", role: "Help", color: "#7A5BA6", zone: false, guards: i }); return;
    }
    const gap = toward(man, NAIL, .45);
    res.push({ x: gap.x, y: gap.y, label: "Nail", role: "Help", color: "#7A5BA6", zone: false, guards: i });
  });
  return separate(res, handler);
}
/* Weak hand: data -x is the offense's left (the board is drawn mirrored, basket at the bottom). */
const WEAK_DIR = -1;
function weakSide(ball) { return WEAK_DIR < 0 ? ball.x <= 55 : ball.x >= 45; }
function solveWeakHand(off, ball, coverageId, staticBoard) {
  if (weakSide(ball)) {
    NM_FORCE = WEAK_DIR;
    try { return solveNoMiddle(off, ball, staticBoard); } finally { NM_FORCE = 0; }
  }
  const res = solveDefense("man", off, ball, coverageId, staticBoard);
  return res.map((d, i) => {
    if (d.label === "On ball") {
      // shade the driver's right hand: sit a step to that side so the only way is left, into the middle
      const p = clampPt(d.x - WEAK_DIR * 6, d.y);
      return Object.assign({}, d, { x: p.x, y: p.y, label: "Force L" });
    }
    if (d.label === "Deny") {
      // pack line: halfway to the ball, a step inside the arc, instead of denying
      const man = off[i], q = toward(toward(man, ball, .45), RIM, .18);
      return Object.assign({}, d, { x: q.x, y: q.y, label: "Pack", role: "Pack" });
    }
    return d;
  });
}
function compareId() { return S.schemeId === "man" ? "nomid" : S.schemeId === "nomid" ? "man" : null; }

/* ===================== Easing engine =====================
   Two layers keep the board smooth:
   1. Scripted plays solve the defense once per beat (keyframes) and interpolate between solved
      positions, with the defense starting a beat-fraction late — it reacts on the flight of the pass.
      Solving at every in-between ball position made roles flip mid-beat (handler, ball side, region),
      which is what showed up as defenders twitching.
   2. Every token then follows its target with a critically damped spring (Unity SmoothDamp form):
      velocity stays continuous, so a target change bends the path instead of snapping it. */
let KF = null;               // set while solving a keyframe: { screener, mem }
const KF_CACHE = {};
function smooth01(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
function keyDefense(schemeId, beatIdx) {
  const key = S.setId + "|" + schemeId + "|" + S.coverageId + "|" + beatIdx;
  if (KF_CACHE[key]) return KF_CACHE[key];
  const b = beats()[beatIdx];
  KF = { screener: b.screener != null ? b.screener : -1, mem: {} };
  const off = b.off.map(p => ({ x: p[0], y: p[1] })), ball = { x: b.ball[0], y: b.ball[1] };
  const sol = solveDefense(schemeId, off, ball, S.coverageId);
  KF = null;
  return (KF_CACHE[key] = sol);
}
function lerpDef(A, B, t) {
  return B.map((q, i) => {
    const p = A[i] || q, w = t < .5 ? p : q;
    return Object.assign({}, w, { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t,
      rx: p.rx == null ? q.rx : p.rx + ((q.rx == null ? p.rx : q.rx) - p.rx) * t,
      ry: p.ry == null ? q.ry : p.ry + ((q.ry == null ? p.ry : q.ry) - p.ry) * t });
  });
}
function scriptedDefense(schemeId, sim) {
  const A = keyDefense(schemeId, sim.i), B = keyDefense(schemeId, sim.i + 1);
  // the defense moves after the ball: start ~15% into the beat, land with it
  const tD = reduce ? (sim.raw > .55 ? 1 : 0) : smooth01((sim.raw - .15) / .85);
  return lerpDef(A, B, tD);
}
function targets(raw) {
  const cid = compareId();
  if (raw.sim) return { def: scriptedDefense(S.schemeId, raw.sim), ghost: cid ? scriptedDefense(cid, raw.sim) : [] };
  return { def: solveDefense(S.schemeId, raw.off, raw.ball), ghost: cid ? solveDefense(cid, raw.off, raw.ball, S.coverageId) : [] };
}
function frame() {
  const raw = rawFrame();
  if (!BOARD.disp) {
    const t = targets(raw);
    BOARD.disp = { off: raw.off.map(p => ({ x: p.x, y: p.y, vx: 0, vy: 0 })), ball: { x: raw.ball.x, y: raw.ball.y, vx: 0, vy: 0 },
      def: t.def.map(d => Object.assign({ vx: 0, vy: 0 }, d)), ghost: t.ghost.map(d => Object.assign({ vx: 0, vy: 0 }, d)) };
  }
  return { sim: raw.sim, off: BOARD.disp.off, ball: BOARD.disp.ball, def: BOARD.disp.def, ghost: BOARD.disp.ghost };
}
// Critically damped follow (Unity SmoothDamp). Never overshoots; velocity carries across target changes.
function damp(c, t, v, st, dt) {
  const o = 2 / st, x = o * dt, e = 1 / (1 + x + .48 * x * x + .235 * x * x * x);
  const ch = c - t, tmp = (v + o * ch) * dt;
  let nv = (v - o * tmp) * e, out = t + (ch + tmp) * e;
  if ((t - c > 0) === (out > t)) { out = t; nv = 0; }
  return [out, nv];
}
const ST_OFF = .07, ST_DEF = .16;    // seconds: the defense lags the offense on purpose
function follow(c, t, st, dt, tr) {
  if (reduce || dt <= 0) { c.x = t.x; c.y = t.y; c.vx = 0; c.vy = 0; return; }
  const ax = damp(c.x, t.x, c.vx || 0, st, dt), ay = damp(c.y, t.y, c.vy || 0, st, dt);
  tr.m = Math.max(tr.m, Math.abs(t.x - c.x), Math.abs(t.y - c.y), Math.abs(ax[1]) * dt, Math.abs(ay[1]) * dt);
  c.x = ax[0]; c.vx = ax[1]; c.y = ay[0]; c.vy = ay[1];
}
function followList(cur, target, st, dt, tr) {
  return target.map((t, i) => {
    const c = cur && cur[i];
    if (!c) { tr.m = 99; return Object.assign({ vx: 0, vy: 0 }, t); }
    const n = Object.assign({}, t, { x: c.x, y: c.y, vx: c.vx, vy: c.vy });
    follow(n, t, st, dt, tr);
    const k = reduce ? 1 : 1 - Math.exp(-7 * dt);
    n.rx = c.rx == null ? t.rx : c.rx + ((t.rx == null ? c.rx : t.rx) - c.rx) * k;
    n.ry = c.ry == null ? t.ry : c.ry + ((t.ry == null ? c.ry : t.ry) - c.ry) * k;
    return n;
  });
}
function settle(dt) {
  if (!BOARD.disp) { frame(); return true; }
  const raw = rawFrame(), d = BOARD.disp, tr = { m: 0 };
  raw.off.forEach((t, i) => {
    let c = d.off[i];
    if (!c) c = d.off[i] = { x: t.x, y: t.y, vx: 0, vy: 0 };
    const held = S.drag && S.drag.team === "off" && S.drag.i === i;
    if (held) { tr.m = Math.max(tr.m, Math.abs(t.x - c.x), Math.abs(t.y - c.y)); c.x = t.x; c.y = t.y; c.vx = 0; c.vy = 0; }
    else follow(c, t, ST_OFF, dt, tr);
  });
  if (S.drag && S.drag.team === "ball") { d.ball.x = raw.ball.x; d.ball.y = raw.ball.y; d.ball.vx = 0; d.ball.vy = 0; }
  else follow(d.ball, raw.ball, ST_OFF, dt, tr);
  const t = targets(raw);
  d.def = followList(d.def, t.def, ST_DEF, dt, tr);
  d.ghost = followList(d.ghost, t.ghost, ST_DEF, dt, tr);
  pushTrail();
  return tr.m > .02;
}
function pushTrail() {
  const now = performance.now();
  if (now - BOARD.trailTs < 95) return;
  BOARD.trailTs = now;
  BOARD.trail.unshift({ off: BOARD.disp.off.map(p => ({ x: p.x, y: p.y })), ball: { x: BOARD.disp.ball.x, y: BOARD.disp.ball.y } });
  if (BOARD.trail.length > 11) BOARD.trail.length = 11;
}
let lastTs = null, dirty = true;
function advance(dt) {
  let painting = false;
  if (S.simOn) {
    const total = (beats().length - 1) * BEAT_MS;
    let next = S.simTime + dt * 1000 * S.simSpeed * S.simDir, on = true;
    if (next >= total) { next = total; on = false; }
    if (next <= 0) { next = 0; on = false; }
    S.simTime = next;
    if (!on) { S.simOn = false; dirty = true; }
    painting = true;
  }
  return settle(dt) || painting;
}
function tick(ts, fromTimer) {
  if (DEAD) return;
  if (!fromTimer) requestAnimationFrame(tick);
  if (BOARD.frameTs === ts) return;
  BOARD.frameTs = ts;
  const dt = Math.min(.05, (ts - (lastTs == null ? ts : lastTs)) / 1000);
  lastTs = ts;
  const moved = advance(dt);
  if (moved || dirty) { if (dirty) { renderControls(); dirty = false; } renderFrame(); }
}
// rAF is throttled to zero in a background tab; this keeps the board honest and resumes without a jump.
const TIMER = setInterval(() => { const now = performance.now(); if (now - BOARD.frameTs > 220) tick(now, true); }, 60);

/* ===================== Rendering ===================== */
const $ = id => shadow.getElementById(id);
const court = $("court");
let W = 600, TOK = 38;
function sizeCourt() {
  W = court.clientWidth || 600;
  TOK = Math.max(26, Math.min(38, W * .072));
  court.style.setProperty("--tok", TOK.toFixed(1) + "px");
  dirty = true;
}
const RO = window.ResizeObserver ? new ResizeObserver(sizeCourt) : null; if (RO) RO.observe(court); else window.addEventListener("resize", sizeCourt);
function L(x) { return (100 - x) + "%"; } function T(y) { return (100 - y) + "%"; }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }
function px(x) { return ((100 - x) / 100 * W).toFixed(2); } function py(y) { return ((100 - y) / 100 * W).toFixed(2); }

// Persistent token elements, moved with transform only (no layout work per frame).
const top = $("topLay");
function box() { const b = document.createElement("div"); b.className = "lay"; top.appendChild(b); return b; }
const labBox = box(), ghostBox = box(), defBox = box(), offBox = box(), ballBox = box(), markBox = box(), capBox = box();
function pool(parent, n, cls, attr) {
  const a = [];
  for (let i = 0; i < n; i++) { const e = document.createElement(cls === "cap" ? "span" : "div"); e.className = cls === "cap" ? "chipc cap" : "tok " + cls; if (attr) e.setAttribute(attr, i); parent.appendChild(e); a.push(e); }
  return a;
}
const offEls = pool(offBox, 5, "off", "data-off"), defEls = pool(defBox, 5, "def"), ghostEls = pool(ghostBox, 5, "ghost"), capEls = pool(capBox, 5, "cap");
offEls.forEach((e, i) => { e.textContent = i + 1; });
const ballEl = document.createElement("div"); ballEl.className = "ballt"; ballEl.setAttribute("data-ball", "1"); ballBox.appendChild(ballEl);
const capSide = [];   // sticky above/below per caption so labels don't flip back and forth
function place(el, x, y, extra) { el.style.transform = "translate(" + px(x) + "px," + py(y) + "px) " + (extra || "translate(-50%,-50%)"); }
function setTxt(el, t) { if (el.textContent !== t) el.textContent = t; }

function routeSvg(from, to, kind) {
  const k = ROUTE_KIND[kind] || ROUTE_KIND.cut;
  const dx = to.x - from.x, dy = to.y - from.y, len = Math.hypot(dx, dy);
  const ux = dx / (len || 1), uy = dy / (len || 1);
  const x1 = from.x, y1 = 100 - from.y, x2 = to.x, y2 = 100 - to.y;
  const u = 100 / W;
  let s = '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + k.color + '" stroke-width="2.5" opacity=".9" vector-effect="non-scaling-stroke"' + (k.dash ? ' stroke-dasharray="6 5"' : "") + "/>";
  const sx = ux, sy = -uy, nx = -sy, ny = sx;
  if (k.head === "bar") {
    const h = 16 * u;
    s += '<line x1="' + (x2 + nx * h) + '" y1="' + (y2 + ny * h) + '" x2="' + (x2 - nx * h) + '" y2="' + (y2 - ny * h) + '" stroke="#FBFBF9" stroke-width="9" stroke-linecap="round" vector-effect="non-scaling-stroke"/>';
    s += '<line x1="' + (x2 + nx * h) + '" y1="' + (y2 + ny * h) + '" x2="' + (x2 - nx * h) + '" y2="' + (y2 - ny * h) + '" stroke="' + k.color + '" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>';
  } else {
    const hl = 9 * u, hw = 5.5 * u, tx = x2 + sx * hl, ty = y2 + sy * hl;
    s += '<polygon points="' + tx + "," + ty + " " + (x2 + nx * hw) + "," + (y2 + ny * hw) + " " + (x2 - nx * hw) + "," + (y2 - ny * hw) + '" fill="' + k.color + '"/>';
  }
  return { svg: s, len, k, mid: { x: from.x + dx / 2, y: from.y + dy / 2 } };
}
let lastRoutes = "", lastLabels = "", lastMarks = "", lastZones = "", lastZoneLab = "", lastRing = "";
function setHTML(el, html, key) { if (el.__h !== html) { el.innerHTML = html; el.__h = html; } }

function renderFrame() {
  const fr = frame(), sim = fr.sim, offPos = fr.off, ball = fr.ball, defSolved = fr.def;
  const sc = scheme(), coverage = COVERAGES.find(c => c.id === S.coverageId) || COVERAGES[0];
  const zones = sc.zones && S.showDef && S.showZones ? defSolved.filter(d => d.zone) : [];
  setHTML($("zoneG"), zones.map(d => '<ellipse cx="' + d.x.toFixed(2) + '" cy="' + (100 - d.y).toFixed(2) + '" rx="' + (d.rx / 2).toFixed(2) + '" ry="' + (d.ry / 2).toFixed(2) + '" fill="' + d.color + '22" stroke="' + d.color + '88" stroke-width="2" vector-effect="non-scaling-stroke"/>').join(""));
  setHTML($("zoneLab"), S.showLabels ? zones.map(d => '<span class="zl" style="left:' + L(d.x.toFixed(2)) + ";top:calc(" + T((d.y + d.ry / 2).toFixed(2)) + ' + 2px);color:' + d.color + '">' + esc(d.label) + "</span>").join("") : "");
  let tr = "";
  if (S.showTrails && (S.simOn || S.drag)) BOARD.trail.slice(1).forEach((f, ti) => {
    const o = .3 - ti * .026; if (o <= .02) return;
    if (S.showOff) f.off.forEach(p => { tr += '<circle cx="' + p.x.toFixed(2) + '" cy="' + (100 - p.y).toFixed(2) + '" r="' + (4.5 * 100 / W).toFixed(3) + '" fill="#1E2227" opacity="' + o.toFixed(3) + '"/>'; });
    tr += '<circle cx="' + f.ball.x.toFixed(2) + '" cy="' + (100 - f.ball.y - 2.4).toFixed(2) + '" r="' + (3.5 * 100 / W).toFixed(3) + '" fill="#E07B39" opacity="' + o.toFixed(3) + '"/>';
  });
  setHTML($("trailSvg"), tr);
  let openIdx = -1, openGap = 0;
  offPos.forEach((p, i) => { let near = 1e9; defSolved.forEach(d => { near = Math.min(near, feet(p, d)); }); if (near > openGap) { openGap = near; openIdx = i; } });
  if (openGap < 7) openIdx = -1;
  setHTML($("ringLay"), (S.showRead && S.showOff && openIdx >= 0)
    ? '<div class="ring" style="left:' + L(offPos[openIdx].x.toFixed(2)) + ";top:" + T(offPos[openIdx].y.toFixed(2)) + ';width:calc(var(--tok) * 1.74);height:calc(var(--tok) * 1.74);border:2px dashed #2C8267;background:#2C826714"><span class="chipc" style="color:#2C8267;transform:translateY(-9px)">Most open · ' + Math.round(openGap) + " ft</span></div>" : "");
  let rs = "";
  if (S.showDef && S.showOff) defSolved.forEach((d, di) => {
    if (hiddenDef(di)) return;
    const man = d.guards == null ? null : offPos[d.guards]; if (!man) return;
    rs += '<line x1="' + d.x.toFixed(2) + '" y1="' + (100 - d.y).toFixed(2) + '" x2="' + man.x.toFixed(2) + '" y2="' + (100 - man.y).toFixed(2) + '" stroke="' + d.color + '99" stroke-width="1.5" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>';
  });
  const labels = [];
  if (sim && S.showRoutes && S.showOff && !sim.atEnd) {
    sim.a.off.forEach((p, j) => {
      const to = { x: sim.b.off[j][0], y: sim.b.off[j][1] };
      if (Math.hypot(to.x - p[0], to.y - p[1]) < 5) return;
      const g = routeSvg(offPos[j], to, (sim.a.types || {})[j] || "cut");
      if (g.len <= 4) return;
      rs += g.svg; if (g.len > 12) labels.push(g);
    });
    if (sim.a.pass) { const g = routeSvg(ball, { x: sim.b.ball[0], y: sim.b.ball[1] }, sim.a.pass); if (g.len > 4) { rs += g.svg; labels.push(g); } }
  }
  rs += quizMarks();
  setHTML($("routeSvg"), rs);
  setHTML(labBox, S.showLabels ? labels.map(g => '<span class="chipc rlab" style="left:' + L(g.mid.x.toFixed(2)) + ";top:" + T(g.mid.y.toFixed(2)) + ";color:" + g.k.color + '">' + esc(g.k.word) + "</span>").join("") : "");
  const ghosts = S.showCompare && S.showDef ? (fr.ghost || []) : [];
  ghostEls.forEach((e, i) => { const d = ghosts[i]; e.hidden = !d; if (d) { place(e, d.x, d.y); setTxt(e, "X" + (i + 1)); } });
  defEls.forEach((e, i) => {
    const d = S.showDef && !hiddenDef(i) ? defSolved[i] : null; e.hidden = !d; if (!d) return;
    place(e, d.x, d.y); setTxt(e, "X" + (i + 1));
    if (e.__c !== d.color) { e.style.color = d.color; e.style.borderColor = d.color; e.__c = d.color; }
  });
  offEls.forEach((e, i) => {
    const p = S.showOff ? offPos[i] : null; e.hidden = !p; if (!p) return;
    place(e, p.x, p.y);
    const scr = sim && !sim.atEnd && ["screen", "down", "pin", "back"].indexOf((sim.a.types || {})[i]) >= 0;
    e.style.borderColor = scr ? "#7A5BA6" : "";
  });
  place(ballEl, ball.x, ball.y, "translate(10%,-135%)");
  let mk = "";
  if (sim && S.showOff && !sim.atEnd) Object.keys(sim.a.types || {}).filter(k => ["screen", "down", "pin", "back"].indexOf(sim.a.types[k]) >= 0).forEach(k => {
    const p = offPos[+k]; if (!p) return;
    mk += '<div class="ring smark" style="left:' + L(p.x.toFixed(2)) + ";top:" + T(p.y.toFixed(2)) + ';width:calc(var(--tok) * 1.53);height:calc(var(--tok) * 1.53);background:#7A5BA61F;border:2px solid #7A5BA6">' +
      (S.showLabels ? '<span class="chipc" style="transform:translateY(-11px)">' + esc((ROUTE_KIND[sim.a.types[k]] || ROUTE_KIND.screen).word) + "</span>" : "") + "</div>";
  });
  setHTML(markBox, mk);
  const capList = S.showDef && S.showLabels ? defSolved.map((d, i) => ({ d, i })).filter(o => (!sc.zones || !o.d.zone) && !hiddenDef(o.i)) : [];
  const placed = [];
  capEls.forEach((e, ci) => {
    const o = capList[ci]; e.hidden = !o; if (!o) return;
    const d = o.d;
    // a caption flips above its token only when another caption is clearly in the way, and flips back with margin
    const clash = placed.some(p => Math.abs(p.x - d.x) < (capSide[ci] ? 17 : 15) && Math.abs(p.y - d.y) < (capSide[ci] ? 10 : 8) && !p.above);
    capSide[ci] = clash;
    placed.push({ x: d.x, y: d.y, above: clash });
    setTxt(e, d.label);
    if (e.__c !== d.color) { e.style.color = d.color; e.style.boxShadow = "0 0 0 1px " + d.color + "44"; e.__c = d.color; }
    place(e, d.x, d.y, "translate(-50%," + (clash ? (-TOK * .79).toFixed(1) : (TOK * .79).toFixed(1)) + "px) translate(0,-50%)");
  });
  $("scrubFill").style.transform = "scaleX(" + (sim ? sim.progress : 0).toFixed(4) + ")";
  setTxt($("beatLabel"), sim ? "Beat " + sim.beat + " of " + sim.beats : "Live board");
  const bs = beats();
  const beatNow = bs[sim ? Math.min(bs.length - 1, Math.round(S.simTime / BEAT_MS)) : 0];
  setTxt($("actK"), sim ? (beatNow && beatNow.act ? beatNow.act : "Live board") : "Live board — drag anything");
  setTxt($("actT"), sim ? sim.note : "Move the ball or any jersey and the defense re-solves from scratch: the same rules, at whatever spot you put it.");
  const dn = defenseText(offPos, ball, sim);
  setTxt($("defK"), dn[0]); setTxt($("defT"), dn[1]);
  setTxt($("simBtn"), S.simOn ? "Pause" : !sim ? "Run it" : (S.simDir > 0 ? (sim.progress >= 1 ? "Run it again" : "Keep going") : (sim.progress <= 0 ? "Rewind it again" : "Keep rewinding")));
  [].forEach.call($("beatChips").children, (b, i) => b.classList.toggle("on", !!sim && sim.beat === i + 1 && Math.abs(S.simTime - i * BEAT_MS) < BEAT_MS * .5));
  [].forEach.call($("spotChips").children, (b, i) => { const p = BALL_SPOTS[i]; b.classList.toggle("on", !sim && Math.abs(ball.x - p.x) < 3 && Math.abs(ball.y - p.y) < 3); });
}
// Defense explanation follows the beat the defense is showing (keyframe), so the text and the picture agree.
function defenseText(offPos, ball, sim) {
  const sc = scheme(), coverage = COVERAGES.find(c => c.id === S.coverageId) || COVERAGES[0];
  let refOff = offPos, refBall = ball;
  if (sim) { const bi = sim.beat - 1, b = beats()[bi]; refOff = b.off.map(p => ({ x: p[0], y: p[1] })); refBall = { x: b.ball[0], y: b.ball[1] }; KF = { screener: b.screener != null ? b.screener : -1, mem: {} }; }
  let dk, dn;
  try {
    if (sc.zones) { const m = KF ? KF.mem : null; dk = sc.name; dn = (sc.regionNotes && sc.regionNotes[ballRegion(refBall).zone]) || sc.note; }
    else if (sc.weak) {
      const left = weakSide(refBall);
      dk = sc.name + (left ? " · Left side: no middle" : " · Right side: force middle");
      dn = left ? "Left side. Forcing his left hand here means forcing the sideline, so the defense plays no-middle: gaps jump to the ball and the goalie waits for the baseline drive. " + sc.note
                : "Right side. Forcing his left hand here means forcing him into the middle, where the help is already packed in the gaps. Off the ball, sit halfway to the ball a step inside the arc instead of denying. " + sc.note;
    }
    else if (sc.nomid) {
      const c = nmContext(refOff, refBall);
      dk = sc.name + (c.live ? (c.sideScreen ? " · Ice" : " · Drop") : c.drive ? " · Baseline drive" : c.breach ? " · Breach" : "");
      dn = c.live ? (c.sideScreen ? NOMID_NOTES.iceSide : NOMID_NOTES.dropMid) : c.drive ? NOMID_NOTES.drive : c.breach ? NOMID_NOTES.breach : sc.note;
    } else {
      const scr = liveScreener(refOff, refBall);
      const live = scr >= 0 && dist(refOff[scr], refBall) < 30;
      const weak = live && coverage.id === "ice" && Math.abs(refBall.x - 50) <= 16.33;
      dk = sc.name + " · " + (weak ? "Ice → Weak" : coverage.name);
      dn = live ? coverage.note + (weak ? " " + WEAK_NOTE : "") : sc.note;
    }
  } finally { KF = null; }
  return [dk, dn];
}

/* ===================== Controls ===================== */
function menuHtml(key, options) {
  if (S.menu !== key) return "";
  return '<div class="panel" role="listbox">' + options.map((o, i) =>
    '<button class="opt' + (o.on ? " on" : "") + '" data-pick="' + key + ":" + i + '" role="option" aria-selected="' + o.on + '"><b>' + esc(o.name) + "</b><span>" + esc(o.desc) + "</span></button>").join("") + "</div>";
}
function setDD(btn, label) { btn.innerHTML = esc(label) + '<span class="car">' + "▾" + "</span>"; }
function renderControls() {
  const sc = scheme(), cov = COVERAGES.find(c => c.id === S.coverageId) || COVERAGES[0], os = offSet();
  shadow.querySelectorAll(".panel").forEach(p => p.remove());
  setDD($("offBtn"), os.name); $("offHint").textContent = os.desc;
  setDD($("covBtn"), sc.name); $("covHint").textContent = sc.desc;
  const screenFixed = sc.zones || sc.nomid;
  setDD($("screenBtn"), sc.zones ? "—" : sc.nomid ? "Ice side · Drop middle" : cov.name);
  $("screenHint").textContent = sc.zones ? "Zones don't hedge or switch — the shape slides instead."
    : sc.nomid ? "Built into no middle: side screens are iced so the ball goes baseline; middle screens are dropped. Pick another coverage to switch to Man to man."
    : cov.desc;
  $("screenRow").classList.toggle("dim", screenFixed);
  const rows = { off: OFF_SETS.map(o => ({ name: o.name, desc: o.desc, on: S.setId === o.id })),
    cov: SCHEMES.map(s2 => ({ name: s2.name, desc: s2.desc, on: S.schemeId === s2.id })),
    screen: COVERAGES.map(c => ({ name: c.name, desc: c.desc, on: !screenFixed && S.coverageId === c.id })) };
  ["off", "cov", "screen"].forEach(k => {
    const row = shadow.querySelector('.crow[data-menu="' + k + '"]');
    if (S.menu === k) row.insertAdjacentHTML("beforeend", menuHtml(k, rows[k]));
    $(k === "off" ? "offBtn" : k === "cov" ? "covBtn" : "screenBtn").setAttribute("aria-expanded", S.menu === k);
  });
  const cid = compareId();
  const layers = [["Offense", "showOff"], ["Defense", "showDef"], ["Zone areas", "showZones"], ["Routes", "showRoutes"], ["Role labels", "showLabels"], ["Most open", "showRead"], ["Motion trail", "showTrails"], ["Compare", "showCompare"]];
  $("layerChips").innerHTML = layers.map(l => {
    const dis = l[1] === "showCompare" && !cid;
    return '<button class="schip' + (S[l[1]] && !dis ? " on" : " off") + '" data-layer="' + l[1] + '"' + (dis ? " disabled title=\"Compare works for Man to man and No middle\"" : "") + ">" + l[0] + "</button>";
  }).join("");
  $("ghostLegend").hidden = !(S.showCompare && cid);
  $("ghostLegendTxt").textContent = cid ? (scheme(cid).name + " (compare)") : "";
  $("speedChips").innerHTML = SPEEDS.map(sp => '<button class="schip' + (S.simSpeed === sp[1] ? " on" : "") + '" data-speed="' + sp[1] + '">' + sp[0] + "</button>").join("");
  $("beatChips").innerHTML = beats().map((b, i) => '<button class="schip" data-beat="' + i + '">' + (i + 1) + "</button>").join("");
  $("spotChips").innerHTML = BALL_SPOTS.map((b, i) => '<button class="schip" data-spot="' + i + '">' + esc(b.label) + "</button>").join("");
  const bs = beats();
  const sc2 = $("scrub"); sc2.querySelectorAll("i").forEach(x => x.remove());
  bs.forEach((b, i) => { if (i === 0 || i === bs.length - 1) return; const t = document.createElement("i"); t.style.left = (i / (bs.length - 1) * 100) + "%"; sc2.appendChild(t); });
  $("revBtn").textContent = S.simDir < 0 ? "◀ Rewinding" : "▶ Forward";
  $("revBtn").classList.toggle("on", S.simDir < 0);
  $("wideBtn").textContent = S.wide ? "Exit full court" : "Full court";
  $("wideBtn").classList.toggle("on", S.wide);
  $("wrap").style.maxWidth = S.wide ? "1280px" : "820px";
  court.style.width = S.wide ? "min(100%, max(760px, calc(100vh - 150px)))" : "100%";
}
function changed() { dirty = true; }
function stopSim() { if (S.simOn) S.simOn = false; }

/* ===================== Events ===================== */
shadow.addEventListener("click", e => {
  const t = e.target.closest("button");
  if (!t) { if (S.menu && !e.target.closest(".panel")) { S.menu = null; changed(); } return; }
  const id = t.id;
  if (id === "offBtn" || id === "covBtn" || id === "screenBtn") {
    const k = id === "offBtn" ? "off" : id === "covBtn" ? "cov" : "screen";
    S.menu = S.menu === k ? null : k; changed(); return;
  }
  if (t.dataset.pick) {
    const [k, i] = t.dataset.pick.split(":");
    if (k === "off") { stopSim(); S.setId = OFF_SETS[+i].id; S.off = null; S.ball = null; S.simTime = 0; }
    if (k === "cov") { S.schemeId = SCHEMES[+i].id; }
    if (k === "screen") { S.coverageId = COVERAGES[+i].id; S.schemeId = "man"; }
    S.menu = null; changed(); return;
  }
  if (S.menu) { S.menu = null; changed(); }
  if (t.dataset.layer) { S[t.dataset.layer] = !S[t.dataset.layer]; changed(); return; }
  if (t.dataset.speed) { S.simSpeed = +t.dataset.speed; changed(); return; }
  if (t.dataset.beat != null) { stopSim(); S.simTime = +t.dataset.beat * BEAT_MS; S.off = null; S.ball = null; changed(); return; }
  if (t.dataset.spot != null) {
    const b = BALL_SPOTS[+t.dataset.spot], fr = frame();
    stopSim(); S.ball = { x: b.x, y: b.y }; S.off = fr.off.map(p => ({ x: p.x, y: p.y })); S.simTime = 0; changed(); return;
  }
  if (id === "simBtn") {
    if (S.simOn) { stopSim(); changed(); return; }
    const total = (beats().length - 1) * BEAT_MS;
    if (S.simDir > 0 && S.simTime >= total) S.simTime = 0;
    if (S.simDir < 0 && S.simTime <= 0) S.simTime = total;
    S.simOn = true; S.off = null; S.ball = null; changed(); return;
  }
  if (id === "revBtn") { S.simDir = S.simDir < 0 ? 1 : -1; changed(); return; }
  if (id === "restartBtn" || id === "resetBtn") { stopSim(); S.simTime = 0; S.off = null; S.ball = null; changed(); return; }
  if (id === "wideBtn") { S.wide = !S.wide; changed(); return; }
});
shadow.addEventListener("keydown", e => { if (e.key === "Escape" && S.menu) { S.menu = null; changed(); } });
$("scrub").addEventListener("click", e => {
  const r = e.currentTarget.getBoundingClientRect(), total = (beats().length - 1) * BEAT_MS;
  stopSim(); S.simTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * total; S.off = null; S.ball = null; changed();
});
function courtPoint(e) {
  const r = court.getBoundingClientRect();
  return { x: Math.max(3, Math.min(97, 100 - ((e.clientX - r.left) / r.width) * 100)),
    y: Math.max(3, Math.min(97, 100 - ((e.clientY - r.top) / r.height) * 100)) };
}
court.addEventListener("pointerdown", e => {
  if (QUIZ) { e.preventDefault(); placeGuess(courtPoint(e)); return; }
  if (opts.locked) return;
  const tok = e.target.closest("[data-off],[data-ball]");
  if (!tok) return;
  e.preventDefault();
  const fr = frame();
  stopSim();
  S.drag = tok.dataset.ball ? { team: "ball" } : { team: "off", i: +tok.dataset.off };
  S.simTime = 0; S.off = fr.off.map(x => ({ x: x.x, y: x.y })); S.ball = { x: fr.ball.x, y: fr.ball.y };
  try { court.setPointerCapture(e.pointerId); } catch (_) {}
  changed();
});
court.addEventListener("pointermove", e => {
  if (!S.drag) return;
  const pt = courtPoint(e);
  if (S.drag.team === "ball") S.ball = pt;
  else {
    const i = S.drag.i, prev = S.off[i];
    const carrying = S.ball && dist(S.ball, prev) < 8;
    S.off = S.off.map((p, j) => j === i ? pt : p);
    if (carrying) S.ball = pt;
  }
});
function up() { if (S.drag) { S.drag = null; changed(); } }
court.addEventListener("pointerup", up); court.addEventListener("pointercancel", up); court.addEventListener("lostpointercapture", up);


/* ===================== Placement quiz (added) ===================== */
const Q = { guess: null };
function hiddenDef(i) { return !!QUIZ && !Q.guess && i === QUIZ.hide; }
function quizTarget() { const t = keyDefense(S.schemeId, Math.min(beats().length - 1, opts.beat || 0))[QUIZ.hide]; return { x: t.x, y: t.y }; }
function placeGuess(p) {
  if (!QUIZ || Q.guess) return;
  Q.guess = p;
  const t = quizTarget();
  const m = Math.hypot((p.x - t.x) * MX, (p.y - t.y) * MY);
  changed();
  if (QUIZ.onAnswer) QUIZ.onAnswer(m, t);
}
function quizMarks() {
  if (!QUIZ || !Q.guess) return "";
  const t = quizTarget(), g = Q.guess;
  return '<line x1="' + g.x + '" y1="' + (100 - g.y) + '" x2="' + t.x + '" y2="' + (100 - t.y) + '" stroke="#8A9299" stroke-width="1.5" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/>' +
    '<circle cx="' + g.x + '" cy="' + (100 - g.y) + '" r="2.6" fill="none" stroke="#E07B39" stroke-width="3" vector-effect="non-scaling-stroke"/>';
}

/* ===================== Boot ===================== */
if (opts.beat) S.simTime = opts.beat * BEAT_MS;

sizeCourt();
renderControls();
renderFrame();
requestAnimationFrame(tick);

return {
  destroy() { DEAD = true; clearInterval(TIMER); if (RO) RO.disconnect(); shadow.innerHTML = ""; },
  answer() { return QUIZ ? quizTarget() : null; },
  /* New for the Coach's Board: every set with its beats and the solved defense per beat. */
  library(schemeId) {
    const keep = S.setId, sc = schemeId || "man";
    const out = OFF_SETS.filter(o => BEATS[o.id]).map(o => {
      S.setId = o.id;
      return { id: o.id, name: o.name, desc: o.desc, beats: BEATS[o.id].map((b, i) => Object.assign({}, b, {
        def: keyDefense(sc, i).map(d => [+d.x.toFixed(1), +d.y.toFixed(1)]) })) };
    });
    S.setId = keep;
    return out;
  },
};

}
