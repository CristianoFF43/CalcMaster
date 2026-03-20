import type { ReactElement } from 'react'
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../hooks/useAuth'

type Props = {
  children: ReactElement
}

export function AdminRoute({ children }: Props) {
  const { user, loading } = useAuth()
  const [isAdmin, setIsAdmin] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const client = supabase
    if (!user || !client) {
      setChecking(false)
      return
    }

    const checkRole = async () => {
      const { data } = await client
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .maybeSingle()
      setIsAdmin(Boolean(data))
      setChecking(false)
    }

    void checkRole()
  }, [user])

  if (loading || checking) return <div className="grid min-h-screen place-items-center text-sm text-[#9CA3AF]">Validando acesso...</div>
  if (!user) return <Navigate to="/auth/login" replace />
  if (!isAdmin) return <Navigate to="/dashboard" replace />
  return children
}
