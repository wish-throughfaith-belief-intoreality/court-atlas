import type { Module } from '../types'

const OPENED = '2026-12-14'

export const m10: Module = {
  id: 'practice',
  number: 10,
  title: 'Building a practice',
  region: 'drills',
  tier: 'basics',
  minutes: 50,
  prereqs: ['drill-types'],
  passMark: 0.8,
  goal: 'Write a practice plan that starts on time, sequences drills by intensity and purpose, keeps everyone moving, and closes with a clear message, using Canada Basketball\'s planning rules.',
  sources: [
    { id: 'mk-plan', author: 'Miniscalco, K., & Kot, G.', year: 'n.d.', title: 'Creating successful practice plans (excerpt from Survival guide for coaching youth basketball, 2nd ed.)', publisher: 'Human Kinetics', url: 'https://us.humankinetics.com/blogs/excerpt/creating-successful-practice-plans', opened: OPENED, kind: 'book' },
    { id: 'cb-l2t', author: 'Coaching Association of Canada & Canada Basketball', year: '2022', title: 'Learn to train modified games: Reference material (v2.1)', url: 'https://basketball.on.ca/wp-content/uploads/2026/01/L2T-Reference-Material.pdf', opened: OPENED, kind: 'federation' },
    { id: 'huber-week2', author: 'Huber, J.', year: 'n.d.', title: 'Win the week: 5 basketball practice planning strategies that actually work', publisher: 'Breakthrough Basketball', url: 'https://www.breakthroughbasketball.com/coaching/practice-tips-one', opened: OPENED },
  ],
  lessons: [
    {
      title: 'Before practice',
      objective: 'Plan groups, roles and the day\'s focus so no practice time goes to organising.',
      read: [{ source: 'huber-week2', note: 'strategies 1–3' }],
      ideas: [
        { text: 'Write teams, colours and baskets for every drill on the plan before practice. Call the next groups during water breaks.', label: 'convention', sources: ['huber-week2'] },
        { text: 'A 1–5 minute huddle: one sentence on today\'s focus, one on team mindset.', label: 'convention', sources: ['huber-week2'] },
        { text: 'Give assistants defined roles (position groups, stats, scout team), with a short check-in before, during and after practice.', label: 'convention', sources: ['huber-week2', 'mk-plan'] },
      ],
      check: [
        { id: 'c10.1-1', kind: 'mc', lesson: 0, prompt: 'When should groups for each drill be decided?', options: ['On the plan, before practice', 'At the start of each drill', 'By the players'], answer: 0, explain: 'Pre-built groups save transition time.' },
      ],
    },
    {
      title: 'The rules of 3, 10 and 30',
      objective: 'Apply Canada Basketball\'s planning rules to each activity.',
      read: [{ source: 'cb-l2t', note: 'the planning rules and the warm-up section' }],
      ideas: [
        { text: 'Rule of 3: no more than three points of emphasis per activity.', label: 'convention', sources: ['cb-l2t'] },
        { text: 'Rule of 10: limit work on a single task to about ten minutes before switching.', label: 'convention', sources: ['cb-l2t'] },
        { text: 'Rule of 30: get athletes moving within thirty seconds of explaining, and give feedback during the activity rather than before it.', label: 'convention', sources: ['cb-l2t'] },
        { text: 'Warm up with 10–15 minutes of moderate aerobic activity before stretching. Put speed work early in the main part of practice, while players are fresh.', label: 'convention', sources: ['cb-l2t'] },
        { text: 'These come from a national coaching programme for the Learn to Train stage (younger athletes). Applying them to high school is a reasonable but untested extension.', label: 'contested', sources: ['cb-l2t'] },
      ],
      check: [
        { id: 'c10.2-1', kind: 'mc', lesson: 1, prompt: 'Your drill explanation runs two minutes. Which rule does that break?', options: ['Rule of 3', 'Rule of 10', 'Rule of 30'], answer: 2, explain: 'Get players moving within 30 seconds.' },
      ],
    },
    {
      title: 'Sequencing the session',
      objective: 'Order drills by purpose and intensity, and keep individual skills in the plan all season.',
      read: [{ source: 'mk-plan' }],
      ideas: [
        { text: 'Start on time with the warm-up. Cover ballhandling, shooting, individual defense and individual offense regularly; keep individual skills in at least every other practice all season.', label: 'convention', sources: ['mk-plan'] },
        { text: 'Allow about 10–15 minutes per drill; a 60-minute practice fits four or five drills.', label: 'convention', sources: ['mk-plan'] },
        { text: 'Alternate strenuous drills with slower, thinking drills. Do not follow a defensive set with a similar offensive one. Drop in a fast drill to change tempo.', label: 'convention', sources: ['mk-plan'] },
        { text: 'Switch drills before players start going through the motions. Rotate players so everyone gets reps; keep bench players involved with questions.', label: 'convention', sources: ['mk-plan'] },
        { text: 'Mixing old and new material across practices also spaces the learning out. Linking that to the retrieval research in Module 2 is our inference.', label: 'contested', sources: ['mk-plan'] },
      ],
      check: [
        { id: 'c10.3-1', kind: 'short', lesson: 2, prompt: 'Sequence these for a 60-minute practice: shell defense, 3v3 conditioning game, form shooting, warm-up, half-court offense install.', answer: 'For example: warm-up, form shooting, shell defense, half-court install (thinking), 3v3 game (fast). Alternate hard and cerebral, start on time with the warm-up.', explain: 'Warm-up first; alternate intensity; end with something fast or competitive.' },
      ],
    },
    {
      title: 'Closing and reviewing',
      objective: 'End each practice with a message and note what to change next time.',
      read: [{ source: 'mk-plan', note: 'the end of the excerpt' }, { source: 'huber-week2', note: 'strategy 3, the recap' }],
      ideas: [
        { text: 'Close by telling players what to work on at home and what is coming next.', label: 'convention', sources: ['mk-plan'] },
        { text: 'Afterwards, privately note who is progressing fastest and slowest, and use game film or results to choose the next focus.', label: 'convention', sources: ['mk-plan'] },
        { text: 'A two-minute staff recap after practice keeps assistants aligned.', label: 'convention', sources: ['huber-week2'] },
      ],
      check: [
        { id: 'c10.4-1', kind: 'mc', lesson: 3, prompt: 'What should players hear at the end of practice?', options: ['What to work on at home and what is next', 'Nothing, just dismiss them', 'Their stats'], answer: 0, explain: 'A clear close links this practice to the next.' },
      ],
      coachIt: 'Write your next practice plan with times, groups and one focus sentence. Afterwards, note one drill to keep and one to change.',
    },
  ],
  test: [
    { id: 't10-1', kind: 'mc', lesson: 0, prompt: 'How long is Huber\'s pre-practice huddle?', options: ['1–5 minutes', '15–20 minutes', 'None'], answer: 0, explain: 'Short: focus and mindset.', sources: ['huber-week2'] },
    { id: 't10-2', kind: 'short', lesson: 0, prompt: 'Name two roles you could give an assistant coach.', answer: 'Any two: position group lead, stats or scoreboard, scout team lead, substitutions, individual corrections during drills.', explain: 'Defined roles multiply your coaching.', sources: ['huber-week2', 'mk-plan'] },
    { id: 't10-3', kind: 'mc', lesson: 1, prompt: 'The Rule of 3 limits...', options: ['Players per hoop', 'Points of emphasis per activity', 'Drills per practice'], answer: 1, explain: 'No more than three teaching points per activity.', sources: ['cb-l2t'] },
    { id: 't10-4', kind: 'mc', lesson: 1, prompt: 'The Rule of 10 says...', options: ['Ten minutes on one task before switching', 'Ten players per drill', 'Ten makes per spot'], answer: 0, explain: 'Switch activities after about ten minutes.', sources: ['cb-l2t'] },
    { id: 't10-5', kind: 'mc', lesson: 1, prompt: 'When does the Rule of 30 say feedback should come?', options: ['Before the activity', 'During the activity', 'Only after practice'], answer: 1, explain: 'Get going within 30 seconds and coach during.', sources: ['cb-l2t'] },
    { id: 't10-6', kind: 'mc', lesson: 1, prompt: 'Where should speed work go in practice?', options: ['At the end, when players are tired', 'Early in the main part, when players are fresh', 'Anywhere'], answer: 1, explain: 'Speed work early in the main part of practice.', sources: ['cb-l2t'] },
    { id: 't10-7', kind: 'mc', lesson: 2, prompt: 'Roughly how many drills fit a 60-minute practice?', options: ['Two', 'Four or five', 'Ten'], answer: 1, explain: 'About 10–15 minutes per drill.', sources: ['mk-plan'] },
    { id: 't10-8', kind: 'mc', lesson: 2, prompt: 'You just ran a hard conditioning drill. What comes next?', options: ['Another hard drill', 'A slower, thinking drill', 'End practice'], answer: 1, explain: 'Alternate strenuous and cerebral.', sources: ['mk-plan'] },
    { id: 't10-9', kind: 'mc', lesson: 2, prompt: 'How often should individual skills appear, per Miniscalco and Kot?', options: ['Only in preseason', 'At least every other practice all season', 'Once a month'], answer: 1, explain: 'Keep individual skills in at least every other practice.', sources: ['mk-plan'] },
    { id: 't10-10', kind: 'mc', lesson: 2, prompt: 'Players start going through the motions in a drill. What do you do?', options: ['Run it longer to build toughness', 'Switch drills', 'Lecture them'], answer: 1, explain: 'Switch before they go through the motions.', sources: ['mk-plan'] },
    { id: 't10-11', kind: 'mc', lesson: 3, prompt: 'What should you use to choose the next practice\'s focus?', options: ['Game film or results', 'Whatever drill is your favourite', 'Random choice'], answer: 0, explain: 'Film and results point to what to work on.', sources: ['mk-plan'] },
    { id: 't10-12', kind: 'short', lesson: 1, prompt: 'Why should you be careful applying the Rules of 3, 10 and 30 to high school players?', answer: 'They come from Canada Basketball material for the Learn to Train stage (younger athletes); extending them to older players is reasonable but untested.', explain: 'Note the source\'s target group.', sources: ['cb-l2t'] },
  ],
}
