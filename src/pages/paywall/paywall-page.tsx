import { Card } from '../../components/ui/card'
import { Button } from '../../components/ui/button'

export function PaywallPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 pb-8">
      <Card>
        <p className="text-xs uppercase tracking-[0.2em] text-violet-300">Premium</p>
        <h1 className="mt-2 text-3xl font-bold">Desbloqueie as 4 fases completas</h1>
        <p className="mt-2 text-[#9CA3AF]">Acesso total a 24 módulos, speed challenges completos e histórico detalhado.</p>
      </Card>
      <Card className="grid gap-2 text-sm text-[#9CA3AF]">
        <p>• Fases 2, 3 e 4 liberadas</p>
        <p>• Streak freeze configurável</p>
        <p>• Sem limite de sessão</p>
        <p>• Evolução completa com métricas detalhadas</p>
      </Card>
      <a href="https://checkout.exemplo.com" target="_blank" rel="noreferrer">
        <Button className="w-full">Fazer upgrade (checkout externo)</Button>
      </a>
    </div>
  )
}
