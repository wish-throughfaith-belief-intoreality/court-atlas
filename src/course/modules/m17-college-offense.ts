import type { Module } from '../types'
import type { FloorSet } from '../../floor/engine'

const OPENED = '2026-12-14'

/** UConn "Chin" into "Chin Option", simplified from Half Court Hoops' playbook notes. Data x < 50 is the offense's left. */
export const CHIN: FloorSet = {
  id: 'chin', name: 'Chin (UConn): back screen, then wide pin down', desc: 'Four out with a big at the elbow. The passer cuts off the big\'s back screen, then comes out off a wide pin down.',
  beats: [
    { off: [[50, 62], [20, 46], [80, 46], [38, 42], [68, 12]], ball: [50, 62], pass: 'entry',
      act: 'Chin alignment', note: 'Four perimeter players, the 4 at the left elbow, 5 low on the right. 1 enters to the left wing.' },
    { off: [[48, 60], [20, 46], [80, 46], [40, 48], [68, 12]], ball: [20, 46], types: { 0: 'cut', 3: 'pop' }, screener: 3,
      act: 'Chin: back screen', note: 'The 4 back-screens 1\'s defender at the elbow. 1 cuts to the rim: the first look is the layup, though UConn rarely scored off it directly.' },
    { off: [[44, 16], [20, 46], [88, 16], [50, 62], [70, 26]], ball: [20, 46], types: { 0: 'lift', 4: 'down' }, pass: 'swing', screener: 4,
      act: 'Into Chin Option', note: 'The 4 pops to the top for the reversal. 3 clears to the corner and 5 sets a wide pin down for 1.' },
    { off: [[76, 44], [20, 46], [88, 16], [50, 62], [70, 26]], ball: [50, 62], pass: 'swing',
      act: 'Off the pin down', note: '1 comes off 5\'s pin down to the right wing as the ball is reversed to the top.' },
    { off: [[76, 44], [20, 46], [88, 16], [50, 62], [62, 18]], ball: [76, 44],
      act: 'Catch and shoot, or dump to 5', note: 'If 1\'s defender trails, it is a wing jumper. If the big helps, 5 seals for a dump-off. Hurley calls this "layering actions": every first action sets up the next.' },
  ],
}

/** Blocker-mover "Wheel", simplified from the Cavalier Daily description. */
export const WHEEL: FloorSet = {
  id: 'wheel', name: 'Blocker-mover: Wheel (Virginia)', desc: 'Two blockers screen (a flare up top, a pin down low); the movers circle until someone is open.',
  beats: [
    { off: [[22, 48], [58, 62], [64, 14], [48, 56], [70, 26]], ball: [22, 48], types: { 3: 'screen', 4: 'down' },
      act: 'Wheel set', note: 'Movers: 1 (ball, left wing), 2 (right slot), 3 (low). Blockers: 4 near the top, 5 near the right block.' },
    { off: [[22, 48], [58, 62], [64, 14], [54, 58], [66, 22]], ball: [22, 48], types: { 1: 'fade', 2: 'lift' }, screener: 3,
      act: 'Flare and pin down', note: '4 sets a flare screen for 2, away from the ball. 5 pins down for 3 on the block.' },
    { off: [[22, 48], [84, 50], [68, 44], [54, 58], [66, 22]], ball: [22, 48], pass: 'skip',
      act: 'Movers come free', note: '2 flares to the right wing; 3 comes up off the pin down. The ball goes to whoever is open.' },
    { off: [[22, 48], [84, 50], [68, 44], [54, 58], [66, 22]], ball: [84, 50],
      act: 'Recycle', note: 'If nobody is open, the blockers reset their screens and the movers keep circling. A blocker left open crashes the glass; a small defender switched onto a blocker means a post-up.' },
  ],
}

