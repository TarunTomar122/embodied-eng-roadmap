export type ProgressState = {
  completedLessons: number[]
  bookmarks: number[]
  notes: Record<string, string>
  confidence: Record<string, number>
  reviews: Record<string, string>
  diagnostic: number | null
}

export const initialProgress: ProgressState = { completedLessons: [], bookmarks: [], notes: {}, confidence: {}, reviews: {}, diagnostic: null }
const key = 'embodied-ai-learning-os:v1'

export function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return initialProgress
    return { ...initialProgress, ...JSON.parse(raw) as Partial<ProgressState> }
  } catch { return initialProgress }
}

export function saveProgress(progress: ProgressState) {
  try { window.localStorage.setItem(key, JSON.stringify(progress)) } catch { /* local progress should never block learning */ }
}
