import type { Module } from '../types'
import type { FloorSet } from '../../floor/engine'

const OPENED = '2026-12-14'

export const ELEVATOR: FloorSet = {
  id: 'elevator', name: 'Elevator doors', desc: 'Shooter runs through a gap between two screeners, who close it behind him.',
  beats: [
    { off: [[30, 62], [50, 14], [92, 12], [45, 52], [55, 52]], ball: [30, 62], types: { 1: 'cut' },
      act: 'Doors open', note: '4 and 5 stand side by side above the free-throw line with a gap between them. The shooter (2) starts under the rim.' },
    { off: [[30, 62], [50, 46], [92, 12], [45, 52], [55, 52]], ball: [30, 62], types: { 1: 'cut' },
      act: 'Through the gap', note: '2 sprints up the lane and through the gap. The defender has to follow.' },
    { off: [[30, 62], [50, 68], [92, 12], [48, 52], [52, 52]], ball: [30, 62], pass: 'pass',
      act: 'Doors close', note: 'As soon as 2 is through, 4 and 5 step shoulder to shoulder. The trailing defender runs into a closed door.' },
    { off: [[30, 62], [50, 68], [92, 12], [48, 52], [52, 52]], ball: [50, 68],
      act: 'Catch and shoot', note: 'The pass arrives at the top of the key. The shot comes on the catch.' },
  ],
}

export const ELEVATOR_DECOY: FloorSet = {
  id: 'elevatorDecoy', name: 'Elevator decoy: back screen', desc: 'Sell the elevator, then the shooter back-screens a big.',
  beats: [
    { off: [[30, 62], [50, 14], [92, 12], [45, 52], [55, 52]], ball: [30, 62], types: { 1: 'cut' },
      act: 'Same look', note: 'Everything looks like elevator doors. The defence is focused on the shooter.' },
    { off: [[30, 62], [52, 44], [92, 12], [45, 52], [55, 52]], ball: [30, 62], types: { 1: 'back', 4: 'cut' },
      act: 'Back screen instead', note: 'At the last second 2 stops and back-screens 5\'s defender, who is looking at the shooter. 5 cuts to the rim.' },
    { off: [[30, 62], [52, 44], [92, 12], [45, 52], [52, 14]], ball: [30, 62], pass: 'pass',
      act: 'Lob or layup', note: 'The pass goes over the top to 5 for a layup: the counter the Warriors used against Memphis.' },
    { off: [[30, 62], [52, 44], [92, 12], [45, 52], [52, 14]], ball: [52, 14], act: 'Finish', note: 'Two threats from one look: the shot at the top, or the cut to the rim.' },
  ],
}

