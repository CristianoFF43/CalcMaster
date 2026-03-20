import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useParams } from 'react-router-dom'
import { Button } from '../../components/ui/button'
import { Card } from '../../components/ui/card'
import { Input } from '../../components/ui/input'
import { stageMeta } from '../../constants/curriculum'
import { applyLessonXp } from '../../lib/gamification'

type AttemptState = 'idle' | 'correct' | 'error'

const sample = [
  {
    prompt: '47 × 11 = ?',
    answer: '517',
    hint: 'Some os dígitos do meio: 4 + 7 = 11.',
    explanation: '47 × 11 = 4 (4+7) 7 => 517',
  },
  {
    prompt: '85 × 11 = ?',
    answer: '935',
    hint: '8 + 5 = 13 no centro.',
    explanation: '85 × 11 = 8 (8+5) 5 => 935',
  },
]

export function LessonPage() {
  const { lessonId } = useParams()
  const [stage, setStage] = useState<1 | 2 | 3 | 4 | 5>(1)
  const [index, setIndex] = useState(0)
  const [input, setInput] = useState('')
  const [attempt, setAttempt] = useState<AttemptState>('idle')
  const [showHint, setShowHint] = useState(false)
  const [floatingXp, setFloatingXp] = useState<number | null>(null)
  const current = sample[index]

  const stageInfo = stageMeta.find((item) => item.id === stage)
  const stageLabel = useMemo(() => `${stageInfo?.name ?? 'Estágio'} • Gate ${stageInfo?.gate ?? '—'}`, [stageInfo])

  const onCheck = () => {
    const ok = input.trim() === current.answer
    if (ok) {
      setAttempt('correct')
      const xp = applyLessonXp({ perfectScore: true, streak: 3, includeStreakBonus: true })
      setFloatingXp(xp)
      window.setTimeout(() => setFloatingXp(null), 700)
      if (index < sample.length - 1) {
        setTimeout(() => {
          setIndex((value) => value + 1)
          setInput('')
          setAttempt('idle')
        }, 450)
      }
      return
    }
    setAttempt('error')
    setTimeout(() => setAttempt('idle'), 300)
  }

  return (
    <div className="space-y-4 pb-8">
      <Card>
        <p className="text-xs uppercase tracking-[0.16em] text-violet-300">Micro-lição</p>
        <h1 className="mt-2 text-2xl font-bold">{lessonId ?? 'Trachtenberg ×11'}</h1>
        <p className="mt-1 text-sm text-[#9CA3AF]">{stageLabel}</p>
      </Card>

      <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          className={`glass p-5 ${attempt === 'error' ? 'border border-[#EF4444]' : ''}`}
          animate={
            attempt === 'error'
              ? { x: [0, -10, 10, -6, 6, 0] }
              : attempt === 'correct'
                ? { scale: [1, 1.04, 1], boxShadow: ['0 0 0 rgba(16,185,129,0)', '0 0 0 8px rgba(16,185,129,0.25)', '0 0 0 rgba(16,185,129,0)'] }
                : undefined
          }
          transition={{ duration: attempt === 'error' ? 0.28 : 0.38 }}
        >
          <p className="text-sm text-[#9CA3AF]">Exercício {index + 1}</p>
          <h2 className="mt-2 text-3xl font-bold">{current.prompt}</h2>
          <div className="mt-4 flex gap-2">
            <Input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Digite sua resposta" />
            <Button onClick={onCheck}>Validar</Button>
          </div>
          {showHint ? <p className="mt-3 text-sm text-[#F59E0B]">Hint: {current.hint}</p> : null}
          <p className="mt-3 text-sm text-[#9CA3AF]">{current.explanation}</p>
          {floatingXp ? (
            <motion.p
              className="mt-2 text-sm font-semibold text-[#10B981]"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: -18, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              +{floatingXp} XP
            </motion.p>
          ) : null}
        </motion.div>

        <Card>
          <h3 className="text-base font-semibold">Estágios</h3>
          <div className="mt-3 space-y-2">
            {stageMeta.map((item) => (
              <button
                key={item.id}
                className={`w-full rounded-xl border px-3 py-2 text-left text-sm transition ${stage === item.id ? 'border-[#7C3AED] bg-[#7C3AED]/20' : 'border-white/10 bg-white/5'}`}
                onClick={() => setStage(item.id as 1 | 2 | 3 | 4 | 5)}
              >
                {item.id}. {item.name}
              </button>
            ))}
          </div>
          <Button variant="ghost" className="mt-4 w-full" onClick={() => setShowHint((value) => !value)}>
            {showHint ? 'Ocultar hint' : 'Mostrar hint (-5 XP)'}
          </Button>
        </Card>
      </div>
    </div>
  )
}
