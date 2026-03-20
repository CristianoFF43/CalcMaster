import { useEffect, useState } from 'react'
import type { Profile } from '../types/domain'
import { supabase } from '../lib/supabase'
import { useAuth } from './useAuth'

const fallbackProfile: Omit<Profile, 'id'> = {
  display_name: 'Aluno CalcMaster',
  email: null,
  plan: 'free',
  xp_total: 120,
  level: 1,
  streak_current: 2,
  streak_max: 4,
  streak_freeze_count: 0,
  last_activity_date: null,
  onboarding_done: false,
}

export function useProfile() {
  const { user } = useAuth()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      setProfile(null)
      setLoading(false)
      return
    }

    const client = supabase
    if (!client) {
      setProfile({ ...fallbackProfile, id: user.id, email: user.email ?? null })
      setLoading(false)
      return
    }

    const load = async () => {
      setLoading(true)
      const { data } = await client
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle()

      if (data) {
        setProfile(data as Profile)
      } else {
        setProfile({ ...fallbackProfile, id: user.id, email: user.email ?? null })
      }
      setLoading(false)
    }

    void load()
  }, [user])

  return { profile, loading, setProfile }
}
