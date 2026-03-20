import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'
import type { Module, ProgressStatus } from '../../types/domain'

type SkillNode = Module & { progress_status: ProgressStatus }

const tone: Record<ProgressStatus, string> = {
  locked: 'bg-zinc-700 text-zinc-200',
  available: 'bg-[#7C3AED] text-white',
  in_progress: 'bg-[#7C3AED] text-white shadow-[0_0_0_8px_rgba(124,58,237,0.2)]',
  completed: 'bg-amber-400 text-slate-950',
  mastered: 'bg-amber-300 text-slate-950',
}

type Props = {
  modules: SkillNode[]
  onOpenModule: (id: string) => void
}

export function SkillTreeMap({ modules, onOpenModule }: Props) {
  return (
    <div className="glass animated-grid overflow-x-auto p-6">
      <div className="relative mx-auto min-h-[420px] min-w-[700px]">
        <svg className="absolute inset-0 h-full w-full opacity-60">
          {modules.map((item, idx) => {
            if (idx === modules.length - 1) return null
            const x1 = 80 + (idx % 4) * 160
            const y1 = 80 + Math.floor(idx / 4) * 120
            const x2 = 80 + ((idx + 1) % 4) * 160
            const y2 = 80 + Math.floor((idx + 1) / 4) * 120
            return <line key={item.id} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.2)" strokeWidth={2} />
          })}
        </svg>

        {modules.map((module, idx) => {
          const x = 50 + (idx % 4) * 160
          const y = 50 + Math.floor(idx / 4) * 120

          return (
            <motion.button
              key={module.id}
              className={cn(
                'absolute h-16 w-16 rounded-full border border-white/20 text-xs font-bold transition hover:scale-105',
                tone[module.progress_status],
              )}
              style={{ left: x, top: y }}
              animate={module.progress_status === 'in_progress' ? { scale: [1, 1.08, 1] } : undefined}
              transition={{ duration: 1.1, repeat: Number.POSITIVE_INFINITY }}
              onClick={() => onOpenModule(module.id)}
            >
              {module.order_index}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
