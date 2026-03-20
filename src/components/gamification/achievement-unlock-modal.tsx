import { AnimatePresence, motion } from 'framer-motion'
import { Button } from '../ui/button'

type Props = {
  open: boolean
  title: string
  description: string
  onClose: () => void
}

export function AchievementUnlockModal({ open, title, description, onClose }: Props) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="glass relative w-full max-w-md overflow-hidden p-6 text-center"
            initial={{ y: 40, opacity: 0, scale: 0.94 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0 }}
          >
            {Array.from({ length: 20 }).map((_, idx) => (
              <motion.span
                key={idx}
                className="absolute h-1.5 w-1.5 rounded-full bg-[#10B981]"
                style={{ left: `${(idx * 5) % 100}%`, top: `${(idx * 9) % 100}%` }}
                animate={{ y: [0, -24, 0], opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, delay: idx * 0.03 }}
              />
            ))}
            <p className="mb-2 text-xs uppercase tracking-[0.18em] text-[#10B981]">Conquista desbloqueada</p>
            <h3 className="text-2xl font-bold">{title}</h3>
            <p className="mt-2 text-sm text-[#9CA3AF]">{description}</p>
            <Button className="mt-5 w-full" onClick={onClose}>
              Continuar
            </Button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
