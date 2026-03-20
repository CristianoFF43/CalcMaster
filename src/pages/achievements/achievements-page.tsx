import { useState } from 'react'
import { AchievementUnlockModal } from '../../components/gamification/achievement-unlock-modal'
import { Badge } from '../../components/ui/badge'
import { Button } from '../../components/ui/button'
import { Card } from '../../components/ui/card'
import { achievementSeeds } from '../../constants/achievements'

export function AchievementsPage() {
  const [open, setOpen] = useState(false)
  const [lastUnlock, setLastUnlock] = useState(achievementSeeds[0])
  const unlockedSet = new Set(['A01', 'A02', 'A06'])

  return (
    <div className="space-y-4 pb-8">
      <Card className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Conquistas</h1>
          <p className="text-sm text-[#9CA3AF]">Coleção inicial com 12 conquistas do MVP.</p>
        </div>
        <Button
          onClick={() => {
            setLastUnlock(achievementSeeds[2])
            setOpen(true)
          }}
        >
          Simular desbloqueio
        </Button>
      </Card>

      <div className="grid gap-3 md:grid-cols-2">
        {achievementSeeds.map((item) => {
          const unlocked = unlockedSet.has(item.id)
          return (
            <Card key={item.id} className={`${unlocked ? '' : 'opacity-60'}`}>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">{item.title}</h2>
                <Badge tone={unlocked ? 'success' : 'neutral'}>{unlocked ? 'Desbloqueada' : 'Bloqueada'}</Badge>
              </div>
              <p className="mt-1 text-sm text-[#9CA3AF]">{item.description}</p>
            </Card>
          )
        })}
      </div>

      <AchievementUnlockModal
        open={open}
        title={lastUnlock.title}
        description={lastUnlock.description}
        onClose={() => setOpen(false)}
      />
    </div>
  )
}
