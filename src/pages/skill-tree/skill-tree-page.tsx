import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { SkillTreeMap } from '../../components/gamification/skill-tree-map'
import { Card } from '../../components/ui/card'
import { useProgress } from '../../hooks/useProgress'
import { phases } from '../../constants/curriculum'
import { useProfile } from '../../hooks/useProfile'
import type { Module, ProgressStatus } from '../../types/domain'

type SkillNode = Module & { progress_status: ProgressStatus }

const fallback: SkillNode[] = Array.from({ length: 12 }).map((_, idx) => ({
  id: `local-${idx + 1}`,
  title: `Módulo ${idx + 1}`,
  description: null,
  phase: Math.floor(idx / 3) + 1,
  order_index: idx + 1,
  system: idx % 2 === 0 ? 'trachtenberg' : 'vedic',
  multiplier: null,
  is_free: idx < 5,
  is_published: true,
  xp_reward: 50,
  icon_url: null,
  progress_status:
    idx === 0 ? 'completed' : idx === 1 ? 'in_progress' : idx < 5 ? 'available' : 'locked',
}))

export function SkillTreePage() {
  const navigate = useNavigate()
  const { modules } = useProgress()
  const { profile } = useProfile()
  const nodes: SkillNode[] = modules.length ? modules : fallback

  const byPhase = useMemo(
    () =>
      phases.map((phase) => ({
        phase,
        count: nodes.filter((module) => module.phase === phase.id).length,
      })),
    [nodes],
  )

  return (
    <div className="space-y-4 pb-8">
      <Card>
        <h1 className="text-2xl font-bold">Skill Tree</h1>
        <p className="mt-1 text-sm text-[#9CA3AF]">Mapa de técnicas em estilo constelação com status em tempo real.</p>
      </Card>

      <SkillTreeMap
        modules={nodes}
        onOpenModule={(id) => {
          const selected = nodes.find((node) => node.id === id)
          if (!selected) return
          if (!selected.is_free && profile?.plan !== 'premium') {
            navigate('/paywall')
            return
          }
          navigate(`/lesson/${id}`)
        }}
      />

      <div className="grid gap-3 md:grid-cols-4">
        {byPhase.map((item) => (
          <Card key={item.phase.id}>
            <p className="text-xs text-[#9CA3AF]">{item.phase.title}</p>
            <p className="mt-1 text-xl font-bold">{item.count} módulos</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