export const m14: Module = {
  id: 'elevator',
  number: 14,
  title: 'Elevator screen plays',
  region: 'offense',
  tier: 'building',
  minutes: 45,
  prereqs: ['named-sets'],
  passMark: 0.8,
  goal: 'Run elevator doors for a shooter, teach the screeners\' timing, and use the decoy and flex entries that NBA teams built around it.',
  sources: [
    { id: 'fiba-term3', author: 'FIBA Europe Coaching Department', year: '2022', title: 'FIBA Europe basketball terminology', url: 'https://www.basket.no/contentassets/d5ab4e7dffaa4a1aa20cfc6fe84659c0/fiba-europe-basketball-terminology_2022.pdf', opened: OPENED, kind: 'federation' },
    { id: 'delgado17b', author: 'Delgado, D.', year: '2017', title: 'Video breakdown: What does "elevator doors" mean in an NBA offense?', publisher: 'NBC Sports', url: 'https://nbcsports.com/nba/news/video-breakdown-what-does-elevator-doors-mean-in-an-nba-offense', opened: OPENED, kind: 'video' },
    { id: 'pollakoff13', author: 'Pollakoff, B.', year: '2013', title: 'Warriors use elevator screens to perfection to free up their shooters (video)', publisher: 'NBC Sports', url: 'https://www.nbcsports.com/nba/news/warriors-use-elevator-screens-to-perfection-to-free-up-their-shooters-video', opened: OPENED, kind: 'video' },
    { id: 'kosel16', author: 'Kosel, W.', year: '2016', title: 'Golden State Warriors: Horns flex elevator', publisher: 'FastModel Sports PlayBank (diagram and video)', url: 'https://playbank.fastmodelsports.com/library/basketball/fastdraw/135468/play-Golden-State-Warriors--Horns-Flex-Elevator', opened: OPENED, kind: 'playbook' },
    { id: 'spinella16', author: 'Spinella, A.', year: '2016', title: 'Golden State Warriors: Flash X side elevator', publisher: 'FastModel Sports PlayBank', url: 'https://www.fastmodelsports.com/library/basketball/fastdraw/126583/play-Golden-State-Warriors--Flash-X-Side-Elevator', opened: OPENED, kind: 'playbook' },
    { id: 'coachhoops25', author: 'Coach Hoops', year: '2025', title: 'Elevator action', url: 'https://coachhoops.substack.com/p/elevator-action', opened: OPENED, kind: 'article' },
    { id: 'lou-elev', author: 'Lou, W.', year: 'n.d.', title: 'Warriors leave Grizzlies helpless with beautiful "elevator doors" variation (video)', publisher: 'theScore', url: 'https://thescore.com/nba/news/765260', opened: OPENED, kind: 'video' },
  ],
  lessons: [
    {
      title: 'Elevator doors',
      objective: 'Set up elevator doors and teach when the screeners close the gap.',
      read: [{ source: 'delgado17b', note: 'watch the embedded breakdown' }, { source: 'pollakoff13', note: 'the Warriors compilation' }, { source: 'fiba-term3', note: '"Elevator screen", p. 44' }],
      ideas: [
        { text: 'FIBA Europe: an elevator screen is "a three person off-ball screen in which one player runs in between the two screeners."', label: 'convention', sources: ['fiba-term3'] },
        { text: 'Two (or more) screeners stand side by side with a gap a teammate can run through. Once the shooter is through, they come together "shoulder to shoulder", and the gap closes "like a set of elevator doors slamming shut."', label: 'convention', sources: ['delgado17b', 'pollakoff13'] },
        { text: 'Typical personnel: the best shooter starting on the baseline or in a corner, the 4 and 5 as screeners near the elbows or just inside the arc, and a guard or wing with the ball. The catch is usually at the top of the key.', label: 'convention', sources: ['coachhoops25'] },
        { text: 'Mark Jackson\'s Warriors popularised it for Stephen Curry and Klay Thompson.', label: 'convention', sources: ['coachhoops25', 'pollakoff13'] },
        { text: 'Why it is hard to guard: it is off the ball and sudden, so defences struggle to switch, go under, or hedge it in time.', label: 'convention', sources: ['coachhoops25'] },
      ],
      scenes: [
        { title: 'Elevator doors on The Floor', caption: 'Step through: doors open, shooter through the gap, doors close, catch and shoot.', floor: { set: 'elevator', scheme: 'man', sets: [ELEVATOR] } },
      ],
      check: [
        { id: 'c14.1-1', kind: 'mc', lesson: 0, prompt: 'When do the two screeners close the gap?', options: ['Before the shooter arrives', 'Right after the shooter runs through', 'After the catch'], answer: 1, explain: 'Shoulder to shoulder as soon as the shooter is through.' },
      ],
      coachIt: 'Teach the doors 3-on-0 first: screeners call "open" and "close". Then add one defender on the shooter and count how often they get stuck.',
    },
    {
      title: 'Entries into the elevator',
      objective: 'Hide the elevator inside other action, the way NBA playbooks do.',
      read: [{ source: 'kosel16', note: 'diagram and video' }, { source: 'spinella16' }],
      ideas: [
        { text: 'Horns flex elevator (Warriors): 1 passes to 4, sets a flex screen for 2, then pops back for the ball. 2 cuts off the flex screen and then sprints straight through the elevator set by 5 and 4 for a three at the top.', label: 'convention', sources: ['kosel16'] },
        { text: 'Flash X side elevator (Warriors): after an entry to the high post and a guard scissor, Curry loops to the baseline and comes back up through an elevator screen from Green and Bogut.', label: 'convention', sources: ['spinella16'] },
        { text: 'The pattern: tire the shooter\'s defender with one action (flex screen, loop to the baseline), then hit them with the doors when they are trailing. That reading of the two plays is ours.', label: 'contested', sources: ['kosel16', 'spinella16'] },
      ],
      check: [
        { id: 'c14.2-1', kind: 'mc', lesson: 1, prompt: 'In the Warriors\' Horns flex elevator, what comes right before the elevator?', options: ['A flex screen', 'A full-court press', 'A post-up'], answer: 0, explain: 'The shooter comes off the flex screen, then through the doors.' },
      ],
    },
    {
      title: 'The decoy: making the doors a threat',
      objective: 'Use the defence\'s focus on the shooter to create a cut to the rim.',
      read: [{ source: 'lou-elev' }, { source: 'delgado17b', note: 'the "distraction" use' }],
      ideas: [
        { text: 'Elevator doors can be "a play in and of itself, and a means of distraction."', label: 'convention', sources: ['delgado17b'] },
        { text: 'Warriors vs Grizzlies: the set looked like elevator doors, both defenders focused on Thompson, and at the last second Thompson back-screened Zach Randolph instead, freeing Draymond Green for a layup. They ran it again seconds later.', label: 'convention', sources: ['lou-elev'] },
        { text: 'A decoy only works if the original play is a real threat. Run the straight elevator until the defence cheats, then go to the counter (our inference, consistent with how the Warriors used it).', label: 'contested', sources: ['lou-elev', 'delgado17b'] },
      ],
      scenes: [
        { title: 'Elevator decoy on The Floor', caption: 'Same look as the doors, but the shooter back-screens the big\'s defender. Step through it.', floor: { set: 'elevatorDecoy', scheme: 'man', sets: [ELEVATOR_DECOY] } },
      ],
      check: [
        { id: 'c14.3-1', kind: 'mc', lesson: 2, prompt: 'In the decoy, what does the shooter do instead of running through?', options: ['Sets a back screen for a big', 'Spots up in the corner', 'Calls for an isolation'], answer: 0, explain: 'A back screen on the big\'s defender, who is watching the shooter.' },
      ],
    },
  ],
  test: [
    { id: 't14-1', kind: 'mc', lesson: 0, prompt: 'How many players does FIBA Europe say make up an elevator screen action?', options: ['Two', 'Three', 'Five'], answer: 1, explain: 'A three-person off-ball screen.', sources: ['fiba-term3'] },
    { id: 't14-2', kind: 'mc', lesson: 0, prompt: 'Where does the shooter usually start?', options: ['At the top of the key', 'On the baseline or in a corner', 'At half court'], answer: 1, explain: 'Then cuts up through the screeners.', sources: ['coachhoops25'] },
    { id: 't14-3', kind: 'mc', lesson: 0, prompt: 'Where is the catch usually made?', options: ['In the lane', 'At the top of the key, beyond the arc', 'In the corner'], answer: 1, explain: 'Just beyond the arc near the top.', sources: ['coachhoops25'] },
    { id: 't14-4', kind: 'short', lesson: 0, prompt: 'Your screeners keep closing the doors too early and the shooter gets stuck. What do you teach?', answer: 'Leave the gap open until the shooter is through, then step together shoulder to shoulder; use a verbal "open/close" call.', explain: 'Timing: close right after the shooter passes.', sources: ['delgado17b', 'pollakoff13'] },
    { id: 't14-5', kind: 'mc', lesson: 0, prompt: 'Why do defences struggle with elevator screens?', options: ['They are off the ball and sudden, hard to switch or go under', 'They are illegal to guard', 'They always end in a post-up'], answer: 0, explain: 'Off-ball and sudden.', sources: ['coachhoops25'] },
    { id: 't14-6', kind: 'mc', lesson: 1, prompt: 'Which coach\'s Warriors popularised elevator doors?', options: ['Mark Jackson', 'Gregg Popovich', 'Phil Jackson'], answer: 0, explain: 'For Curry and Thompson.', sources: ['coachhoops25'] },
    { id: 't14-7', kind: 'mc', lesson: 1, prompt: 'In Horns flex elevator, who sets the flex screen for the shooter?', options: ['The point guard, after passing to 4', 'The centre', 'Nobody'], answer: 0, explain: '1 passes to 4, then screens for 2.', sources: ['kosel16'] },
    { id: 't14-8', kind: 'short', lesson: 1, prompt: 'Why run another action before the elevator?', answer: 'To make the shooter\'s defender chase and trail, so they arrive behind the shooter when the doors close.', explain: 'Our reading of the Warriors\' entries.', sources: ['kosel16', 'spinella16'] },
    { id: 't14-9', kind: 'mc', lesson: 2, prompt: 'Against Memphis, who scored off the elevator decoy?', options: ['Draymond Green, on a layup', 'Klay Thompson, on a three', 'Steph Curry, on a pull-up'], answer: 0, explain: 'Thompson back-screened Randolph; Green cut free.', sources: ['lou-elev'] },
    { id: 't14-10', kind: 'mc', lesson: 2, prompt: 'When should you call the decoy?', options: ['First possession, before the defence knows the doors', 'After the defence starts cheating to stop the shooter', 'Never'], answer: 1, explain: 'A decoy needs the original play to be a threat.', sources: ['lou-elev'] },
    { id: 't14-11', kind: 'mc', lesson: 0, prompt: 'Which description matches elevator doors?', options: ['Two screeners side by side, shooter through the gap, screeners close', 'Two screeners in a line for a curl', 'A ball screen with a back screen'], answer: 0, explain: 'The last option is Spain.', sources: ['delgado17b'] },
    { id: 't14-12', kind: 'short', lesson: 2, prompt: 'Name the two threats the decoy version creates from one look.', answer: 'The shooter at the top through the doors, and a big cutting to the rim off the shooter\'s back screen.', explain: 'Shot or layup.', sources: ['lou-elev'] },
  ],
}
