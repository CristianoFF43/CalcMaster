import { Card } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { useProfile } from '../../hooks/useProfile'

export function ProfilePage() {
  const { profile } = useProfile()
  return (
    <div className="grid gap-4 pb-8 md:grid-cols-2">
      <Card>
        <h1 className="text-2xl font-bold">Perfil</h1>
        <p className="mt-1 text-sm text-[#9CA3AF]">{profile?.email ?? 'Sem e-mail'}</p>
        <div className="mt-4 flex gap-2">
          <Badge tone={profile?.plan === 'premium' ? 'premium' : 'neutral'}>{profile?.plan ?? 'free'}</Badge>
          <Badge tone="warning">{profile?.streak_current ?? 0} dias de streak</Badge>
        </div>
      </Card>

      <Card>
        <p className="text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">Resumo</p>
        <p className="mt-2 text-sm">XP Total: {profile?.xp_total ?? 0}</p>
        <p className="text-sm">Nível: {profile?.level ?? 1}</p>
        <p className="text-sm">Streak máximo: {profile?.streak_max ?? 0}</p>
      </Card>
    </div>
  )
}
