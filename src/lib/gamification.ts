import { levelTable, xpByAction } from '../constants/curriculum'

export function getStreakMultiplier(streak: number) {
  if (streak >= 30) return 3
  if (streak >= 14) return 2
  if (streak >= 7) return 1.5
  return 1
}

export function calculateStreakXp(streak: number) {
  return Math.round(xpByAction.streakBase * getStreakMultiplier(streak))
}

export function calculateLevel(xpTotal: number) {
  return [...levelTable].reverse().find((item) => xpTotal >= item.xp) ?? levelTable[0]
}

export function hasNextLevel(xpTotal: number) {
  const current = calculateLevel(xpTotal)
  return levelTable.find((entry) => entry.level === current.level + 1) ?? null
}

export function applyLessonXp(params: {
  perfectScore: boolean
  streak: number
  includeStreakBonus?: boolean
}) {
  let amount = xpByAction.lessonComplete
  if (params.perfectScore) amount += xpByAction.perfectScoreBonus
  if (params.includeStreakBonus) amount += calculateStreakXp(params.streak)
  return amount
}
