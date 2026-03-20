import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '../../components/ui/button'
import { Card } from '../../components/ui/card'

const slides = [
  {
    title: 'Calcule mais rápido que uma calculadora',
    text: 'Aprenda Trachtenberg + Matemática Védica em sessões curtas de 5 a 10 minutos.',
  },
  {
    title: 'Micro-lições com feedback por passo',
    text: 'Você treina com correção imediata e sem frustração, com gates progressivos de acurácia.',
  },
  {
    title: 'Streak, XP, conquistas e skill tree',
    text: 'Progresso visual diário para construir domínio real em 21 dias.',
  },
  {
    title: 'Escolha sempre a técnica mais rápida',
    text: 'Nos desafios mistos, o app ensina quando usar Trachtenberg ou Védica.',
  },
]

export function OnboardingPage() {
  const [index, setIndex] = useState(0)
  const navigate = useNavigate()
  const isLast = index === slides.length - 1

  return (
    <div className="mx-auto grid min-h-[75vh] max-w-3xl place-items-center">
      <Card className="w-full p-8">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-xs uppercase tracking-[0.18em] text-violet-300">Onboarding</p>
          <h1 className="mt-2 text-3xl font-bold">{slides[index].title}</h1>
          <p className="mt-3 text-[#9CA3AF]">{slides[index].text}</p>
        </motion.div>
        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2">
            {slides.map((_, dot) => (
              <span key={dot} className={`h-2 w-8 rounded-full ${dot === index ? 'bg-[#7C3AED]' : 'bg-white/15'}`} />
            ))}
          </div>
          <Button
            onClick={() => {
              if (isLast) {
                navigate('/dashboard')
                return
              }
              setIndex((value) => value + 1)
            }}
          >
            {isLast ? 'Começar primeira lição' : 'Próximo'}
          </Button>
        </div>
      </Card>
    </div>
  )
}
