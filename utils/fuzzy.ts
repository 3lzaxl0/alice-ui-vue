/**
 * Interface representing a fuzzy match result.
 */
export interface FuzzyMatchResult {
  score: number
  indices: number[]
}

/**
 * Single-word fuzzy matching algorithm.
 * Sequential matching within the target string.
 */
export function fuzzyMatch(query: string, target: string): FuzzyMatchResult | null {
  if (!query) return { score: 0, indices: [] }

  const q = query.toLowerCase()
  const t = target.toLowerCase()
  const qLen = q.length
  const tLen = t.length

  if (qLen > tLen) return null

  const indices: number[] = []
  let score = 0
  let tIdx = 0
  let lastIdx = -1

  for (let i = 0; i < qLen; i++) {
    const char = q[i]
    let found = false

    while (tIdx < tLen) {
      if (t[tIdx] === char) {
        indices.push(tIdx)

        let matchBonus = 10
        if (lastIdx !== -1 && tIdx === lastIdx + 1) matchBonus += 30
        const isStartOfWord =
          tIdx === 0 || t[tIdx - 1] === ' ' || t[tIdx - 1] === '-' || t[tIdx - 1] === '_'
        if (isStartOfWord) matchBonus += 50
        if (target[tIdx] === query[i]) matchBonus += 5

        score += matchBonus
        lastIdx = tIdx
        tIdx++
        found = true
        break
      }
      tIdx++
    }
    if (!found) return null
  }

  const firstMatch = indices[0]
  const lastMatch = indices[indices.length - 1]
  if (firstMatch !== undefined && lastMatch !== undefined) {
    const spread = lastMatch - firstMatch
    const densityPenalty = spread - qLen
    score -= densityPenalty
  }

  return { score, indices }
}

/**
 * Smart Multi-word Fuzzy Matching.
 * Tokenizes the query by space and ensures EVERY token matches the target,
 * regardless of the order in the query.
 *
 * @param query - The multi-word query (e.g., "pet 20 bid")
 * @param target - The string to search against (e.g., "AGUA ... 20L BIDON PET")
 */
export function smartFuzzyMatch(query: string, target: string): FuzzyMatchResult | null {
  const trimmed = query.trim()
  if (!trimmed) return { score: 0, indices: [] }

  const tokens = trimmed.split(/\s+/).filter(Boolean)
  const allIndices: number[] = []
  let totalScore = 0

  for (const token of tokens) {
    const match = fuzzyMatch(token, target)
    if (!match) return null // All tokens MUST match

    // Collect all indices and sum scores
    totalScore += match.score
    for (const idx of match.indices) {
      if (!allIndices.includes(idx)) {
        allIndices.push(idx)
      }
    }
  }

  // Bonus for matching more tokens
  totalScore += tokens.length * 100

  // Sort indices for highlighting
  allIndices.sort((a, b) => a - b)

  return { score: totalScore, indices: allIndices }
}

/**
 * Tokenizes and lowercases a search query once so it can be reused across
 * thousands of candidate strings without repeating string splits per item.
 */
export function prepareFuzzyTokens(query: string): string[] {
  const trimmed = query.trim().toLowerCase()
  if (!trimmed) return []
  return trimmed.split(/\s+/).filter(Boolean)
}

function isWordBoundary(lowerTarget: string, index: number): boolean {
  if (index === 0) return true
  const prev = lowerTarget.charCodeAt(index - 1)
  // space (32), '-' (45), '_' (95)
  return prev === 32 || prev === 45 || prev === 95
}

/**
 * Zero-allocation fuzzy scorer optimized for large lists (1,000+ items) and
 * low-end devices. Uses a native `indexOf` substring fast-path before falling
 * back to subsequence matching, and avoids allocating `indices[]` arrays.
 *
 * @param lowerTokens - Pre-lowercased query tokens from `prepareFuzzyTokens`.
 * @param lowerTarget - Pre-lowercased target string.
 * @returns Numeric relevance score, or `null` if any token fails to match.
 */
export function scoreFuzzyPrepared(lowerTokens: readonly string[], lowerTarget: string): number | null {
  const tokenCount = lowerTokens.length
  if (tokenCount === 0) return 0

  const tLen = lowerTarget.length
  let totalScore = tokenCount * 100

  for (let ti = 0; ti < tokenCount; ti++) {
    const token = lowerTokens[ti]!
    const qLen = token.length
    if (qLen > tLen) return null

    // Fast-path: contiguous substring match via native C++ indexOf
    const subIdx = lowerTarget.indexOf(token)
    if (subIdx !== -1) {
      let tokenScore = qLen * 10 + (qLen - 1) * 30
      if (isWordBoundary(lowerTarget, subIdx)) {
        tokenScore += 50
      }
      // Prefer matches closer to the start (e.g. DNI prefix or first surname)
      tokenScore -= Math.min(subIdx, 40)
      totalScore += tokenScore
      continue
    }

    // Fallback: character-by-character subsequence match (zero array allocations)
    let tIdx = 0
    let lastIdx = -1
    let firstIdx = -1
    let tokenScore = 0

    for (let qi = 0; qi < qLen; qi++) {
      const qCode = token.charCodeAt(qi)
      let found = false

      while (tIdx < tLen) {
        if (lowerTarget.charCodeAt(tIdx) === qCode) {
          if (firstIdx === -1) firstIdx = tIdx
          let bonus = 10
          if (lastIdx !== -1 && tIdx === lastIdx + 1) bonus += 30
          if (isWordBoundary(lowerTarget, tIdx)) bonus += 50

          tokenScore += bonus
          lastIdx = tIdx
          tIdx++
          found = true
          break
        }
        tIdx++
      }

      if (!found) return null
    }

    if (firstIdx !== -1 && lastIdx !== -1) {
      const spread = lastIdx - firstIdx
      tokenScore -= spread - qLen
    }

    totalScore += tokenScore
  }

  return totalScore
}
