import type { DataBlock, Source } from '../types'

/**
 * "By the numbers" tables for each module: the sources they need and the lesson each table sits in.
 * Every figure was read on the source page on the opened date. Derived rows are our arithmetic and say so.
 */
const OPENED = '2026-12-14'

export const S = {
  ctg: { id: 'ctg-shots', author: 'Cleaning the Glass', year: 'n.d.', title: 'League shooting stats (free summary: frequency and accuracy by location)', url: 'https://cleaningtheglass.com/stats/league/shots', opened: OPENED, kind: 'data' },
  synergy: { id: 'synergy17', author: 'McBasketball, C.', year: '2017', title: 'Nylon Calculus: How to understand Synergy play type categories', publisher: 'FanSided', url: 'https://fansided.com/2017/09/08/nylon-calculus-understanding-synergy-play-type-data/', opened: OPENED, kind: 'data' },
  schuhmann: { id: 'schuhmann25', author: 'Schuhmann, J.', year: '2025', title: 'Best shooters of the 2024-25 season', publisher: 'NBA.com', url: 'https://www.nba.com/news/best-shooters-of-the-2024-25-season', opened: OPENED, kind: 'data' },
  shottracker: { id: 'shottracker26', author: 'ShotTracker', year: '2026', title: 'Off the dribble vs. catch-and-shoot: How shot creation differs by position in Division I basketball', url: 'https://shottracker.com/?p=2481', opened: OPENED, kind: 'data' },
  wooden: { id: 'wooden-gt', author: 'Gallimore, R., & Tharp, R. (2004), as reproduced by The Art of Coaching Volleyball', year: 'n.d.', title: 'What a coach can teach a teacher: Reflections and reanalysis of John Wooden\'s teaching practices', url: 'https://www.theartofcoachingvolleyball.com/what-a-coach-can-teach-a-teacher/', opened: OPENED, kind: 'research' },
  sperberIso: { id: 'sperber19d', author: 'Sperber, J.', year: '2019', title: 'Hoop Vision Weekly: Quantifying defensive scheme', publisher: 'Hoop Vision', url: 'https://hoopvision.substack.com/p/hoop-vision-weekly-quantifying-defensive', opened: OPENED, kind: 'data' },
  mortenson: { id: 'mortenson21', author: 'Mortenson, M.', year: '2021', title: 'Nylon Calculus: The impact of passing on offense and winning', publisher: 'FanSided', url: 'https://fansided.com/2021/02/26/nylon-calculus-passing-offense-winning', opened: OPENED, kind: 'data' },
} satisfies Record<string, Source>

type Add = { module: string; sources: Source[]; blocks: { lesson: number; block: DataBlock }[] }

const synergyRows: (string | number)[][] = [
  ['Cuts', 1.246, 1.121],
  ['Transition', 1.103, 1.04],
  ['Putbacks', 1.084, 1.084],
  ['P&R roll man', 1.037, 0.987],
  ['Spot-up', 0.999, 0.941],
  ['Off-screen', 0.943, 0.883],
  ['Hand-offs', 0.916, 0.843],
  ['Post-up', 0.885, 0.814],
  ['Isolation', 0.875, 0.787],
  ['P&R ball handler', 0.85, 0.768],
]
const synergySample = 'Synergy Sports league averages for NBA and NCAA Division I, as published in 2017 (the article does not name the season; likely 2016-17). Points per possession (PPP) when a possession ends with that play type.'
const synergyCaveat = 'A play type is credited only to the action that ends the possession, so a pick-and-roll that leads to a kick-out three counts as spot-up. Cuts and putbacks look great partly because they happen after the defence has already broken. Pro and college, not high school.'

