import { useState } from 'react'
import { Card } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { supabase } from '../../lib/supabase'

const tabs = ['Usuários', 'Conteúdo', 'Conquistas', 'Métricas', 'Audit Log'] as const

export function AdminPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Usuários')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const resendMagicLink = async () => {
    if (!supabase) return
    const { error } = await supabase.functions.invoke('send-magic-link', {
      body: { email },
    })
    setStatus(error ? `Erro: ${error.message}` : 'Magic link reenviado.')
  }

  return (
    <div className="space-y-4 pb-8">
      <Card>
        <h1 className="text-2xl font-bold">Painel Admin</h1>
        <p className="mt-1 text-sm text-[#9CA3AF]">Gestão operacional, conteúdo, métricas e logs.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tabs.map((item) => (
            <button
              key={item}
              className={`rounded-xl border px-3 py-2 text-sm ${tab === item ? 'border-[#7C3AED] bg-[#7C3AED]/20' : 'border-white/10 bg-white/5'}`}
              onClick={() => setTab(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </Card>

      {tab === 'Usuários' ? (
        <Card className="space-y-3">
          <h2 className="text-lg font-semibold">Gestão de usuários</h2>
          <p className="text-sm text-[#9CA3AF]">Listagem e alteração de plano devem usar endpoints admin com JWT de role `admin`.</p>
          <div className="flex flex-col gap-2 md:flex-row">
            <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="email para reenviar magic link" />
            <Button onClick={resendMagicLink}>Reenviar Magic Link</Button>
          </div>
          {status ? <p className="text-sm text-[#9CA3AF]">{status}</p> : null}
        </Card>
      ) : null}

      {tab === 'Conteúdo' ? (
        <Card>
          <h2 className="text-lg font-semibold">CRUD Módulos/Lições/Exercícios</h2>
          <p className="mt-1 text-sm text-[#9CA3AF]">Estrutura pronta para conectar formulários aos inserts/updates no Supabase.</p>
        </Card>
      ) : null}

      {tab === 'Conquistas' ? (
        <Card>
          <h2 className="text-lg font-semibold">Catálogo de Conquistas</h2>
          <p className="mt-1 text-sm text-[#9CA3AF]">Ative/desative conquistas sem exclusão física.</p>
        </Card>
      ) : null}

      {tab === 'Métricas' ? (
        <Card className="grid gap-3 md:grid-cols-3">
          <div className="glass p-4"><p className="text-xs text-[#9CA3AF]">DAU</p><p className="text-2xl font-bold">128</p></div>
          <div className="glass p-4"><p className="text-xs text-[#9CA3AF]">Retenção D7</p><p className="text-2xl font-bold">36%</p></div>
          <div className="glass p-4"><p className="text-xs text-[#9CA3AF]">Conversão</p><p className="text-2xl font-bold">5.4%</p></div>
        </Card>
      ) : null}

      {tab === 'Audit Log' ? (
        <Card>
          <h2 className="text-lg font-semibold">Audit Logs</h2>
          <p className="mt-1 text-sm text-[#9CA3AF]">Ações admin devem ser registradas na tabela `audit_logs`.</p>
        </Card>
      ) : null}
    </div>
  )
}
