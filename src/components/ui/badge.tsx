import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

type Props = HTMLAttributes<HTMLSpanElement> & {
  tone?: 'neutral' | 'success' | 'warning' | 'premium'
}

const tones: Record<NonNullable<Props['tone']>, string> = {
  neutral: 'bg-white/10 text-white',
  success: 'bg-[#10B981]/20 text-[#10B981]',
  warning: 'bg-[#F59E0B]/20 text-[#F59E0B]',
  premium: 'bg-[#7C3AED]/25 text-violet-200',
}

export function Badge({ className, tone = 'neutral', ...props }: Props) {
  return (
    <span className={cn('inline-flex rounded-full px-3 py-1 text-xs font-medium', tones[tone], className)} {...props} />
  )
}
