import type { Question } from '../types'

/** Questions that make you read the "By the numbers" tables. Keyed by module id: practice and test additions. */
export const DATA_Q: Record<string, { practice: Question[]; test: Question[] }> = {
  footwork: {
    practice: [{ id: 'pd1-1', kind: 'mc', lesson: 2, prompt: 'Using the pivot table: a player catches on the move and both feet land together. Which foot can pivot?', options: ['Either foot', 'Neither', 'Only the right'], answer: 0, explain: 'Both feet landing at once: either can become the pivot.', sources: ['sloan'] }],
    test: [{ id: 'td1-1', kind: 'mc', lesson: 2, prompt: 'Which way of gaining control leaves NO pivot foot?', options: ['A jump stop from one foot to two', 'A stationary catch', 'A stride stop'], answer: 0, explain: 'Pass or shoot only.', sources: ['sloan'] }],
  },
  learning: {
    practice: [{ id: 'pd2-1', kind: 'short', lesson: 1, prompt: 'Read the retrieval table. Explain to a player why a quiz at the start of practice beats re-explaining, using the numbers.', answer: 'Re-studying looked better after 5 minutes (81% vs 75%), but the tested group remembered more after 2 days (68% vs 54%) and a week (56% vs 42%).', explain: 'Roediger and Karpicke (2006).', sources: ['rk06'] }],
    test: [{ id: 'td2-1', kind: 'mc', lesson: 2, prompt: 'In the 2024 meta-analysis, random practice in applied (real sport) settings had an effect of about...', options: ['SMD 0.2, not significant', 'SMD 0.9, large', 'SMD 2.0'], answer: 0, explain: 'Large in the lab, almost negligible in applied settings.', sources: ['czyz24'] }],
  },
  'defense-basics': {
    practice: [{ id: 'pd3-1', kind: 'mc', lesson: 3, prompt: 'Using the play-type table, which offensive finish should your help defence most want to prevent?', options: ['A cut to the rim (1.25 NBA PPP)', 'An isolation (0.88)', 'A post-up (0.89)'], answer: 0, explain: 'Cuts are the most efficient play type at both levels.', sources: ['synergy17'] }],
    test: [{ id: 'td3-1', kind: 'mc', lesson: 3, prompt: 'Which play type had the lowest college points per possession in the table?', options: ['P&R ball handler (0.77)', 'Cuts (1.12)', 'Spot-up (0.94)'], answer: 0, explain: 'Synergy NCAA averages.', sources: ['synergy17'] }],
  },
  shooting: {
    practice: [{ id: 'pd4-1', kind: 'mc', lesson: 2, prompt: 'r = −0.96 between release-speed variability and three-point accuracy means...', options: ['Players whose release speed varied more shot worse, very consistently', 'Faster releases are better', 'Release speed has no effect'], answer: 0, explain: 'A strong negative correlation, in a small sample.', sources: ['slegers21'] }],
    test: [{ id: 'td4-1', kind: 'mc', lesson: 3, prompt: 'Noah\'s "45/11" target refers to...', options: ['45° entry angle and 11 inches of depth past the front rim', '45% shooting from 11 feet', '45 shots in 11 minutes'], answer: 0, explain: 'Company guidance, not peer reviewed.', sources: ['noah45'] }],
  },
  handling: {
    practice: [{ id: 'pd5-1', kind: 'short', lesson: 2, prompt: 'Your guard loves the pull-up three. Use the table to explain the cost in points per shot, and what you want instead.', answer: 'NBA catch-and-shoot threes went in 37.4% (about 1.12 points per shot) vs 32.9% for pull-ups (about 0.99). Use the dribble to get to the paint (about 1.14) or to create a catch-and-shoot for a teammate.', explain: 'NBA.com 2024-25 averages; the points per shot are our arithmetic.', sources: ['schuhmann25'] }],
    test: [{ id: 'td5-1', kind: 'mc', lesson: 2, prompt: 'In Division I (ShotTracker), how did catch-and-shoot compare with off-the-dribble?', options: ['Catch-and-shoot converted better in every group and zone', 'Off-the-dribble was better from three', 'No difference'], answer: 0, explain: 'ShotTracker (2026).', sources: ['shottracker26'] }],
  },
  passing: {
    practice: [{ id: 'pd6-1', kind: 'mc', lesson: 1, prompt: 'A player says, "We should make more passes every possession." What does Mortenson\'s NBA analysis suggest?', options: ['More total passes was not better; the pass that beats the defence matters', 'More passes always help', 'Passing does not matter'], answer: 0, explain: 'A weak negative link; the author calls it "nebulous".', sources: ['mortenson21'] }],
    test: [{ id: 'td6-1', kind: 'mc', lesson: 3, prompt: 'Klusemann et al.: going from 4v4 to 2v2 raised passes per player from about...', options: ['15 to 19', '5 to 50', '19 to 15'], answer: 0, explain: 'Fewer players, more touches.', sources: ['klus12'] }],
  },
  spacing: {
    practice: [{ id: 'pd7-1', kind: 'short', lesson: 2, prompt: 'Use the shot-value table to rank the five locations and say which two your spacing is built to create.', answer: 'Rim (1.33), corner three (1.17), non-corner three (1.07), short mid (0.88), long mid (0.83). Spacing is built to create rim attempts and corner threes.', explain: 'Cleaning the Glass accuracy; points per shot is our arithmetic.', sources: ['ctg-shots'] }],
    test: [{ id: 'td7-1', kind: 'mc', lesson: 2, prompt: 'In the NBA table, which three was more accurate?', options: ['Corner three (38.9%)', 'Non-corner three (35.6%)', 'They were equal'], answer: 0, explain: 'And it is the shorter shot (6.6 m vs 6.75 m on a FIBA court).', sources: ['ctg-shots', 'fiba26'] }],
  },
  pnr: {
    practice: [{ id: 'pd8-1', kind: 'mc', lesson: 1, prompt: 'Using the table: who should usually finish your pick-and-roll?', options: ['The roller or a kick-out shooter', 'The ball handler', 'It makes no difference'], answer: 0, explain: 'Roll man 1.04 and spot-up 1.00 vs ball handler 0.85 (NBA PPP).', sources: ['synergy17'] }],
    test: [{ id: 'td8-1', kind: 'mc', lesson: 1, prompt: 'Why might a pick-and-roll that creates a kick-out three not show up as "P&R" in Synergy data?', options: ['Synergy credits the play type that ends the possession: it counts as spot-up', 'Synergy ignores threes', 'It is a turnover'], answer: 0, explain: 'A key limit of play-type data.', sources: ['synergy17'] }],
  },
  'drill-types': {
    practice: [{ id: 'pd9-1', kind: 'mc', lesson: 2, prompt: 'An effect size near 6 with I² = 98% most likely means...', options: ['The studies disagree a lot; treat the result with caution', 'The result is certain', 'There was no effect'], answer: 0, explain: 'Extreme heterogeneity.', sources: ['gg23'] }],
    test: [{ id: 'td9-1', kind: 'mc', lesson: 1, prompt: 'How many studies and players were in Li et al.\'s 2025 meta-analysis?', options: ['16 studies, 309 players', '5 studies, 50 players', '100 studies, 5,000 players'], answer: 0, explain: 'Consistent but small evidence.', sources: ['li25'] }],
  },
  practice: {
    practice: [{ id: 'pd10-1', kind: 'short', lesson: 1, prompt: 'Record yourself for 10 minutes of practice. Using Wooden\'s table, what would you count, and what share would you aim for?', answer: 'Count instruction (what to do and how), hustles, praise, displeasure and demonstrations. Aim for most of it to be specific information about how to play, as with Wooden (about 75%), with short praise and correction.', explain: 'Tharp and Gallimore (1976), reanalysed 2004.', sources: ['wooden-gt'] }],
    test: [{ id: 'td10-1', kind: 'mc', lesson: 1, prompt: 'What was the biggest category of John Wooden\'s teaching acts?', options: ['Instruction: what to do and how (about 50%)', 'Praise (about 30%)', 'Scolding (about 40%)'], answer: 0, explain: 'Praise and displeasure were each under 7%.', sources: ['wooden-gt'] }],
  },
  'systems-offense': {
    practice: [{ id: 'pd11-1', kind: 'short', lesson: 0, prompt: 'Using the play-type table, explain why a motion offence built on cutting might suit a team without a star creator.', answer: 'Cuts (about 1.12 PPP in college) and spot-ups (0.94) score more than isolations (0.79) and ball-handler shots (0.77). A cutting offence makes the most efficient play types without needing one player to create.', explain: 'Synergy NCAA averages; the link to systems is our inference.', sources: ['synergy17'] }],
    test: [{ id: 'td11-1', kind: 'mc', lesson: 0, prompt: 'The college gap between the best and worst play types is about 0.35 PPP. Over 65 possessions that is about...', options: ['23 points', '2 points', '65 points'], answer: 0, explain: '0.35 × 65 ≈ 23 (our arithmetic).', sources: ['synergy17'] }],
  },
  'named-sets': {
    practice: [{ id: 'pd12-1', kind: 'mc', lesson: 2, prompt: 'Your Chicago action keeps ending with the guard taking a contested pull-up. Using the table, what is wrong?', options: ['It ends in the least efficient play type; the action should create a roll, cut or catch-and-shoot', 'Nothing', 'Run it faster'], answer: 0, explain: 'Ball-handler finishes are the lowest PPP.', sources: ['synergy17'] }],
    test: [{ id: 'td12-1', kind: 'mc', lesson: 2, prompt: 'Floppy usually ends in which Synergy play type?', options: ['Off-screen', 'Post-up', 'Transition'], answer: 0, explain: 'The mapping is our inference.', sources: ['synergy17'] }],
  },
  'systems-defense': {
    practice: [{ id: 'pd13-1', kind: 'short', lesson: 2, prompt: 'A parent says, "The zone gives up too many threes." Answer with the Syracuse numbers.', answer: 'It is meant to: about 40% of opponent shots were threes, but they went in only 30.4%, which is about 0.91 points per attempt, below what most offences score per possession.', explain: 'SI (2010); points per attempt is our arithmetic.', sources: ['mandel10'] }],
    test: [{ id: 'td13-1', kind: 'mc', lesson: 2, prompt: 'Opponents shooting 30.4% on threes score about how many points per three-point attempt?', options: ['0.91', '1.20', '0.60'], answer: 0, explain: '0.304 × 3.', sources: ['mandel10'] }],
  },
  elevator: {
    practice: [{ id: 'pd14-1', kind: 'mc', lesson: 0, prompt: 'Off-screen shots average slightly less than spot-ups. Who should you run elevator doors for?', options: ['A shooter who is good on the move', 'Your best post player', 'Anyone'], answer: 0, explain: 'The average off-screen shot is harder than a spot-up.', sources: ['synergy17'] }],
    test: [{ id: 'td14-1', kind: 'mc', lesson: 0, prompt: 'NCAA off-screen PPP in the table?', options: ['0.883', '1.121', '0.768'], answer: 0, explain: 'Synergy NCAA average.', sources: ['synergy17'] }],
  },
  'blob-slob': {
    practice: [{ id: 'pd15-1', kind: 'short', lesson: 3, prompt: 'Set a season target for your BLOBs using the table, and say how you would track it.', answer: 'About 0.9 points per BLOB (strong high school benchmark), tracked by charting every inbound play: points scored, turnovers, and which option scored.', explain: 'Hudl rule of thumb; Hoop Vision data.', sources: ['hudl19', 'sperber19'] }],
    test: [{ id: 'td15-1', kind: 'mc', lesson: 3, prompt: 'Hoop Vision found the correlation between a team\'s BLOB and half-court efficiency was...', options: ['Moderate, r = 0.50', 'Perfect, r = 1.0', 'Zero'], answer: 0, explain: 'Good half-court teams are not automatically good on BLOBs.', sources: ['sperber19'] }],
  },
}
