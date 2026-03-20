import { useEffect, useMemo, useState } from 'react'
import { Card } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'

type ChallengeState = 'idle' | 'running' | 'finished'

function makePrompt() {
  const a = Math.ceil(Math.random() * 89 + 10)
  const b = Math.ceil(Math.random() * 9 + 1)
  return { text: `${a} × ${b}`, answer: String(a * b) }
}

export function ChallengePage() {
  const [state, setState] = useState<ChallengeState>('idle')
  const [timeLeft, setTimeLeft] = useState(60)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState<number>(() => Number(localStorage.getItem('cm_best_speed') ?? 0))
  const [prompt, setPrompt] = useState(makePrompt)
  const [input, setInput] = useState('')

  useEffect(() => {
    if (state !== 'running') return
    if (timeLeft <= 0) {
      setState('finished')
      const nextBest = Math.max(best, score)
      setBest(nextBest)
      localStorage.setItem('cm_best_speed', String(nextBest))
      return
    }
    const timer = window.setTimeout(() => setTimeLeft((value) => value - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [best, score, state, timeLeft])

  const personalRecord = useMemo(() => score > 0 && score >= best, [best, score])

  const check = () => {
    if (state !== 'running') return
    if (input.trim() === prompt.answer) setScore((value) => value + 1)
    setInput('')
    setPrompt(makePrompt())
  }

  return (
    <div className="space-y-4 pb-8">
      <Card>
        <h1 className="text-2xl font-bold">Speed Challenge (Opcional)</h1>
        <p className="mt-1 text-sm text-[#9CA3AF]">Resolva o máximo possível em 60 segundos.</p>
      </Card>

      <Card className="text-center">
        <p className="text-sm text-[#9CA3AF]">Tempo restante</p>
        <p className="mt-1 text-5xl font-bold">{timeLeft}s</p>
        <p className="mt-2 text-lg">Pontuação: {score}</p>
        <p className="text-sm text-[#9CA3AF]">Personal best: {best}</p>

        {state === 'running' ? (
          <div className="mx-auto mt-6 max-w-xs space-y-3">
            <p className="text-3xl font-bold">{prompt.text}</p>
            <Input value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && check()} />
            <Button className="w-full" onClick={check}>
              Validar
            </Button>
          </div>
        ) : (
          <Button
            className="mt-5"
            onClick={() => {
              setState('running')
              setScore(0)
              setTimeLeft(60)
              setPrompt(makePrompt())
              setInput('')
            }}
          >
            {state === 'finished' ? 'Jogar novamente' : 'Iniciar'}
          </Button>
        )}

        {state === 'finished' ? (
          <p className={`mt-4 text-sm ${personalRecord ? 'text-[#10B981]' : 'text-[#9CA3AF]'}`}>
            {personalRecord ? 'Novo recorde pessoal! +20 XP bônus' : 'Desafio concluído. Continue treinando.'}
          </p>
        ) : null}
      </Card>
    </div>
  )
}
