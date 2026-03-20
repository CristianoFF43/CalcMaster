import type { ReactElement } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

type Props = {
  children: ReactElement
}

export function ProtectedRoute({ children }: Props) {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="grid min-h-screen place-items-center text-sm text-[#9CA3AF]">Carregando sessão...</div>
  }

  if (!user) return <Navigate to="/auth/login" replace />
  return children
}