export const m17: Module = {
  id: 'college-offense',
  number: 17,
  title: 'College offence: UConn, Virginia and Kansas',
  region: 'offense',
  tier: 'building',
  minutes: 55,
  prereqs: ['systems-offense', 'named-sets'],
  passMark: 0.8,
  goal: 'Understand how three top college programs build offence: UConn\'s layered off-ball actions, Virginia\'s blocker-mover, and Kansas\'s point-five rule, with the numbers behind them.',
  sources: [
    { id: 'cohen24', author: 'Cohen, M.', year: '2024', title: 'How Dan Hurley fashioned UConn into an offensive juggernaut and repeat title contender', publisher: 'FOX Sports', url: 'https://www.foxsports.com/stories/college-basketball/how-dan-hurley-fashioned-uconn-into-an-offensive-juggernaut-and-repeat-title-contender', opened: OPENED, kind: 'article' },
    { id: 'sperber23', author: 'Sperber, J.', year: '2023', title: 'How UConn dominated their way to a Final 4', publisher: 'Hoop Vision', url: 'https://hoopvision.substack.com/p/how-uconn-dominated-their-way-to', opened: OPENED, kind: 'film' },
    { id: 'pyper-uconn', author: 'Half Court Hoops (Coach Pyper)', year: 'n.d.', title: 'UConn\'s ridiculous playbook', url: 'https://halfcourthoops.substack.com/p/uconns-ridiculous-playbook', opened: OPENED, kind: 'playbook' },
    { id: 'lothrop21', author: 'Lothrop, C.', year: '2021', title: 'The systems that make Virginia basketball so successful', publisher: 'The Cavalier Daily', url: 'https://www.cavalierdaily.com/article/2021/03/lothrop-the-systems-that-make-virginia-basketball-so-successful', opened: OPENED, kind: 'article' },
    { id: 'tait21', author: 'Tait, M.', year: '2021', title: 'Pass, drive or shoot: KU\'s Bill Self emphasizing "point-five" approach with remade Kansas basketball roster', publisher: 'KUsports.com', url: 'https://www2.kusports.com/weblogs/tale-tait/2021/nov/05/pass-drive-or-shoot-kus-bill-self-emphas/', opened: OPENED, kind: 'clinic' },
    { id: 'hv-chin', author: 'Hoop Vision', year: 'n.d.', title: 'UConn\'s Chin series (The Starting Five newsletter)', url: 'https://hoopvision.substack.com/p/uconn-chin-series', opened: OPENED, kind: 'film' },
    { id: 'synergy17b', author: 'McBasketball, C.', year: '2017', title: 'Nylon Calculus: How to understand Synergy play type categories', publisher: 'FanSided', url: 'https://fansided.com/2017/09/08/nylon-calculus-understanding-synergy-play-type-data/', opened: OPENED, kind: 'data' },
  ],
  lessons: [
    {
      title: 'UConn: layering actions from one shell',
      objective: 'Describe Dan Hurley\'s offensive philosophy and the shot profile it produces.',
      read: [{ source: 'cohen24' }, { source: 'sperber23', note: 'watch the film segment on the offence' }],
      ideas: [
        { text: 'UConn moved away from isolation, traditional pick-and-roll and post-ups toward a motion offence of passing, cutting and off-ball screening. Hurley calls it "layering actions": one shell, many outcomes, with about a dozen opponent-specific alignments.', label: 'convention', sources: ['cohen24'] },
        { text: 'Reads are "if-then": a screener slips to the rim against a switch and pops for a jumper when the defence goes under.', label: 'convention', sources: ['cohen24'] },
        { text: 'The staff studied EuroLeague, EuroCup and club teams in Spain, Turkey, France, Russia and Australia, and prized threes, rim shots, free throws and transition over mid-range. Over 76% of their 2023-24 regular-season shots came from three or the restricted area.', label: 'research', sources: ['cohen24'] },
        { text: 'In 2022-23 UConn was top 10 nationally in assist rate and in points per game from off-ball screens; Jordan Hawkins scored 151 points off them, second in the country.', label: 'research', sources: ['sperber23'] },
        { text: 'Practice cue from Hurley: "Don\'t let the music stop!" The offence keeps moving until the defence breaks.', label: 'convention', sources: ['cohen24'] },
      ],
      data: [{
        title: 'UConn\'s offence in numbers', kind: 'measured', sample: 'FOX Sports (Cohen, 2024), entering the 2024 NCAA tournament; Half Court Hoops playbook counts.',
        columns: ['Measure', 'Figure'],
        rows: [['Adjusted offensive efficiency rank, 2018-19', '85th'], ['… 2021-22', '22nd'], ['… entering the 2024 tournament', '1st'], ['Effective FG% rank', '6th'], ['Assist rate rank', '6th'], ['Regular-season shots from three or the restricted area', 'over 76%'], ['Plays in the 2024 playbook', '150 (Purdue 142, Baylor 100, Kansas 93)']],
        takeaways: ['The shot profile matches the shot-value table from Module 7: rim and threes, very few long twos.', '150 plays sounds like a lot, but most are variations layered on a few families (Chin, Strong, Chicago, Flare). Teach the families, not the list (our reading).'],
        caveat: 'Ranks are national college ranks. Playbook counts come from a coach\'s collection, not the team.',
        sources: ['cohen24', 'pyper-uconn'],
      }],
      check: [
        { id: 'c17.1-1', kind: 'mc', lesson: 0, prompt: 'What does Hurley mean by "layering actions"?', options: ['Running many follow-up actions from one shell, so the first action sets up the next', 'Running more isolation', 'Pressing full court'], answer: 0, explain: 'One shell, many outcomes.' },
      ],
    },
    {
      title: 'Chin and its family',
      objective: 'Run UConn\'s Chin action and its Chin Option follow-up on The Floor.',
      read: [{ source: 'pyper-uconn', note: 'the Chin, Strong and Flare families' }],
      ideas: [
        { text: 'Chin: a big at the elbow back-screens with four guards on the perimeter. Chin Option: the cutter then comes off a wide pin down from 5 for a wing shot. Chin Option Rip: a quick back screen replaces the pin down for a layup. Chin Strong: the cutter stays on the same side and comes off a stagger.', label: 'convention', sources: ['pyper-uconn'] },
        { text: 'Hoop Vision found UConn scored directly off the Chin screen only once all season; its real job was to set up what came next (Zoom, ball screens, staggers, Spain).', label: 'research', sources: ['hv-chin'] },
        { text: '"Strong" (stagger screens) is a base of the offence, with about a dozen counters in "2 Chase": a guard screens first, then the big. Other families: Flare (flare slip, quick flare), Chicago (pin down into handoff), Delay (big in the middle, five out).', label: 'convention', sources: ['pyper-uconn'] },
        { text: 'The diagram on The Floor is our simplified drawing from the written description, not a copy of UConn\'s playbook.', label: 'contested', sources: ['pyper-uconn'] },
      ],
      scenes: [{ title: 'Chin into Chin Option', caption: 'Step through: entry, back screen at the elbow, the cutter loops out off a wide pin down. Watch which defender has to fight through two screens.', floor: { set: 'chin', scheme: 'man', sets: [CHIN] } }],
      check: [
        { id: 'c17.2-1', kind: 'mc', lesson: 1, prompt: 'In Chin, who sets the first screen?', options: ['The big at the elbow, a back screen', 'The point guard, a ball screen', 'The corner, a flare'], answer: 0, explain: 'Then the follow-ups layer on.' },
      ],
    },
    {
      title: 'Virginia\'s blocker-mover',
      objective: 'Explain blocker-mover roles and run the Wheel action.',
      read: [{ source: 'lothrop21' }],
      ideas: [
        { text: 'Dick Bennett developed the blocker-mover in Wisconsin; Tony Bennett ran it at Virginia. Movers (usually guards) take screens and look to score or create. Blockers (usually bigger players) set screens to free the movers.', label: 'convention', sources: ['lothrop21'] },
        { text: 'Wheel: two blockers set a flare screen at the top and a pin down on the block; one mover cuts off the flare, the other moves along the baseline. If no one is open, "the blockers recycle their screens and the movers continue in a circle."', label: 'convention', sources: ['lothrop21'] },
        { text: 'A blocker left open crashes the boards; a small defender switched onto a blocker means a post-up.', label: 'convention', sources: ['lothrop21'] },
        { text: 'It uses most of the shot clock: Virginia often won with fewer than 70 points but rated top-50 in KenPom efficiency (11th in 2020-21). Slow pace protects leads and makes comebacks hard.', label: 'research', sources: ['lothrop21'] },
      ],
      scenes: [{ title: 'Wheel', caption: 'Step through: flare up top, pin down low, then the recycle. Our simplified drawing.', floor: { set: 'wheel', scheme: 'man', sets: [WHEEL] } }],
      check: [
        { id: 'c17.3-1', kind: 'mc', lesson: 2, prompt: 'In blocker-mover, what does a blocker do when his defender helps off him?', options: ['Crash the glass or post up a smaller switch', 'Run to half court', 'Become a mover'], answer: 0, explain: 'Blockers punish help and switches.' },
      ],
    },
    {
      title: 'Kansas: the point-five rule',
      objective: 'Apply the point-five decision rule and connect it to play-type data.',
      read: [{ source: 'tait21' }],
      ideas: [
        { text: 'Bill Self borrowed it from Gregg Popovich: "If you catch it, within .5 seconds you have to shoot it, drive it or pass it." It targets players who hold the ball on the wing or dribble above the arc.', label: 'convention', sources: ['tait21'] },
        { text: 'Self: "You want to get as many easy baskets as you can and you don\'t want to give up many." He expects it to be second nature only by mid-season.', label: 'convention', sources: ['tait21'] },
        { text: 'Why it pays: holding the ball lets the defence recover and turns a possession into an isolation, one of the least efficient play types (about 0.79 points per possession in college, against 0.94 for spot-ups and 1.12 for cuts). That link is our inference from the Synergy averages.', label: 'research', sources: ['synergy17b'] },
      ],
      data: [{
        title: 'What holding the ball turns into', kind: 'measured', sample: 'Synergy NCAA league averages as published in 2017 (season not named).',
        columns: ['Play type', 'NCAA points per possession'], rows: [['Cuts', 1.121], ['Spot-up', 0.941], ['Isolation', 0.787], ['P&R ball handler', 0.768]],
        takeaways: ['The point-five rule pushes possessions up this table: quick catches become spot-ups and cuts, not isolations.'],
        caveat: 'Play types record how a possession ended, not how long the ball was held.',
        sources: ['synergy17b'],
      }],
      check: [
        { id: 'c17.4-1', kind: 'mc', lesson: 3, prompt: 'Under the point-five rule, what must a player do within half a second of catching?', options: ['Shoot, drive or pass', 'Jab step', 'Call a play'], answer: 0, explain: 'Self, borrowing from Popovich.' },
      ],
      coachIt: 'Run 4v4 with a point-five rule: holding the ball past a one-count is a turnover. Track points per possession for 10 minutes with and without the rule.',
    },
  ],
  test: [
    { id: 't17-1', kind: 'mc', lesson: 0, prompt: 'Roughly what share of UConn\'s 2023-24 regular-season shots came from three or the restricted area?', options: ['Over 76%', 'About 40%', 'About 95%'], answer: 0, explain: 'Cohen (2024).', sources: ['cohen24'] },
    { id: 't17-2', kind: 'mc', lesson: 0, prompt: 'UConn\'s adjusted offensive efficiency rank went from 85th (2018-19) to what entering the 2024 tournament?', options: ['1st', '22nd', '50th'], answer: 0, explain: 'Cohen (2024).', sources: ['cohen24'] },
    { id: 't17-3', kind: 'mc', lesson: 0, prompt: 'Which shots did UConn\'s staff de-emphasise after studying European teams?', options: ['Mid-range jumpers', 'Threes', 'Free throws'], answer: 0, explain: 'They prized threes, rim shots, free throws and transition.', sources: ['cohen24'] },
    { id: 't17-4', kind: 'mc', lesson: 1, prompt: 'What is "Chin Option"?', options: ['After the back screen, the cutter comes off a wide pin down for a wing shot', 'A post-up for the 5', 'A full-court press break'], answer: 0, explain: 'Half Court Hoops playbook notes.', sources: ['pyper-uconn'] },
    { id: 't17-5', kind: 'mc', lesson: 1, prompt: 'How often did Hoop Vision see UConn score directly off the Chin screen?', options: ['Once all season: its job was to set up the next action', 'On most possessions', 'Never ran it'], answer: 0, explain: 'The follow-up is the point.', sources: ['hv-chin'] },
    { id: 't17-6', kind: 'mc', lesson: 1, prompt: 'In UConn\'s "2 Chase", who screens first?', options: ['A guard, then the big', 'The big, then a guard', 'Nobody, it is a cut'], answer: 0, explain: 'Built on Strong (staggers).', sources: ['pyper-uconn'] },
    { id: 't17-7', kind: 'mc', lesson: 2, prompt: 'Who developed the blocker-mover offence?', options: ['Dick Bennett', 'Bill Self', 'Dan Hurley'], answer: 0, explain: 'In Wisconsin; Tony Bennett ran it at Virginia.', sources: ['lothrop21'] },
    { id: 't17-8', kind: 'mc', lesson: 2, prompt: 'In Wheel, the two blockers set...', options: ['A flare screen up top and a pin down on the block', 'Two ball screens', 'A double screen in the corner'], answer: 0, explain: 'Lothrop (2021).', sources: ['lothrop21'] },
    { id: 't17-9', kind: 'short', lesson: 2, prompt: 'Give one strength and one cost of Virginia\'s slow, blocker-mover style.', answer: 'Strength: efficient, patient possessions (top-50 KenPom efficiency) that protect leads. Cost: few possessions and low scores, so comebacks are hard.', explain: 'Lothrop (2021).', sources: ['lothrop21'] },
    { id: 't17-10', kind: 'mc', lesson: 3, prompt: 'Where did Bill Self get the point-five rule?', options: ['Gregg Popovich', 'John Wooden', 'Dean Smith'], answer: 0, explain: 'Tait (2021).', sources: ['tait21'] },
    { id: 't17-11', kind: 'mc', lesson: 3, prompt: 'Which college play type scores least in the table?', options: ['P&R ball handler (0.77)', 'Cuts (1.12)', 'Spot-up (0.94)'], answer: 0, explain: 'Synergy NCAA averages.', sources: ['synergy17b'] },
    { id: 't17-12', kind: 'short', lesson: 3, prompt: 'Explain the point-five rule to a player who holds the ball, using one number.', answer: 'Catch and within half a second shoot, drive or pass. Holding lets the defence recover and turns the play into an isolation, about 0.79 points per possession in college, against 1.12 for a cut.', explain: 'Self via Tait (2021); Synergy averages; the link is our inference.', sources: ['tait21', 'synergy17b'] },
  ],
  practice: [
    { id: 'p17-1', kind: 'mc', lesson: 1, prompt: 'Step through Chin. At beat 3, which defender is in the most trouble?', options: ['1\'s defender: through a back screen, then a wide pin down', '4\'s defender', 'The corner defender'], answer: 0, explain: 'Layering: the second screen hits a defender already trailing.', floor: { set: 'chin', scheme: 'man', sets: [CHIN] }, sources: ['pyper-uconn'] },
    { id: 'p17-2', kind: 'mc', lesson: 1, prompt: 'The defence switches the Chin back screen every time. Using Hurley\'s if-then reads, what does the screener do?', options: ['Slip to the rim', 'Hold the screen longer', 'Pop to the corner'], answer: 0, explain: 'Slip against switches, pop when they go under.', sources: ['cohen24'] },
    { id: 'p17-3', kind: 'mc', lesson: 2, prompt: 'Step through Wheel. The flare is covered and the pin down is covered. What now?', options: ['Recycle: blockers reset, movers keep circling', 'Force a shot', 'Call timeout'], answer: 0, explain: '"The movers continue in a circle until someone finds an open shot."', floor: { set: 'wheel', scheme: 'man', sets: [WHEEL] }, sources: ['lothrop21'] },
    { id: 'p17-4', kind: 'short', lesson: 2, prompt: 'Which two of your players would you make blockers, and why?', answer: 'Two bigger, physical players who screen well and can finish inside or rebound, so the movers (your best shooters and handlers) get free.', explain: 'Roles from Lothrop (2021).', sources: ['lothrop21'] },
    { id: 'p17-5', kind: 'short', lesson: 0, prompt: 'Adapt UConn\'s idea for your high school team in three sentences.', answer: 'For example: pick one shell (four out, big at the elbow) and three families (Chin, Chicago, Flare). Teach the if-then reads (slip vs switch, pop vs under) and add one layer a week. Chart the share of shots from three and at the rim.', explain: 'Our application of Cohen (2024) and the playbook notes.', sources: ['cohen24', 'pyper-uconn'] },
    { id: 'p17-6', kind: 'mc', lesson: 3, prompt: 'Your wing catches, jab-steps twice and looks at the bench. What does the point-five rule say?', options: ['Too slow: shoot, drive or pass within half a second', 'Good patience', 'Call for a ball screen'], answer: 0, explain: 'Self\'s rule.', sources: ['tait21'] },
  ],
}