export const DATA: Add[] = [
  {
    module: 'footwork', sources: [],
    blocks: [{ lesson: 2, block: {
      title: 'Which foot is the pivot?', kind: 'rule', sample: 'Rule interpretation as explained to officials (Referee magazine, 2026). Check your league\'s rule book for small differences.',
      columns: ['How the player gains control', 'Pivot foot', 'Can they pivot?'],
      rows: [
        ['Catch while standing still', 'Either foot', 'Yes'],
        ['Catch while moving, one foot lands first', 'The first foot down', 'Yes, on that foot only'],
        ['Catch while moving, both feet land together', 'Either foot', 'Yes'],
        ['Jump stop from one foot to two', 'Neither', 'No: pass or shoot only'],
      ],
      takeaways: ['Teach the stop and the pivot together: the stop decides the pivot.', 'A one-to-two jump stop gives up the pivot. Fine for a shot; a trap if the pass is not there.'],
      sources: ['sloan'],
    } }],
  },
  {
    module: 'learning', sources: [],
    blocks: [
      { lesson: 1, block: {
        title: 'Testing beats re-studying, but only later', kind: 'study', sample: 'Roediger and Karpicke (2006), Experiment 1: university students, prose passages, re-study vs a recall test.',
        columns: ['Retention test after', 'Re-study group', 'Test group', 'Who wins'],
        rows: [['5 minutes', '81%', '75%', 'Re-study'], ['2 days', '54%', '68%', 'Test'], ['1 week', '42%', '56%', 'Test']],
        takeaways: ['What looks best at the end of practice (re-study) is not what lasts (testing).', 'Coaching reading (our inference): quiz players on calls and reads at the start of the next practice, rather than re-explaining.'],
        caveat: 'Verbal memory in students, not motor skills in athletes. The coaching use is an inference.',
        sources: ['rk06'],
      } },
      { lesson: 2, block: {
        title: 'Random practice: big in the lab, small in the gym', kind: 'study', sample: 'Czyż et al. (2024) meta-analysis of contextual interference (random vs blocked practice) on retention.',
        columns: ['Setting', 'Effect on retention (SMD)', 'Reading'],
        rows: [['Laboratory tasks', 'about 0.9', 'Large, clear benefit'], ['Applied settings (real sport practice)', 'about 0.2, not significant', '"Almost negligible"']],
        takeaways: ['Mixing drills is a sensible default, not a proven win on the court.', 'Use the lab result to explain why blocked reps can feel better than they are, not to promise big gains.'],
        caveat: 'SMD = standardised mean difference: 0.2 is small, 0.8 and up is large.',
        sources: ['czyz24'],
      } },
    ],
  },
  {
    module: 'defense-basics', sources: [S.synergy, S.sperberIso],
    blocks: [{ lesson: 3, block: {
      title: 'What a defence wants the offence to end in', kind: 'measured', sample: synergySample,
      columns: ['Play type', 'NBA PPP', 'NCAA PPP'], rows: synergyRows,
      takeaways: [
        'The cheapest possessions for a defence are isolations, post-ups and ball-handler shots. The most expensive are cuts, transition and putbacks.',
        'So the job of help and rotation is to turn cuts and layups into contested one-on-one shots, then finish with the rebound.',
        'Hoop Vision (2019) found eight college defences forced isolations on at least 9% of plays; Virginia\'s pack line ranked 8th. Forcing isolations is a measurable goal.',
      ],
      caveat: synergyCaveat,
      sources: ['synergy17', 'sperber19d'],
    } }],
  },
  {
    module: 'shooting', sources: [],
    blocks: [
      { lesson: 2, block: {
        title: 'What separates makes from misses', kind: 'study', sample: 'Slegers et al. (2021): release-speed and release-angle variability vs accuracy. Cabarkapa et al. (2023): 34 men, 10 free throws each, 70%+ shooters vs the rest.',
        columns: ['Finding', 'Number', 'Study'],
        rows: [
          ['Release-speed consistency vs three-point accuracy', 'r = −0.96', 'Slegers et al. (2021)'],
          ['Release-speed consistency vs free-throw accuracy', 'r = −0.88', 'Slegers et al. (2021)'],
          ['Release-angle variability vs three-point accuracy', 'Not clearly related', 'Slegers et al. (2021)'],
          ['Better free-throw shooters\' knee and centre-of-mass speed', 'Slower ("more controlled")', 'Cabarkapa et al. (2023)'],
        ],
        takeaways: ['Coach repeatable force (the same "push" every time) before chasing an identical-looking form.', 'r = −0.96 means: the more a player\'s release speed varies, the worse they shoot. It is a correlation in a small sample, not proof of cause.'],
        caveat: 'Small samples, mostly adult shooters in a lab.',
        sources: ['slegers21', 'cabarkapa23'],
      } },
      { lesson: 3, block: {
        title: 'Arc and depth targets', kind: 'measured', sample: 'Noah Basketball company guidance from its shot-tracking system (millions of tracked shots). Not peer reviewed.',
        columns: ['Measure', 'Target or figure'],
        rows: [['Entry angle', 'about 45°'], ['Depth past the front of the rim', 'about 11 inches ("45/11")'], ['Where depth control drops', 'above about 47–48°'], ['Effect of 1° of arc on a miss', 'up to about 2 inches']],
        takeaways: ['You cannot see 45° by eye. Count misses instead: short misses suggest too little depth; aim to miss long.', 'Treat these as a company\'s targets, not research findings.'],
        caveat: 'Company figures, not peer reviewed; the tracking data is not public.',
        sources: ['noah45', 'noah-arc'],
      } },
    ],
  },
  {
    module: 'handling', sources: [S.schuhmann, S.shottracker],
    blocks: [{ lesson: 2, block: {
      title: 'What the dribble costs a shot', kind: 'measured', sample: 'NBA league averages, 2024-25 season through April 1, 2025 (NBA.com tracking). Points per shot is our arithmetic.',
      columns: ['Shot', 'NBA FG%', 'Points per shot (our arithmetic)'],
      rows: [['Catch-and-shoot three', '37.4%', '1.12'], ['Pull-up three', '32.9%', '0.99'], ['Paint shot', '57.1%', '1.14'], ['Pull-up two', '42.5%', '0.85']],
      takeaways: [
        'A pull-up three is worth about 0.13 points less per shot than a catch-and-shoot three, and a pull-up two is the worst of the four.',
        'In Division I (ShotTracker), catch-and-shoot beat off-the-dribble in every group and zone; men\'s off-the-dribble threes went in 31.2%, women\'s 27.1%.',
        'Coaching reading (our inference): the goal of handling is to get to the paint or create a catch for someone else, not to create your own pull-up.',
      ],
      caveat: 'Shooters who take pull-ups are often the best shooters, so the gap understates how hard the shot is for an average player. High school numbers will be lower across the board.',
      sources: ['schuhmann25', 'shottracker26'],
    } }],
  },
  {
    module: 'passing', sources: [S.synergy, S.mortenson],
    blocks: [
      { lesson: 3, block: {
        title: 'Touches per player by game format', kind: 'study', sample: 'Klusemann et al. (2012): elite junior players, small-sided games.',
        columns: ['Format', 'Passes per player per game'], rows: [['4v4', 'about 15'], ['2v2', 'about 19'], ['Full court', 'about 14'], ['Half court', 'about 18']],
        takeaways: ['Halve the players or halve the court and each player passes about a quarter more.', 'More passes is not the same as better passing decisions; 2v2 has no help defence to read.'],
        sources: ['klus12'],
      } },
      { lesson: 1, block: {
        title: 'The pass worth the most: to a cutter', kind: 'measured', sample: synergySample,
        columns: ['Play type', 'NBA PPP', 'NCAA PPP'], rows: synergyRows.slice(0, 5),
        takeaways: ['Cuts are the most efficient play type at both levels, and every cut needs a passer who delivers on time and on target.', 'Mortenson (2021) found more total passes was not better: across 210 NBA team-seasons, extra passes were linked to slightly worse efficiency and more turnovers. The pass that matters is the one that beats the defence, not the count.'],
        caveat: synergyCaveat + ' Mortenson calls his own passing result "nebulous at best".',
        sources: ['synergy17', 'mortenson21'],
      } },
    ],
  },
  {
    module: 'spacing', sources: [S.ctg],
    blocks: [
      { lesson: 2, block: {
        title: 'Shot value by location', kind: 'measured', sample: 'Cleaning the Glass free league summary (NBA, garbage time and end-of-quarter heaves removed). The page did not label the season when opened. Points per shot is our arithmetic.',
        columns: ['Location', 'Share of shots', 'Accuracy', 'Points per shot (our arithmetic)'],
        rows: [['At the rim', '31.2%', '66.3%', '1.33'], ['Corner three', '10.2%', '38.9%', '1.17'], ['Non-corner three', '28.6%', '35.6%', '1.07'], ['Short mid-range', '22.5%', '44.2%', '0.88'], ['Long mid-range', '7.5%', '41.7%', '0.83']],
        takeaways: ['The rim and the corner three are the two best shots; long twos are the worst. Spacing exists to create the first two.', 'The corner is also the shortest three (6.6 m vs 6.75 m on a FIBA court), which fits the higher accuracy.', 'High school percentages are lower, but the order of the zones is the useful part (our inference).'],
        caveat: 'Accuracy column may be FG% rather than eFG%; we treated it as FG% for the arithmetic. NBA data.',
        sources: ['ctg-shots', 'fiba26'],
      } },
      { lesson: 2, block: {
        title: 'Court geometry', kind: 'derived', sample: 'FIBA Official Basketball Rules 2026 dimensions; the corner distance is our arithmetic.',
        columns: ['Measure', 'Metres'], rows: [['Court', '28 × 15'], ['Three-point arc radius', '6.75'], ['Straight line from sideline', '0.90'], ['Corner three distance (7.5 − 0.9)', '6.60']],
        takeaways: ['A corner shooter is 15 cm closer than an arc shooter and also stretches the help defender furthest from the ball.'],
        sources: ['fiba26'],
      } },
    ],
  },
  {
    module: 'pnr', sources: [S.synergy],
    blocks: [
      { lesson: 1, block: {
        title: 'Who should finish the pick-and-roll?', kind: 'measured', sample: synergySample,
        columns: ['Play type', 'NBA PPP', 'NCAA PPP'], rows: [['P&R roll man', 1.037, 0.987], ['Spot-up (often the kick-out)', 0.999, 0.941], ['P&R ball handler', 0.85, 0.768]],
        takeaways: ['When the handler finishes, the pick-and-roll is one of the least efficient play types. When the roller or a kick-out shooter finishes, it is above average.', 'So the handler\'s job is to make two defenders commit, then deliver the ball.'],
        caveat: synergyCaveat,
        sources: ['synergy17'],
      } },
      { lesson: 3, block: {
        title: 'Elite women\'s pick-and-roll', kind: 'study', sample: 'Amatria et al. (2025): 298 pick-and-rolls, 2021-22 Women\'s EuroLeague, four games.',
        columns: ['Comparison', 'Success rate'], rows: [['Screen players shoot after one pass', 'about 57%'], ['Screen players shoot after no pass', 'about 33%'], ['Pass to the screener', 'about 42%'], ['Pass to a third player', 'about 25%']],
        takeaways: ['Effectiveness was highest when the two screen players finished, and fell with time and distance from the screen.'],
        caveat: 'Four games in one competition. Treat as a hint that agrees with the Synergy pattern above.',
        sources: ['amatria25'],
      } },
    ],
  },
  {
    module: 'drill-types', sources: [],
    blocks: [
      { lesson: 1, block: {
        title: 'Small-sided formats compared', kind: 'study', sample: 'Li et al. (2025) meta-analysis: 16 studies, 309 players. Klusemann et al. (2012): elite juniors.',
        columns: ['Comparison', 'Result', 'Source'],
        rows: [['1v1 and 2v2 vs 3v3 and 4v4', 'Higher heart rate, more passes and shots', 'Li et al. (2025)'], ['2v2 vs 4v4', 'about 60% more technical actions', 'Klusemann et al. (2012)'], ['Half court vs full court', 'about 20% more technical actions', 'Klusemann et al. (2012)']],
        takeaways: ['Small and half court for volume and fitness; bigger formats when you need help, rotation and spacing reads (our inference).'],
        caveat: 'No included study calculated its sample size in advance; consistent but small evidence.',
        sources: ['li25', 'klus12b'],
      } },
      { lesson: 2, block: {
        title: 'The TGfU fine print', kind: 'study', sample: 'González-Gálvez et al. (2023) meta-analysis of Teaching Games for Understanding vs technical teaching.',
        columns: ['Outcome', 'Studies', 'Result'], rows: [['Decision making', '5', 'Better with TGfU, SMD ≈ 5.9, I² = 98%'], ['Skill execution', 'not stated here', 'No significant difference']],
        takeaways: ['An SMD near 6 with I² = 98% means the studies disagree wildly; read it as "promising", not "proven".'],
        caveat: 'I² is the share of variation due to real differences between studies; 98% is extreme.',
        sources: ['gg23'],
      } },
    ],
  },
  {
    module: 'practice', sources: [S.wooden],
    blocks: [{ lesson: 1, block: {
      title: 'What John Wooden actually said in practice', kind: 'study', sample: 'Tharp and Gallimore (1976) coded 2,326 teaching acts over 30 hours (15 practices, 1974-75) at UCLA; percentages from the 2004 reanalysis, Table 1.',
      columns: ['Category', 'Share of acts'],
      rows: [['Instruction: what to do and how', '50.3%'], ['Activate or intensify earlier instruction (hustles)', '12.7%'], ['"Wooden": scold, then show right, wrong, right', '8.0%'], ['Compliments', '6.9%'], ['Displeasure', '6.6%'], ['Demonstrate how (and how not)', '4.4%'], ['Smiles, pats', '1.2%'], ['Other, or not seen or heard', '9.0%']],
      takeaways: [
        'About three-quarters of what Wooden said was information about how to play (our sum of instruction, hustles, demonstrations and the "Wooden"); he put it at about 75% himself.',
        'Praise and displeasure were roughly equal and both rare. His feedback was short, specific and mostly instruction.',
        'That matches the Rule of 30: get them moving, and give feedback during the activity.',
      ],
      caveat: 'One coach, one season, college players. The 2004 summary is reproduced by a coaching site, not the journal.',
      sources: ['wooden-gt'],
    } }],
  },
  {
    module: 'systems-offense', sources: [S.synergy],
    blocks: [{ lesson: 0, block: {
      title: 'Every play type, ranked', kind: 'measured', sample: synergySample,
      columns: ['Play type', 'NBA PPP', 'NCAA PPP'], rows: synergyRows,
      takeaways: [
        'Systems differ in which of these they produce. Motion, Princeton and flex aim for cuts and spot-ups; isolation-heavy offences live near the bottom.',
        'The college gap between the best (cuts, 1.12) and worst (ball-handler, 0.77) is about 0.35 points per possession. Over 65 possessions that is about 23 points (our arithmetic).',
      ],
      caveat: synergyCaveat,
      sources: ['synergy17'],
    } }],
  },
  {
    module: 'named-sets', sources: [S.synergy],
    blocks: [{ lesson: 2, block: {
      title: 'What each set ends in', kind: 'measured', sample: synergySample,
      columns: ['Set', 'Usual finishing play type', 'NBA PPP', 'NCAA PPP'],
      rows: [['Horns or Spain (roller finishes)', 'P&R roll man', 1.037, 0.987], ['Horns or Spain (kick-out)', 'Spot-up', 0.999, 0.941], ['Floppy', 'Off-screen', 0.943, 0.883], ['Chicago', 'Hand-off', 0.916, 0.843], ['Any set, handler keeps it', 'P&R ball handler', 0.85, 0.768]],
      takeaways: ['Sets are worth running when they end in a roll, a cut or a catch-and-shoot, not when they end with the handler forcing a shot.', 'The mapping of set to play type is ours; Synergy logs the finishing action, not the set name.'],
      caveat: synergyCaveat,
      sources: ['synergy17'],
    } }],
  },
  {
    module: 'systems-defense', sources: [S.sperberIso],
    blocks: [{ lesson: 2, block: {
      title: 'Syracuse\'s 2-3 in 2010', kind: 'measured', sample: 'Sports Illustrated (Mandel, 2010), figures for Syracuse\'s season as reported in 2010.',
      columns: ['Measure', 'Figure'], rows: [['Opponent shots taken from three', 'about 40%'], ['Opponent three-point %', '30.4%'], ['Points per three-point attempt (our arithmetic)', '0.91']],
      takeaways: ['A zone gives up more threes on purpose. It works if those threes go in about 30% of the time (0.91 points per attempt), below what most offences score per possession.', 'Hoop Vision (2019) measured man defences by the shots they force, such as isolation rate; zones and presses were set aside for separate study.'],
      caveat: 'One team, one season.',
      sources: ['mandel10', 'sperber19d'],
    } }],
  },
  {
    module: 'elevator', sources: [S.synergy],
    blocks: [{ lesson: 0, block: {
      title: 'Off-screen shots vs spot-ups', kind: 'measured', sample: synergySample,
      columns: ['Play type', 'NBA PPP', 'NCAA PPP'], rows: [['Spot-up', 0.999, 0.941], ['Off-screen', 0.943, 0.883], ['Hand-offs', 0.916, 0.843]],
      takeaways: ['On average, coming off a screen scores a little less than a spot-up, because shooting on the move is harder. Elevator doors are for a shooter good enough on the move to beat that average.'],
      caveat: synergyCaveat + ' Elevator plays are a small part of off-screen possessions.',
      sources: ['synergy17'],
    } }],
  },
  {
    module: 'blob-slob', sources: [],
    blocks: [{ lesson: 3, block: {
      title: 'Inbound play benchmarks', kind: 'measured', sample: 'Hoop Vision (Sperber, 2019): college BLOB data. Hudl (2019): benchmarks from coaches\' film breakdown.',
      columns: ['Measure', 'Figure', 'Source'],
      rows: [['College BLOB points per play', '0.84', 'Hoop Vision'], ['Other college half-court plays', '0.85', 'Hoop Vision'], ['Correlation, team BLOB vs half-court efficiency', 'r = 0.50', 'Hoop Vision'], ['Best BLOB defences, turnover rate forced', '30% or more', 'Hoop Vision'], ['Top college team, points per BLOB/SLOB', 'about 1.2', 'Hudl'], ['Strong high school team, points per BLOB/SLOB', 'about 0.9', 'Hudl']],
      takeaways: ['An average BLOB is worth about the same as any other half-court possession, so a well-drilled one is real profit.', 'Track your own points per inbound play over a season and compare with about 0.9.'],
      caveat: 'Hudl\'s numbers are rules of thumb, not a published dataset.',
      sources: ['sperber19', 'hudl19'],
    } }],
  },
]
