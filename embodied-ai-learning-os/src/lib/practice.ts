export type PracticeVariant = {
  seed: number
  prompt: string
  answer: string
  skill: string
}

// Mulberry32 is deterministic, small, and sufficient for reproducible practice variants.
const mulberry32 = (seed: number) => () => {
  let state = (seed += 0x6d2b79f5)
  state = Math.imul(state ^ (state >>> 15), state | 1)
  state ^= state + Math.imul(state ^ (state >>> 7), state | 61)
  return ((state ^ (state >>> 14)) >>> 0) / 4294967296
}

const int = (random: () => number, min: number, max: number) => Math.floor(random() * (max - min + 1)) + min
const round = (n: number) => Math.round(n * 1000) / 1000

export function generatePracticeVariant(lessonId: number, seed: number): PracticeVariant {
  const random = mulberry32(seed + lessonId * 997)
  if (lessonId === 1) {
    const ax = int(random, -4, 5), ay = int(random, -4, 5), bx = int(random, -4, 5), by = int(random, -4, 5)
    return { seed, skill: 'dot products', prompt: `For a=[${ax}, ${ay}] and b=[${bx}, ${by}], compute aᵀb.`, answer: `${ax * bx + ay * by}` }
  }
  if (lessonId === 2) {
    const p = round(0.2 + random() * 0.6), q = round(0.15 + random() * 0.7)
    const kl = p * Math.log(p / q) + (1 - p) * Math.log((1 - p) / (1 - q))
    return { seed, skill: 'KL divergence', prompt: `Let P=(${p}, ${round(1 - p)}) and Q=(${q}, ${round(1 - q)}). Compute D_KL(P||Q) in nats to 3 d.p.`, answer: `${round(kl)} nats` }
  }
  if (lessonId === 3) {
    const x = int(random, 1, 5), y = int(random, -3, 4), w = int(random, -2, 3)
    return { seed, skill: 'gradient derivation', prompt: `For L=½(wx−y)² with x=${x}, y=${y}, w=${w}, compute ∂L/∂w.`, answer: `${(w * x - y) * x}` }
  }
  if (lessonId === 4) {
    const first = int(random, 2, 9), second = int(random, 1, first - 1)
    return { seed, skill: 'PCA variance', prompt: `A covariance matrix has eigenvalues ${first} and ${second}. What fraction of variance does PC1 explain?`, answer: `${round(first / (first + second))}` }
  }
  const ratio = int(random, 2, 8) / 10
  return { seed, skill: 'masked prediction', prompt: `An image has 100 patches and mask ratio ${ratio}. How many patches are hidden?`, answer: `${Math.round(100 * ratio)}` }
}

export function nextReviewDate(confidence: number, correct: boolean, from = new Date()): string {
  const days = correct ? [1, 2, 4, 7, 14][Math.max(0, Math.min(4, confidence - 1))] : 1
  const date = new Date(from)
  date.setDate(date.getDate() + days)
  return date.toISOString().slice(0, 10)
}
