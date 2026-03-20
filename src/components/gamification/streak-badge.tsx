import { motion } from 'framer-motion'

type Props = {
  streak: number
  multiplier: number
}

export function StreakBadge({ streak, multiplier }: Props) {
  return (
    <div className="glass flex items-center justify-between p-4">
      <div>
        <p className="text-xs text-[#9CA3AF]">Streak atual</p>
        <p className="text-lg font-bold">{streak} dias</p>
      </div>
      <div className="flex items-center gap-3">
        <motion.div
          className="text-2xl"
          animate={{ scale: [1, 1.12, 1], rotate: [-3, 3, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.2 }}
        >
          🔥
        </motion.div>
        <span className="rounded-full bg-[#F59E0B]/20 px-3 py-1 text-xs text-[#F59E0B]">x{multiplier}</span>
      </div>
    </div>
  )
}
