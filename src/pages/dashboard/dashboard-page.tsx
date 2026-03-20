import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Badge } from '../../components/ui/badge'
import { XpBar } from '../../components/gamification/xp-bar'
import { StreakBadge } from '../../components/gamification/streak-badge'
import { useProfile } from '../../hooks/useProfile'
import { calculateLevel, getStreakMultiplier } from '../../lib/gamification'

export function DashboardPage() {
  const { profile } = useProfile()
  const xpTotal = profile?.xp_total ?? 0
  const current = calculateLevel(xpTotal)
  const streak = profile?.streak_current ?? 0
  const multiplier = getStreakMultiplier(streak)
  const nextGoal = [200, 500, 1000, 2000, 4000, 8000, 15000].find((value) => value > xpTotal) ?? xpTotal
  const progress = nextGoal === xpTotal ? 100 : ((xpTotal - current.xp) / (nextGoal - current.xp)) * 100

  return (
    <div className="grid gap-4 pb-8 md:grid-cols-2">
      <XpBar progress={progress} xpTotal={xpTotal} title={`Nível ${current.level} • ${current.title}`} />
      <StreakBadge streak={streak} multiplier={multiplier} />

      <Card>
        <p className="text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">Continue de onde parou</p>
        <h2 className="mt-2 text-xl font-bold">Trachtenberg ×11 — Prática Guiada</h2>
        <p className="mt-1 text-sm text-[#9CA3AF]">Foco do dia: precisão em 2 dígitos com carry.</p>
        <div className="mt-4 flex gap-2">
          <Link className="flex-1" to="/lesson/trachtenberg-11-stage-2">
            <Button className="w-full">Continuar lição</Button>
          </Link>
          <Link to="/challenge">
            <Button variant="ghost">Speed</Button>
          </Link>
        </div>
      </Card>

      <Card>
        <p className="text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">Revisões pendentes</p>
        <h2 className="mt-2 text-xl font-bold">2 técnicas vencidas hoje</h2>
        <p className="mt-1 text-sm text-[#9CA3AF]">Sessão automática de até 10 exercícios mistos.</p>
        <div className="mt-4 flex items-center justify-between">
          <Badge tone="warning">next_review_at ≤ hoje</Badge>
          <Link to="/review">
            <Button variant="ghost">Iniciar revisão</Button>
          </Link>
        </div>
      </Card>

      <Card className="md:col-span-2">
        <p className="text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">Meta diária</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm">Complete 1 lição, mantenha streak e ganhe bônus de consistência.</p>
          <Link to="/skill-tree">
            <Button>Abrir skill tree</Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
