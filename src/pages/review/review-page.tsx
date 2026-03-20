import { useState } from 'react'
import { Button } from '../../components/ui/button'
import { Card } from '../../components/ui/card'
import { Input } from '../../components/ui/input'
import { calculateNextReview } from '../../lib/spaced-rep'

const prompts = [
  { text: '98 × 11', answer: '1078' },
  { text: '95²', answer: '9025' },
  { text: '102 × 98', answer: '9996' },
]

export function ReviewPage() {
  const [idx, setIdx] = useState(0)
  const [input, setInput] = useState('')
  const [hits, setHits] = useState(0)
  const [done, setDone] = useState(false)
  const current = prompts[idx]

  const submit = () => {
    const ok = input.trim() === current.answer
    if (ok) setHits((value) => value + 1)
    setInput('')
    if (idx === prompts.length - 1) {
      setDone(true)
      return
    }
    setIdx((value) => value + 1)
  }

  const accuracy = done ? Math.round((hits / prompts.length) * 100) : 0
  const next = calculateNextReview({
    accuracy,
    currentInterval: 3,
    easeFactor: 2.5,
    repetitions: 1,
  })

  return (
    <div className="space-y-4 pb-8">
      <Card>
        <h1 className="text-2xl font-bold">Spaced Repetition</h1>
        <p className="mt-1 text-sm text-[#9CA3AF]">Sessão automática para técnicas com revisão vencida.</p>
      </Card>

      <Card className="max-w-xl">
        {!done ? (
          <>
            <p className="text-sm text-[#9CA3AF]">
              Questão {idx + 1} de {prompts.length}
            </p>
            <h2 className="mt-2 text-3xl font-bold">{current.text}</h2>
            <div className="mt-4 flex gap-2">
              <Input value={input} onChange={(event) => setInput(event.target.value)} />
              <Button onClick={submit}>Responder</Button>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold">Sessão concluída</h2>
            <p className="mt-2 text-sm text-[#9CA3AF]">Acurácia: {accuracy}%</p>
            <p className="text-sm text-[#9CA3AF]">Próximo intervalo: {next.nextInterval} dia(s)</p>
            <p className="text-sm text-[#10B981]">+25 XP por revisão completa</p>
          </>
        )}
      </Card>
    </div>
  )
}
