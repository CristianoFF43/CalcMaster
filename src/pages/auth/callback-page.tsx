import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

export function CallbackPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const run = async () => {
      if (!supabase) {
        navigate('/auth/login', { replace: true })
        return
      }
      const { data } = await supabase.auth.getSession()
      if (!data.session) {
        navigate('/auth/login', { replace: true })
        return
      }

      const { data: entitlement } = await supabase
        .from('entitlements')
        .select('status')
        .eq('email', data.session.user.email ?? '')
        .eq('status', 'active')
        .maybeSingle()

      if (entitlement) {
        await supabase.from('profiles').update({ plan: 'premium' }).eq('id', data.session.user.id)
      }

      navigate('/onboarding', { replace: true })
    }

    void run()
  }, [navigate])

  return <div className="grid min-h-screen place-items-center text-sm text-[#9CA3AF]">Finalizando autenticação...</div>
}
