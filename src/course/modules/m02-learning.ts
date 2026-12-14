import type { Module } from '../types'

const OPENED = '2026-12-14'

export const m02: Module = {
  id: 'learning',
  number: 2,
  title: 'How players learn skills',
  region: 'learning',
  tier: 'basics',
  minutes: 70,
  prereqs: [],
  passMark: 0.8,
  goal: 'Tell practice that looks good from practice that sticks, and use the research on retrieval, practice scheduling and constraints to decide how to run a drill. Every later module on drills and practice builds on this one.',
  sources: [
    { id: 'sb15', author: 'Soderstrom, N. C., & Bjork, R. A.', year: '2015', title: 'Learning versus performance: An integrative review', publisher: 'Perspectives on Psychological Science, 10(2), 176–199', url: 'https://pubmed.ncbi.nlm.nih.gov/25910388/', opened: OPENED, kind: 'research' },
    { id: 'rk06', author: 'Roediger, H. L., III, & Karpicke, J. D.', year: '2006', title: 'Test-enhanced learning: Taking memory tests improves long-term retention', publisher: 'Psychological Science, 17(3), 249–255', url: 'https://psychology.ecu.edu/wp-content/pv-uploads/sites/216/2019/03/Roediger-Karpicke-2006.pdf', opened: OPENED, kind: 'research' },
    { id: 'czyz24', author: 'Czyż, S. H., Wójcik, A. M., Solarská, P., & Kiper, P.', year: '2024', title: 'High contextual interference improves retention in motor learning: Systematic review and meta-analysis', publisher: 'Scientific Reports, 14, 15974', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11237090/', opened: OPENED, kind: 'research' },
    { id: 'huber-cla', author: 'Huber, J.', year: 'n.d.', title: 'A coach\'s guide to the constraints-led approach in basketball', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/coaching/constraint-led-approach', opened: OPENED },
    { id: 'jrnba-curr2', author: 'Jr. NBA', year: 'n.d.', title: 'Jr. NBA instructional curriculum', url: 'https://jr.nba.com/jr-nba-instructional-curriculum', opened: OPENED, kind: 'federation' },
  ],
  lessons: [
    {
      title: 'Learning is not the same as performance',
      objective: 'Explain why how well players do in practice is an unreliable sign of what they have learned.',
      read: [{ source: 'sb15', note: 'the abstract' }],
      ideas: [
        { text: 'Performance is what you can see during practice. Learning is the lasting change that shows up later, after a delay or in a new situation like a game.', label: 'research', sources: ['sb15'] },
        { text: 'Performance during practice is "often an unreliable index" of learning. Learning can happen with little visible improvement, and visible improvement can happen with little learning.', label: 'research', sources: ['sb15'] },
        { text: 'Coaches and players both tend to read practice performance as proof of learning. That is the trap: a drill that looks crisp today is not evidence that it will hold up Friday.', label: 'research', sources: ['sb15'] },
      ],
      check: [
        { id: 'c2.1-1', kind: 'mc', lesson: 0, prompt: 'Your team runs a drill perfectly by the end of practice. What does that show for certain?', options: ['They have learned it', 'They can perform it right now', 'They will run it in games'], answer: 1, explain: 'Practice performance shows what they can do now; learning is only visible later.' },
      ],
    },
    {
      title: 'Retrieval: make them produce the answer',
      objective: 'Use retrieval (testing) instead of re-explaining, and know the evidence behind it.',
      read: [{ source: 'rk06', note: 'Experiment 1 and the results figure' }],
      ideas: [
        { text: 'In Roediger and Karpicke\'s first experiment, students who re-studied a passage did better on a test 5 minutes later (81% vs 75%). Students who took a recall test instead did better 2 days later (68% vs 54%) and 1 week later (56% vs 42%).', label: 'research', sources: ['rk06'] },
        { text: 'In the second experiment, students who studied four times predicted they would remember best, but recalled least after a week. Feeling fluent is not the same as remembering.', label: 'research', sources: ['rk06'] },
        { text: 'This was tested with prose, not basketball. Using it for coaching ("what\'s the read here?" before you tell them) is an inference, but a reasonable one for the knowing side of the game.', label: 'research', sources: ['rk06'] },
      ],
      check: [
        { id: 'c2.2-1', kind: 'mc', lesson: 1, prompt: 'Which group remembered more a week later?', options: ['The group that re-studied', 'The group that took a recall test', 'No difference'], answer: 1, explain: '56% vs 42% after one week in Experiment 1.' },
        { id: 'c2.2-2', kind: 'short', lesson: 1, prompt: 'Turn "Remember, on a skip pass you close out high" into a retrieval prompt for players.', answer: 'A question they must answer, such as "Ball gets skipped to your man. Where do you close out, and why?"', explain: 'The player has to produce the answer instead of hearing it again.' },
      ],
      coachIt: 'At your next practice, replace three of your corrections with a question ("What did you see?") before you give the answer. Note what changed.',
    },
    {
      title: 'Blocked versus random practice',
      objective: 'Explain contextual interference and how strong the evidence is in real sport settings.',
      read: [{ source: 'czyz24', note: 'the abstract and results' }],
      ideas: [
        { text: 'Blocked practice repeats one skill many times in a row. Random practice mixes skills. Mixing makes practice harder, which is called contextual interference.', label: 'research', sources: ['czyz24'] },
        { text: 'A 2024 meta-analysis found random practice clearly improved retention in laboratory studies (a large effect, SMD about 0.9).', label: 'research', sources: ['czyz24'] },
        { text: 'In applied settings, like real sport practice, the benefit was "almost negligible" (SMD about 0.2, not statistically significant). The lab finding does not transfer cleanly to the gym.', label: 'contested', sources: ['czyz24'] },
        { text: 'So mixing is a reasonable default, not a guarantee. Do not throw out blocked reps; use them when a movement is brand new, then add variety and decisions.', label: 'contested', sources: ['czyz24', 'jrnba-curr2'] },
      ],
      check: [
        { id: 'c2.3-1', kind: 'mc', lesson: 2, prompt: 'What did the 2024 meta-analysis find for random practice in applied sport settings?', options: ['A large benefit', 'An almost negligible benefit', 'Clear harm'], answer: 1, explain: 'Lab studies showed a large benefit; applied settings showed almost none (Czyż et al., 2024).' },
      ],
    },
    {
      title: 'The constraints-led approach',
      objective: 'Design a drill by changing constraints instead of giving instructions.',
      read: [{ source: 'huber-cla' }],
      ideas: [
        { text: 'The constraints-led approach shapes learning by changing the game, not by prescribing one correct technique. Players find solutions that fit their own bodies.', label: 'convention', sources: ['huber-cla'] },
        { text: 'Task constraints change rules or goals: 3v3 with no dribbling to build passing, or layups worth 5 and mid-range jumpers worth 1 to shape shot selection.', label: 'convention', sources: ['huber-cla'] },
        { text: 'Environmental constraints change the space or numbers: cones at the elbows to shrink a 1v1, or an extra player to create an overload.', label: 'convention', sources: ['huber-cla'] },
        { text: 'Individual constraints target one player: a right-handed post who must score over the right shoulder, or tighter rules on your best player to keep them challenged.', label: 'convention', sources: ['huber-cla'] },
      ],
      check: [
        { id: 'c2.4-1', kind: 'mc', lesson: 3, prompt: '"Layups count 5, mid-range jumpers count 1." What kind of constraint is that?', options: ['Task', 'Environmental', 'Individual'], answer: 0, explain: 'It changes the rules and goals of the game: a task constraint.' },
      ],
    },
    {
      title: 'Putting it together at practice',
      objective: 'Choose how to run a drill using the ideas in this module.',
      read: [{ source: 'jrnba-curr2', note: 'the curriculum updates' }, { source: 'huber-cla', note: 'Nate Sanderson\'s constraint list' }],
      ideas: [
        { text: 'Judge drills by what shows up later (next week, in games), not by how clean they look today.', label: 'research', sources: ['sb15'] },
        { text: 'Ask before you tell. A question that makes players produce the read is retrieval practice.', label: 'research', sources: ['rk06'] },
        { text: 'Start new movements simply, then add variety, decisions and opponents. The Jr. NBA curriculum moved toward games, small-sided play, random starts and decision-making for the same reason.', label: 'convention', sources: ['jrnba-curr2'] },
        { text: 'When a drill is not working, change a constraint (space, numbers, rules, a shot clock) before adding more talking.', label: 'convention', sources: ['huber-cla'] },
      ],
      check: [
        { id: 'c2.5-1', kind: 'short', lesson: 4, prompt: 'Your players over-dribble in 3v3. Give one constraint and one retrieval question you could use instead of a lecture.', answer: 'A constraint such as a dribble limit or no-dribble rule, and a question such as "Where was the open pass on that possession?"', explain: 'The constraint changes behaviour; the question makes them retrieve the read.' },
      ],
    },
  ],
  test: [
    { id: 't2-1', kind: 'mc', lesson: 0, prompt: 'Which is the best evidence that players have learned a new defensive rotation?', options: ['They ran it perfectly at the end of today\'s practice', 'They run it correctly a week later, in a live drill they have not just rehearsed', 'They say they understand it'], answer: 1, explain: 'Learning shows up after a delay and in new situations (Soderstrom & Bjork, 2015).', sources: ['sb15'] },
    { id: 't2-2', kind: 'mc', lesson: 0, prompt: 'Soderstrom and Bjork call performance during practice...', options: ['A reliable index of learning', 'Often an unreliable index of learning', 'Unrelated to learning'], answer: 1, explain: '"Often an unreliable index" of whether lasting learning has happened.', sources: ['sb15'] },
    { id: 't2-3', kind: 'mc', lesson: 1, prompt: 'Five minutes after studying, which group recalled more in Roediger and Karpicke\'s first experiment?', options: ['Re-study', 'Test'], answer: 0, explain: 'Re-study won at 5 minutes (81% vs 75%); testing won at 2 days and 1 week.', sources: ['rk06'] },
    { id: 't2-4', kind: 'mc', lesson: 1, prompt: 'Students who studied four times predicted they would remember best. What happened a week later?', options: ['They remembered best', 'They remembered least', 'Same as the others'], answer: 1, explain: 'They recalled 40%, versus 61% for the group tested three times.', sources: ['rk06'] },
    { id: 't2-5', kind: 'short', lesson: 1, prompt: 'Why is using the testing effect on a basketball court an inference rather than a direct finding?', answer: 'The studies tested memory for prose passages, not basketball knowledge or movement.', explain: 'It is a reasonable extension for knowing reads and rules, but it was not tested on court.', sources: ['rk06'] },
    { id: 't2-6', kind: 'mc', lesson: 2, prompt: 'What is contextual interference?', options: ['Noise in the gym', 'The added difficulty of mixing different skills in practice', 'A defender in the passing lane'], answer: 1, explain: 'Mixing skills makes practice harder; that interference is linked to better retention in the lab.', sources: ['czyz24'] },
    { id: 't2-7', kind: 'mc', lesson: 2, prompt: 'In the 2024 meta-analysis, where did random practice clearly help retention?', options: ['In laboratory studies', 'In applied sport settings', 'Equally in both'], answer: 0, explain: 'Large effect in the lab; almost negligible in applied settings.', sources: ['czyz24'] },
    { id: 't2-8', kind: 'mc', lesson: 2, prompt: 'Given that evidence, what is the sensible stance for a coach?', options: ['Never use blocked drills', 'Mix by default, use blocked reps for brand-new movements, and do not expect miracles', 'Only use blocked drills'], answer: 1, explain: 'The applied evidence is weak, so mixing is a reasonable default, not a guarantee.', sources: ['czyz24'] },
    { id: 't2-9', kind: 'mc', lesson: 3, prompt: 'Cones at the elbows to make a 1v1 tighter is which constraint?', options: ['Task', 'Environmental', 'Individual'], answer: 1, explain: 'It changes the space: an environmental constraint.', sources: ['huber-cla'] },
    { id: 't2-10', kind: 'mc', lesson: 3, prompt: 'A right-handed post must finish over the right shoulder only. Which constraint?', options: ['Task', 'Environmental', 'Individual'], answer: 2, explain: 'It targets one player\'s needs: an individual constraint.', sources: ['huber-cla'] },
    { id: 't2-11', kind: 'short', lesson: 3, prompt: 'Design a constraint that builds passing and cutting in 3v3.', answer: 'For example: no dribbling, or a one-dribble limit, or points only for scores after a pass or cut.', explain: 'Huber\'s first example is 3v3 with no dribbling.', sources: ['huber-cla'] },
    { id: 't2-12', kind: 'mc', lesson: 4, prompt: 'A drill keeps breaking down. Following this module, what do you try first?', options: ['Explain the technique again, in more detail', 'Change a constraint (space, numbers, rules) and ask players what they see', 'Run it blocked until it looks clean'], answer: 1, explain: 'Change the game and make players retrieve the read before adding more talk.', sources: ['huber-cla', 'rk06'] },
  ],
}
