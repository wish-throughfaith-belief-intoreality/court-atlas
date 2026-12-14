import type { Module } from '../types'
import type { FloorSet } from '../../floor/engine'

const OPENED = '2026-12-14'

export const SPAIN: FloorSet = {
  id: 'spainPnr', name: 'Spain pick-and-roll', desc: 'High ball screen plus a back screen on the roller\'s defender.',
  beats: [
    { off: [[50, 66], [50, 42], [8, 12], [92, 12], [66, 52]], ball: [50, 66], types: { 4: 'screen' }, screener: 4,
      act: 'Spain set', note: '1 has the ball up top. 2 waits at the nail. 5 walks up to set a high ball screen.' },
    { off: [[50, 66], [50, 46], [8, 12], [92, 12], [56, 62]], ball: [50, 66], types: { 0: 'drive', 4: 'roll', 1: 'back' }, screener: 4,
      act: 'Screen, roll, back screen', note: '1 uses the screen going left. As 5 rolls, 2 back-screens 5\'s defender, who is trying to recover to the roller.' },
    { off: [[36, 52], [50, 52], [8, 12], [92, 12], [50, 28]], ball: [36, 52], types: { 1: 'pop' }, pass: 'pocket',
      act: 'Two threats at once', note: 'The roller is free if the back screen lands; if the defence switches or helps, 2 pops to the top for a three.' },
    { off: [[36, 52], [52, 66], [8, 12], [92, 12], [50, 18]], ball: [50, 18],
      act: 'Finish', note: 'Pocket pass to the roller. Scariolo\'s cue: the back screener does not release until the roller gets past them.' },
  ],
}

export const CHICAGO: FloorSet = {
  id: 'chicago', name: 'Chicago (pin down into handoff)', desc: 'Pin down for a guard, straight into a dribble handoff with the big.',
  beats: [
    { off: [[10, 14], [24, 46], [78, 46], [90, 14], [50, 64]], ball: [50, 64], types: { 1: 'pin' },
      act: 'Delay look', note: 'Five out. The big (5) has the ball at the top. 1 is in the left corner; 2 comes down to set a pin down.' },
    { off: [[10, 14], [16, 26], [78, 46], [90, 14], [50, 64]], ball: [50, 64], types: { 0: 'curl' },
      act: 'Pin down', note: '2 pins 1\'s defender. 1 comes up off it toward the big.' },
    { off: [[42, 60], [22, 22], [78, 46], [90, 14], [50, 64]], ball: [50, 64], pass: 'pass', types: { 4: 'roll' }, screener: 4,
      act: 'Handoff', note: 'The big hands off and screens in one motion, then rolls. If 1\'s defender is still trailing the pin down, the big can keep it and slip.' },
    { off: [[42, 60], [22, 22], [78, 46], [90, 14], [54, 30]], ball: [42, 60],
      act: 'Downhill', note: '1 is going downhill with a head start on a defender who had to fight two screens.' },
  ],
}

export const FLOPPY: FloorSet = {
  id: 'floppy', name: 'Floppy (single-double)', desc: 'Shooter under the rim picks the single screen or the double.',
  beats: [
    { off: [[50, 66], [36, 16], [50, 6], [62, 14], [68, 22]], ball: [50, 66], types: { 2: 'cut' },
      act: 'Floppy set', note: 'The shooter (3) starts under the basket. Single screener on one block, double screen on the other. The shooter chooses.' },
    { off: [[50, 66], [36, 16], [82, 40], [62, 14], [68, 22]], ball: [50, 66], pass: 'entry',
      act: 'Off the double', note: 'Reading the defender: if they trail, curl; if they cheat under, fade or flare. Here 3 comes off the double to the wing.' },
    { off: [[50, 66], [36, 16], [82, 40], [62, 14], [68, 22]], ball: [82, 40],
      act: 'Catch and shoot', note: 'The shot comes on the catch. The single-side screener is ready to slip or re-screen if the defence switches.' },
  ],
}

