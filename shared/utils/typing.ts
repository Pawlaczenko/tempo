import type { Status } from '#shared/types'

export interface TypingState {
  cursor: number
  statuses: Status[]
  mistakes: number
}

export type KeyResult = 'ignored' | 'back' | 'correct' | 'wrong';

const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '');

export function createTypingState(length: number): TypingState {
  return { cursor: 0, statuses: Array(length).fill('idle'), mistakes: 0 }
}

export function isValidKey(key: unknown): key is string {
  return typeof key === 'string' && (key === 'Backspace' || [...key].length === 1)
}

export function isTypingFinished(state: TypingState, chars: string[]) {
  return chars.length > 0 && state.cursor >= chars.length
}

export function applyKey(state: TypingState, key: string, chars: string[]): KeyResult {
  if (!isValidKey(key) || isTypingFinished(state, chars)) return 'ignored'

  if (key === 'Backspace') {
    if (state.cursor === 0) return 'ignored'
    state.statuses[--state.cursor] = 'idle'
    return 'back'
  }

  const correct = norm(key) === norm(chars[state.cursor]!)
  state.statuses[state.cursor] = correct ? 'correct' : 'wrong'
  state.cursor++
  if (!correct) state.mistakes++
  return correct ? 'correct' : 'wrong'
}

export function countStatuses(statuses: Status[]) {
  let typed = 0
  let wrong = 0
  for (const s of statuses) {
    if (s !== 'idle') typed++
    if (s === 'wrong') wrong++
  }
  return { typed, wrong }
}

export function calcWpm(typed: number, wrong: number, seconds: number) {
  const minutes = seconds / 60
  return minutes === 0 ? 0 : Math.max(0, Math.floor((typed / 5 - wrong) / minutes))
}

export function calcAccuracy(typed: number, wrong: number) {
  return typed === 0 ? 0 : Math.floor(((typed - wrong) / typed) * 100)
}