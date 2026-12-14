// The play being edited, with undo and redo (zustand + zundo, both MIT).
import { create } from 'zustand'
import { temporal } from 'zundo'
import { blankPlay, type Play } from './model'

interface BoardState {
  play: Play
  /** Replace the play (an edit: goes on the undo stack). */
  edit: (fn: (p: Play) => Play) => void
  /** Load a different play (clears undo history). */
  load: (p: Play) => void
}

export const useBoard = create<BoardState>()(
  temporal(
    (set) => ({
      play: blankPlay(),
      edit: (fn) => set((s) => ({ play: { ...fn(s.play), updatedAt: new Date().toISOString() } })),
      load: (p) => {
        set({ play: p })
        useBoard.temporal.getState().clear()
      },
    }),
    { partialize: (s) => ({ play: s.play }), limit: 200, equality: (a, b) => a.play === b.play },
  ),
)

export const undo = () => useBoard.temporal.getState().undo()
export const redo = () => useBoard.temporal.getState().redo()
