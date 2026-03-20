import { AnimatePresence, motion } from 'framer-motion'

type Props = {
  open: boolean
  level: number
}

export function LevelUpOverlay({ open, level }: Props) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-[#0A0A0F]/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div className="text-center" initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.25 }}>
            <p className="text-sm uppercase tracking-[0.2em] text-[#10B981]">Level up</p>
            <h2 className="mt-1 text-5xl font-bold">Nível {level}</h2>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
