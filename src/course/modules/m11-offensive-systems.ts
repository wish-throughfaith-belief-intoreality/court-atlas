import type { Module } from '../types'

const OPENED = '2026-12-14'

export const m11: Module = {
  id: 'systems-offense',
  number: 11,
  title: 'Offensive systems: motion, Princeton, flex, triangle',
  region: 'offense',
  tier: 'building',
  minutes: 80,
  prereqs: ['spacing', 'pnr'],
  passMark: 0.8,
  goal: 'Know what each major offensive system is built from, what kind of roster it suits, and why federation coaching material says to treat any system as a framework for skills and reads, not a pattern to memorise.',
  sources: [
    { id: 'wabc3', author: 'World Association of Basketball Coaches', year: 'n.d.', title: 'Coaching manual, Level 3', publisher: 'FIBA', url: 'https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-3-eng.pdf', opened: OPENED, kind: 'federation' },
    { id: 'wabc-flex', author: 'World Association of Basketball Coaches', year: 'n.d.', title: 'Motion offence and flex (coaching manual online section)', publisher: 'FIBA', url: 'https://wabc-chn.fiba.com/?p=1314', opened: OPENED, kind: 'federation' },
    { id: 'fiba-term', author: 'FIBA Europe Coaching Department', year: '2022', title: 'FIBA Europe basketball terminology', url: 'https://www.basket.no/contentassets/d5ab4e7dffaa4a1aa20cfc6fe84659c0/fiba-europe-basketball-terminology_2022.pdf', opened: OPENED, kind: 'federation' },
    { id: 'musselman08', author: 'Musselman, E.', year: '2008', title: 'Tex Winter\'s seven principles of sound offense (quoting P. Jackson, Sacred Hoops, 1995)', url: 'https://emuss.blogspot.com/2008/12/tex-winters-seven-princicples-of-sound.html', opened: OPENED, kind: 'book' },
    { id: 'noden', author: 'Noden, M.', year: '2012', title: 'Extra point: Revving up a revolutionary system in basketball', publisher: 'Princeton Alumni Weekly', url: 'https://paw.princeton.edu/article/extra-point-revving-revolutionary-system-basketball', opened: OPENED, kind: 'article' },
    { id: 'sperber21', author: 'Sperber, J.', year: '2021', title: 'The rise and fall of the flex offense', publisher: 'Hoop Vision', url: 'https://hoopvision.substack.com/p/the-rise-and-fall-of-the-flex-offense', opened: OPENED, kind: 'film' },
    { id: 'jwright12', author: 'Wright, C.', year: '2012', title: 'NABC clinic notes part IV: Jay Wright', url: 'https://cwfromthesidelines.blogspot.com/2012/04/nabc-clinic-notes-part-iv-jay-wright.html', opened: OPENED, kind: 'clinic' },
    { id: 'nbc-nova', author: 'NBC Sports', year: '2018', title: 'Changing the game: Inside Villanova\'s transition to small-ball, positionless basketball', url: 'https://www.nbcsports.com/college-basketball/news/changing-the-game-inside-villanovas-transition-to-small-ball-positionless-basketball', opened: OPENED, kind: 'article' },
    { id: 'bad-chicago', author: 'The Basketball Action Dictionary', year: 'n.d.', title: 'Chicago', url: 'https://medium.com/thebasketballactiondictionary/chicago-72a00bdf2338', opened: OPENED, kind: 'article' },
  ],
  lessons: [
    {
      title: 'Principles before patterns',
      objective: 'Judge any offensive system by the principles it serves and the players you have.',
      read: [{ source: 'wabc3', note: 'designing schemes, and the development chapter (pp. 41–47)' }, { source: 'musselman08' }],
      ideas: [
        { text: 'FIBA\'s coaching manual warns against teams running patterns without building decisions and skills: "use a pattern of play as a framework."', label: 'convention', sources: ['wabc3'] },
        { text: 'Fit the system to the players. A ball-screen offence needs players who can make a penetrating dribble.', label: 'convention', sources: ['wabc3'] },
        { text: 'Tex Winter\'s seven principles (via Phil Jackson): penetrate the defence, play the full court, space 15–18 feet apart, move with purpose (players spend about 80% of the time without the ball), keep rebounding and defensive balance, create passing options, and use each player\'s individual skills.', label: 'convention', sources: ['musselman08'] },
        { text: 'Measure a scheme by more than makes and misses. FIBA\'s example: a planned shot can be the right shot and still miss, "the operation was successful, but the patient died."', label: 'convention', sources: ['wabc3'] },
      ],
      check: [
        { id: 'c11.1-1', kind: 'mc', lesson: 0, prompt: 'Your team has no guard who can beat a defender off the dribble. Which system does FIBA\'s manual suggest is a poor fit?', options: ['A ball-screen-heavy offence', 'A passing and cutting offence', 'Any zone offence'], answer: 0, explain: 'Ball-screen offences need players with a penetrating dribble.' },
      ],
    },
    {
      title: 'Motion and 5-out: concepts, not plays',
      objective: 'Describe a modern motion offence and why programmes like Villanova teach concepts instead of a playbook.',
      read: [{ source: 'jwright12' }, { source: 'nbc-nova' }, { source: 'fiba-term', note: '"Pistol" and "Zipper" entries' }],
      ideas: [
        { text: 'Jay Wright (NABC clinic, 2012): keep the base offence "malleable", fit it to this year\'s players, and keep four components the same everywhere: drive and space, post and rip, ball screen, and screener/cutter.', label: 'convention', sources: ['jwright12'] },
        { text: 'Villanova moved to four and five shooters by accident, after an injury in the NCAA tournament, then recruited for it: "Versatility now is what we look for." Staff joked they "have like five plays."', label: 'convention', sources: ['nbc-nova'] },
        { text: 'Positionless rule of thumb from Wright: "We say he\'s a guard if he can run pick-and-roll."', label: 'convention', sources: ['nbc-nova'] },
        { text: 'Motion offences are built from small actions with names: pin downs, flares, zippers, handoffs, ball screens. Learning the vocabulary (FIBA Europe\'s glossary is a good reference) lets you read any system.', label: 'convention', sources: ['fiba-term'] },
      ],
      scenes: [
        { title: 'Five out, drive and kick', caption: 'Five spaced players, no post. Run it: the drive pulls two defenders, and the kick out finds the open shooter.', floor: { set: 'spread', scheme: 'man' } },
      ],
      check: [
        { id: 'c11.2-1', kind: 'mc', lesson: 1, prompt: 'Which is one of Jay Wright\'s four constant components?', options: ['Drive and space', 'Full-court press', 'Box-and-one'], answer: 0, explain: 'Drive and space, post and rip, ball screen, screener/cutter.' },
      ],
      coachIt: 'Write down the four or five actions your offence actually uses. If you cannot name them, your players cannot either.',
    },
    {
      title: 'The Princeton offence',
      objective: 'Explain the Princeton offence\'s building blocks and what it asks of players.',
      read: [{ source: 'noden' }, { source: 'bad-chicago', note: 'the note on Princeton' }],
      ideas: [
        { text: 'Pete Carril built it from old pieces: the weave, the dribble handoff and a pivot play. The centre plays beyond the free-throw line as a "point centre", not under the basket.', label: 'convention', sources: ['noden'] },
        { text: 'Four players move and pass around the perimeter, waiting for the defence to make a mistake. The signature punishment is the backdoor cut against an overplaying defender.', label: 'convention', sources: ['noden'] },
        { text: 'The down screen into a dribble handoff (what NBA coaches now call "Chicago") is a natural read in Princeton offences.', label: 'convention', sources: ['bad-chicago'] },
        { text: 'It slows the game. At Princeton, "the scores of both teams dropped". That is a choice about pace and variance, often made by teams that are less athletic than their opponents (an inference, not a claim from the article).', label: 'contested', sources: ['noden'] },
      ],
      check: [
        { id: 'c11.3-1', kind: 'mc', lesson: 2, prompt: 'Where does the centre usually play in the Princeton offence?', options: ['On the low block', 'Above the free-throw line, as a passer', 'In the corner'], answer: 1, explain: 'A "point centre" beyond the free-throw line.' },
      ],
    },
    {
      title: 'The flex: a continuity offence',
      objective: 'Describe the flex action and why many teams now use it as one action rather than a whole offence.',
      read: [{ source: 'wabc-flex' }, { source: 'fiba-term', note: '"Flex cut"' }, { source: 'sperber21' }],
      ideas: [
        { text: 'Flex cut: a cut from the weak-side corner to the ball-side low post, off a screen at the weak-side low post. It is followed by screen-the-screener (a down screen for the player who set the flex screen).', label: 'convention', sources: ['fiba-term', 'wabc-flex'] },
        { text: 'A continuity offence repeats the same pattern on each side. FIBA\'s material says coaches should still let young players make reads, not just run the pattern.', label: 'convention', sources: ['wabc-flex'] },
        { text: 'Hoop Vision\'s film study shows college teams adding counters to the flex: big pops for three after the flex screen, flex into a flare, flex into a ball screen, and a "sneak" behind the ball. Maryland won the 2002 title running a flex-based offence.', label: 'convention', sources: ['sperber21'] },
      ],
      check: [
        { id: 'c11.4-1', kind: 'mc', lesson: 3, prompt: 'What usually follows the flex cut?', options: ['Screen the screener', 'A full-court press', 'A post double'], answer: 0, explain: 'The flex screener receives a down screen.' },
      ],
    },
    {
      title: 'The triangle',
      objective: 'Explain what the triangle teaches even if you never run it.',
      read: [{ source: 'musselman08' }],
      ideas: [
        { text: 'Tex Winter\'s triple-post (triangle) offence, run by Phil Jackson\'s Bulls and Lakers, forms a sideline triangle and reads the defence from there.', label: 'convention', sources: ['musselman08'] },
        { text: 'Its first option is a post entry for a three-point play; it treats spacing at 15–18 feet as critical.', label: 'convention', sources: ['musselman08'] },
        { text: 'Most of its value for a high school coach is the principles list, not the full system, which takes years to install. That judgement is ours.', label: 'contested', sources: ['musselman08'] },
      ],
      check: [
        { id: 'c11.5-1', kind: 'mc', lesson: 4, prompt: 'What spacing did Tex Winter call critical?', options: ['8–10 feet', '15–18 feet', '25–30 feet'], answer: 1, explain: '15–18 feet apart.' },
      ],
    },
  ],
  test: [
    { id: 't11-1', kind: 'mc', lesson: 0, prompt: 'FIBA\'s manual says a pattern of play should be...', options: ['Memorised exactly', 'A framework for skills and decisions', 'Changed every game'], answer: 1, explain: '"Use a pattern of play as a framework."', sources: ['wabc3'] },
    { id: 't11-2', kind: 'mc', lesson: 0, prompt: 'Which is NOT one of Tex Winter\'s seven principles?', options: ['Penetrate the defence', 'Rebounding and defensive balance', 'Always shoot within 10 seconds'], answer: 2, explain: 'The seven are penetration, full court, spacing, purposeful movement, rebounding/balance, passing options, individual skills.', sources: ['musselman08'] },
    { id: 't11-3', kind: 'short', lesson: 0, prompt: 'Your planned corner three is open and missed. How should you judge the play?', answer: 'By the quality of the shot it created, not the result; track metrics like shot location and how often the action gets the intended shot.', explain: 'FIBA: "the operation was successful, but the patient died".', sources: ['wabc3'] },
    { id: 't11-4', kind: 'mc', lesson: 1, prompt: 'Jay Wright\'s offence is "malleable" because...', options: ['It fits each year\'s personnel', 'It never changes', 'It has 100 plays'], answer: 0, explain: '"Everything we do should fit OUR personnel, for THIS team."', sources: ['jwright12'] },
    { id: 't11-5', kind: 'mc', lesson: 1, prompt: 'How did Villanova come to play four guards?', options: ['A planned analytics project', 'An injury forced it, and it worked', 'A rule change'], answer: 1, explain: '"We actually fell into it."', sources: ['nbc-nova'] },
    { id: 't11-6', kind: 'mc', lesson: 1, prompt: 'By Wright\'s rule, who is a "guard"?', options: ['Anyone under 6 feet', 'Anyone who can run pick-and-roll', 'The point guard only'], answer: 1, explain: '"We say he\'s a guard if he can run pick-and-roll."', sources: ['nbc-nova'] },
    { id: 't11-7', kind: 'mc', lesson: 2, prompt: 'Which pieces did Carril build the Princeton offence from?', options: ['Weave, dribble handoff, pivot play', 'Pick-and-roll and isolation', 'Zone and press'], answer: 0, explain: 'Per Princeton Alumni Weekly.', sources: ['noden'] },
    { id: 't11-8', kind: 'mc', lesson: 2, prompt: 'A defender keeps denying the wing in your Princeton set. The classic answer?', options: ['Backdoor cut', 'Post-up', 'Hold for the last shot'], answer: 0, explain: 'Backdoor cuts punish overplay.', sources: ['noden'] },
    { id: 't11-9', kind: 'mc', lesson: 3, prompt: 'The flex cut goes from...', options: ['Weak-side corner to ball-side low post', 'Top of the key to the corner', 'Ball-side wing to half court'], answer: 0, explain: 'FIBA Europe glossary definition.', sources: ['fiba-term'] },
    { id: 't11-10', kind: 'short', lesson: 3, prompt: 'Name two counters teams add to the flex.', answer: 'Any two: big pops for three, flex into flare, flex into a ball screen, sneak behind the ball, duck-in post touch.', explain: 'From Hoop Vision\'s film study.', sources: ['sperber21'] },
    { id: 't11-11', kind: 'mc', lesson: 4, prompt: 'The triangle\'s preferred first option?', options: ['A post entry', 'A deep three', 'A ball screen'], answer: 0, explain: 'Pass into the post for a three-point power play.', sources: ['musselman08'] },
    { id: 't11-12', kind: 'short', lesson: 0, prompt: 'Your best players are a strong post and two cutters, with weak shooters. Which system would you lean toward, and why?', answer: 'Something passing and cutting based, such as Princeton or flex with a post entry, rather than 5-out spacing or ball-screen offence; it fits the players (any reasoned answer that matches system to roster).', explain: 'Fit the system to the players.', sources: ['wabc3'] },
  ],
}
