import type { PracticePlan } from './types'

export interface PlanNote {
  tone: 'ok' | 'ask'
  text: string
}

/**
 * Questions, not corrections: a light, rule-based reviewer for a practice plan.
 * Each rule ties to a learning-science idea in the Spine. Claude takes this over later.
 */
export function checkPlan(plan: PracticePlan, sessionMinutes?: number): PlanNote[] {
  const notes: PlanNote[] = []
  const segs = plan.segments
  if (segs.length === 0) return [{ tone: 'ask', text: 'Add a first segment: what is the one thing players should leave better at?' }]

  const total = segs.reduce((a, s) => a + (Number(s.minutes) || 0), 0)
  notes.push({ tone: 'ok', text: `${total} minutes across ${segs.length} segment${segs.length === 1 ? '' : 's'}.` })
  if (sessionMinutes && total > sessionMinutes)
    notes.push({ tone: 'ask', text: `This runs ${total - sessionMinutes} minutes over your ${sessionMinutes}-minute session. What comes out?` })

  const types = new Set(segs.map((s) => s.drillType))
  if (types.size === 1 && types.has('blocked'))
    notes.push({ tone: 'ask', text: 'Every segment is blocked practice. Blocked reps look good today; mixed or game-like reps hold up better later. Where could one segment mix skills or add decisions?' })
  if (!types.has('competitive') && !types.has('small_sided'))
    notes.push({ tone: 'ask', text: 'No small-sided or competitive segment yet. Where do players make the read under pressure?' })

  const longBlocked = segs.filter((s) => s.drillType === 'blocked' && Number(s.minutes) > 15)
  if (longBlocked.length)
    notes.push({ tone: 'ask', text: `A blocked segment runs past 15 minutes (${longBlocked.map((s) => s.drill || 'unnamed').join(', ')}). Could you split it and spread it across the practice?` })

  const manyCues = segs.filter((s) => s.cues.split(/[,;\n]/).filter((c) => c.trim()).length > 2)
  if (manyCues.length)
    notes.push({ tone: 'ask', text: `Some segments carry more than two cues (${manyCues.map((s) => s.drill || 'unnamed').join(', ')}). Which one cue matters most for that drill?` })

  const noCue = segs.filter((s) => !s.cues.trim())
  if (noCue.length)
    notes.push({ tone: 'ask', text: `${noCue.length} segment(s) have no cue. What will you say, in a few words, about the effect you want?` })

  return notes
}
