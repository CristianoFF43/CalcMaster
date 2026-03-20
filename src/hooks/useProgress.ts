import { useEffect, useState } from 'react'
import type { Module, ProgressStatus } from '../types/domain'
import { supabase } from '../lib/supabase'
import { useAuth } from './useAuth'

type ModuleWithStatus = Module & { progress_status: ProgressStatus }

export function useProgress() {
  const { user } = useAuth()
  const [modules, setModules] = useState<ModuleWithStatus[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      if (!supabase || !user) {
        setModules([])
        setLoading(false)
        return
      }

      const { data: moduleRows } = await supabase
        .from('modules')
        .select('*')
        .eq('is_published', true)
        .order('phase')
        .order('order_index')

      const { data: progressRows } = await supabase
        .from('user_progress')
        .select('module_id,status')
        .eq('user_id', user.id)

      const progressMap = new Map((progressRows ?? []).map((row) => [row.module_id as string, row.status as ProgressStatus]))

      setModules(
        (moduleRows ?? []).map((module) => ({
          ...(module as Module),
          progress_status: progressMap.get(module.id) ?? 'available',
        })),
      )
      setLoading(false)
    }

    void load()
  }, [user])

  return { modules, loading, setModules }
}
