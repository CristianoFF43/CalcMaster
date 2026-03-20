import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/ui/button'
import { Card } from '../../components/ui/card'
import { Input } from '../../components/ui/input'
import { useAuth } from '../../hooks/useAuth'
import { isSupabaseConfigured } from '../../lib/supabase'

export function LoginPage() {
  const { signInWithMagicLink } = useAuth()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setStatus('')
    try {
      await signInWithMagicLink(email)
      setStatus('Magic Link enviado. Verifique seu e-mail.')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Falha ao enviar Magic Link.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto grid min-h-screen w-full max-w-md place-items-center px-4">
      <Card className="w-full p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-violet-300">CalcMaster</p>
        <h1 className="mt-2 text-3xl font-bold">Entrar com Magic Link</h1>
        <p className="mt-2 text-sm text-[#9CA3AF]">Acesse sem senha. Um link será enviado para seu e-mail.</p>

        <form className="mt-5 space-y-3" onSubmit={onSubmit}>
          <Input
            type="email"
            required
            placeholder="voce@email.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Button className="w-full" disabled={loading || !isSupabaseConfigured}>
            {loading ? 'Enviando...' : 'Enviar Magic Link'}
          </Button>
        </form>

        {!isSupabaseConfigured ? (
          <p className="mt-3 text-sm text-amber-300">Configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.</p>
        ) : null}

        {status ? <p className="mt-3 text-sm text-[#9CA3AF]">{status}</p> : null}
        <Link to="/paywall" className="mt-5 block text-sm text-violet-300 underline-offset-2 hover:underline">
          Ver premium
        </Link>
      </Card>
    </div>
  )
}