export const m12: Module = {
  id: 'named-sets',
  number: 12,
  title: 'Named sets: Horns, Spain, Chicago, Floppy',
  region: 'offense',
  tier: 'building',
  minutes: 70,
  prereqs: ['pnr'],
  passMark: 0.8,
  goal: 'Recognise the actions pro and college teams run by name, know each one\'s first and second option, and watch them play out on The Floor.',
  sources: [
    { id: 'fiba-term2', author: 'FIBA Europe Coaching Department', year: '2022', title: 'FIBA Europe basketball terminology', url: 'https://www.basket.no/contentassets/d5ab4e7dffaa4a1aa20cfc6fe84659c0/fiba-europe-basketball-terminology_2022.pdf', opened: OPENED, kind: 'federation' },
    { id: 'delgado17', author: 'Delgado, D.', year: '2017', title: 'Video breakdown: The Horns set in the NBA', publisher: 'NBC Sports', url: 'https://www.nbcsports.com/nba/news/video-breakdown-horns-set-nba-basketball-hawks-grizzlies-blazers-warriors-carbaugh', opened: OPENED, kind: 'video' },
    { id: 'spinella17', author: 'Spinella, A.', year: '2017', title: 'Rockets Spain PNR', publisher: 'FastModel Sports PlayBank (diagram and video link)', url: 'https://playbank.fastmodelsports.com/library/basketball/fastdraw/184410/play-Rockets-Spain-PNR', opened: OPENED, kind: 'playbook' },
    { id: 'scariolo', author: 'Fleming, J.', year: '2018', title: 'Sergio Scariolo: Spain pick & roll (notes on Scariolo\'s clinic)', url: 'https://medium.com/@flemingjack1995/sergio-scariolo-spain-pick-roll-8a54fdc83417', opened: OPENED, kind: 'clinic' },
    { id: 'bad-chicago2', author: 'The Basketball Action Dictionary', year: 'n.d.', title: 'Chicago', url: 'https://medium.com/thebasketballactiondictionary/chicago-72a00bdf2338', opened: OPENED, kind: 'article' },
    { id: 'bad-floppy', author: 'The Basketball Action Dictionary', year: 'n.d.', title: 'Floppy', url: 'https://medium.com/thebasketballactiondictionary/floppy-8e63a819df18', opened: OPENED, kind: 'article' },
  ],
  lessons: [
    {
      title: 'Horns',
      objective: 'Recognise the Horns alignment and its first options.',
      read: [{ source: 'delgado17', note: 'watch the embedded video breakdown' }],
      ideas: [
        { text: 'Horns: "two high posts at the elbows, two wings in the corners, and a point guard at the top." It is "one of the most ubiquitous formations in the NBA."', label: 'convention', sources: ['delgado17'] },
        { text: 'Because the bigs start high, both can set a ball screen, and the corners are already spaced. One screen rolls while the other pops, so the low defender has to choose.', label: 'convention', sources: ['delgado17'] },
        { text: 'Horns is an alignment, not one play. FIBA Europe lists it as an entry; teams run pick-and-roll, elbow entries, high-low and cuts out of it.', label: 'convention', sources: ['fiba-term2', 'delgado17'] },
      ],
      scenes: [
        { title: 'Horns: roll and pop', caption: 'Run it. 5 screens and rolls, 4 pops; read the big\'s feet, then the low defender.', floor: { set: 'horns', scheme: 'man', coverage: 'drop' } },
        { title: 'Horns: elbow entry, high-low', caption: 'Same alignment, different play: entry to the elbow, opposite big seals for the high-low.', floor: { set: 'hornsElbow', scheme: 'man' } },
      ],
      check: [
        { id: 'c12.1-1', kind: 'mc', lesson: 0, prompt: 'In Horns, where are the two bigs?', options: ['On the blocks', 'At the elbows', 'In the corners'], answer: 1, explain: 'Two high posts at the elbows.' },
      ],
    },
    {
      title: 'Spain pick-and-roll',
      objective: 'Explain how Spain adds a back screen to the pick-and-roll and who is open.',
      read: [{ source: 'fiba-term2', note: '"Spain ball screen", p. 41' }, { source: 'spinella17', note: 'diagram and video' }, { source: 'scariolo' }],
      ideas: [
        { text: 'Spain ball screen: "an on-ball screen action combined with a back-screen." A third player back-screens the roller\'s defender.', label: 'convention', sources: ['fiba-term2'] },
        { text: 'The Rockets\' version: a shooter at the nail back-screens for the big, the big sets the high ball screen, and as the big rolls the shooter screens his defender and then pops to the top.', label: 'convention', sources: ['spinella17'] },
        { text: 'Sergio Scariolo (Spain national team): "Do not release from the back screen until the roller gets past you," and treat the foul line as the point guard\'s decision area.', label: 'convention', sources: ['scariolo'] },
        { text: 'Why it works against drop: the drop defender is the one being back-screened, so the rim is open. Switching defences can take it away but must switch two actions at once (our inference).', label: 'contested', sources: ['fiba-term2', 'spinella17'] },
      ],
      scenes: [
        { title: 'Spain on The Floor', caption: 'Step through the beats. Watch 2 screen the roller\'s defender, then pop.', floor: { set: 'spainPnr', scheme: 'man', coverage: 'drop', sets: [SPAIN] } },
      ],
      check: [
        { id: 'c12.2-1', kind: 'mc', lesson: 1, prompt: 'In Spain, who sets the back screen and on whom?', options: ['A third player, on the roller\'s defender', 'The roller, on the handler\'s defender', 'The handler, on the corner defender'], answer: 0, explain: 'A back screen on the roller\'s defender.' },
      ],
    },
    {
      title: 'Chicago',
      objective: 'Run the pin-down-into-handoff action and its slip counter.',
      read: [{ source: 'bad-chicago2' }],
      ideas: [
        { text: 'Chicago: a pin down screen straight into a dribble handoff. Also called Zoom, Deuce, staggered DHO, Pistol (triangle term) or Mash.', label: 'convention', sources: ['bad-chicago2'] },
        { text: 'From a 5-out "Delay" look, the big has the ball at the top; a guard in the corner comes off a pin down and takes the handoff with a running start.', label: 'convention', sources: ['bad-chicago2'] },
        { text: 'Counter: if the guard\'s defender is still trailing the pin down, the big passes and slips to the rim instead of screening, which "puts a lot of pressure on 5\'s defender."', label: 'convention', sources: ['bad-chicago2'] },
        { text: 'Teams often run it to the weak side, where help defenders cheat off their players. The Bulls ran it heavily for Derrick Rose.', label: 'convention', sources: ['bad-chicago2'] },
      ],
      scenes: [
        { title: 'Chicago on The Floor', caption: 'Pin down, then handoff. Notice how far 1\'s defender has to travel through two screens.', floor: { set: 'chicago', scheme: 'man', sets: [CHICAGO] } },
      ],
      check: [
        { id: 'c12.3-1', kind: 'mc', lesson: 2, prompt: 'The guard\'s defender is still stuck on the pin down. The big should...', options: ['Hand off anyway', 'Pass and slip to the rim', 'Hold the ball'], answer: 1, explain: 'That is the slip counter.' },
      ],
    },
    {
      title: 'Floppy',
      objective: 'Set up Floppy for a shooter and read the defender coming off screens.',
      read: [{ source: 'bad-floppy' }, { source: 'fiba-term2', note: '"Floppy action", p. 20' }],
      ideas: [
        { text: 'Floppy (also "single-double"): a player under the basket chooses a single screen to one side or a double screen to the other.', label: 'convention', sources: ['bad-floppy', 'fiba-term2'] },
        { text: 'If the first cutter takes the single, a second cutter can take the opposite side, so it looks like two pin downs.', label: 'convention', sources: ['bad-floppy'] },
        { text: 'It is a shooter\'s set: Reggie Miller, Ray Allen and Kyle Korver lived on it, and it ties into the Spurs\' motion ("Loop").', label: 'convention', sources: ['bad-floppy'] },
        { text: 'Reading the defender off any down screen: curl if they trail, fade or flare if they cheat under, straight cut to the catch if they stay attached. These reads come from Module 8\'s screen reads, applied here.', label: 'convention', sources: ['bad-floppy'] },
      ],
      scenes: [
        { title: 'Floppy on The Floor', caption: 'Shooter under the rim, single on one side, double on the other. Step through and watch the choice.', floor: { set: 'floppy', scheme: 'man', sets: [FLOPPY] } },
      ],
      check: [
        { id: 'c12.4-1', kind: 'mc', lesson: 3, prompt: 'Another name for Floppy?', options: ['Single-double', 'Horns twist', 'Ice'], answer: 0, explain: 'Single screen one side, double the other.' },
      ],
      coachIt: 'Pick one of these four sets that fits your team. Walk it 5-on-0, then run it against a scout team that knows it is coming. Note which option they take away first.',
    },
  ],
  test: [
    { id: 't12-1', kind: 'mc', lesson: 0, prompt: 'Where are the corners in Horns?', options: ['Filled by the two wings', 'Empty', 'Filled by the bigs'], answer: 0, explain: 'Two wings in the corners.', sources: ['delgado17'] },
    { id: 't12-2', kind: 'mc', lesson: 0, prompt: 'Why is Horns hard to guard with one coverage?', options: ['Both high bigs can screen, and one can roll while the other pops', 'It is illegal to switch', 'It has no screens'], answer: 0, explain: 'Two live screeners and spaced corners.', sources: ['delgado17'] },
    { id: 't12-3', kind: 'short', lesson: 0, prompt: 'Name two different plays you could run out of a Horns alignment.', answer: 'Any two: high pick-and-roll with roll and pop, elbow entry high-low, guard cuts off the elbows, Spain from Horns, handoff.', explain: 'Horns is an alignment, not one play.', sources: ['delgado17', 'fiba-term2'] },
    { id: 't12-4', kind: 'mc', lesson: 1, prompt: 'FIBA Europe defines the Spain ball screen as...', options: ['An on-ball screen combined with a back screen', 'A double screen on the baseline', 'A zone offence'], answer: 0, explain: 'Glossary, p. 41.', sources: ['fiba-term2'] },
    { id: 't12-5', kind: 'mc', lesson: 1, prompt: 'Scariolo\'s timing rule for the back screener?', options: ['Release before the roll', 'Do not release until the roller gets past you', 'Never release'], answer: 1, explain: 'Hold the back screen until the roller is past.', sources: ['scariolo'] },
    { id: 't12-6', kind: 'mc', lesson: 1, prompt: 'After the back screen, where does the back screener go in the Rockets\' version?', options: ['Pops to the top', 'Rolls to the rim', 'Goes to the corner'], answer: 0, explain: 'The shooter pops to the top of the key.', sources: ['spinella17'] },
    { id: 't12-7', kind: 'mc', lesson: 1, prompt: 'Against a drop defence, Spain mainly attacks...', options: ['The drop big, who gets back-screened', 'The corner defenders', 'The press break'], answer: 0, explain: 'The back screen hits the defender guarding the roll.', sources: ['fiba-term2'] },
    { id: 't12-8', kind: 'mc', lesson: 2, prompt: 'Chicago combines which two actions?', options: ['Pin down and dribble handoff', 'Back screen and post-up', 'Flare and skip'], answer: 0, explain: 'Pin down into DHO.', sources: ['bad-chicago2'] },
    { id: 't12-9', kind: 'mc', lesson: 2, prompt: 'Which is NOT another name for Chicago?', options: ['Zoom', 'Mash', 'Box-and-one'], answer: 2, explain: 'Box-and-one is a defence.', sources: ['bad-chicago2'] },
    { id: 't12-10', kind: 'mc', lesson: 3, prompt: 'Where does the Floppy shooter start?', options: ['Under the basket', 'At half court', 'At the elbow'], answer: 0, explain: 'Under the rim, choosing a side.', sources: ['bad-floppy'] },
    { id: 't12-11', kind: 'short', lesson: 3, prompt: 'Coming off the double, your shooter sees the defender trailing right behind. What cut?', answer: 'Curl toward the basket (tight around the screen), since a trailing defender cannot cut it off.', explain: 'Trail → curl.', sources: ['bad-floppy'] },
    { id: 't12-12', kind: 'short', lesson: 2, prompt: 'Why run Chicago to the weak side?', answer: 'Weak-side defenders tend to cheat off their players to help, so they are slower to react to the pin down and handoff.', explain: 'From the Action Dictionary entry.', sources: ['bad-chicago2'] },
  ],
}
