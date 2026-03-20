import { useMemo } from 'react'
import { calculateLevel, hasNextLevel } from '../lib/gamification'
import { useProfile } from './useProfile'

export function useXP() {
  const { profile } = useProfile()
  const xpTotal = profile?.xp_total ?? 0

  return useMemo(() => {
    const current = calculateLevel(xpTotal)
    const next = hasNextLevel(xpTotal)
    const progress = next ? ((xpTotal - current.xp) / (next.xp - current.xp)) * 100 : 100

    return {
      xpTotal,
      level: current.level,
      title: current.title,
      nextLevelXp: next?.xp ?? current.xp,
      progress: Math.max(0, Math.min(100, progress)),
    }
  }, [xpTotal])
}
