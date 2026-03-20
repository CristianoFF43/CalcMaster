import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

type Props = {
  value: number
  className?: string
}

export function Progress({ value, className }: Props) {
  const width = Math.max(0, Math.min(100, value))
  return (
    <div className={cn('h-2 overflow-hidden rounded-full bg-white/10', className)}>
      <motion.div
        className="h-full bg-gradient-to-r from-[#7C3AED] to-violet-500"
        initial={{ width: 0 }}
        animate={{ width: `${width}%` }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      />
    </div>
  )
}
