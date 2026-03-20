import { motion } from 'framer-motion'
import { Progress } from '../ui/progress'
import { formatNumber } from '../../lib/utils'

type Props = {
  progress: number
  xpTotal: number
  title: string
  floatingXp?: number | null
}

export function XpBar({ progress, xpTotal, title, floatingXp }: Props) {
  return (
    <div className="glass p-4">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <p className="text-xs text-[#9CA3AF]">XP Total</p>
          <p className="text-lg font-bold">{formatNumber(xpTotal)}</p>
        </div>
        <span className="rounded-full bg-[#7C3AED]/20 px-3 py-1 text-xs text-violet-200">{title}</span>
      </div>
      <Progress value={progress} />
      {floatingXp ? (
        <motion.div
          className="pointer-events-none mt-2 text-right text-sm font-semibold text-[#10B981]"
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: -16, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          +{floatingXp} XP
        </motion.div>
      ) : null}
    </div>
  )
}
