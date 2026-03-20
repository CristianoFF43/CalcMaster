import { useMemo } from 'react'
import { getStreakMultiplier } from '../lib/gamification'
import { useProfile } from './useProfile'

export function useStreak() {
  const { profile } = useProfile()
  const streak = profile?.streak_current ?? 0

  return useMemo(
    () => ({
      streak,
      max: profile?.streak_max ?? 0,
      freeze: profile?.streak_freeze_count ?? 0,
      multiplier: getStreakMultiplier(streak),
    }),
    [profile?.streak_freeze_count, profile?.streak_max, streak],
  )
}
