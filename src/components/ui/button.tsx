import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

type Variant = 'primary' | 'ghost' | 'success' | 'danger'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
}

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-[#7C3AED] to-violet-500 text-white shadow-[0_12px_30px_-12px_rgba(124,58,237,0.8)] hover:brightness-110',
  ghost: 'bg-transparent border border-white/10 text-white hover:bg-white/5',
  success: 'bg-[#10B981] text-slate-950 hover:brightness-105',
  danger: 'bg-[#EF4444] text-white hover:brightness-105',
}

export function Button({ className, variant = 'primary', ...props }: Props) {
  return (
    <button
      className={cn(
        'h-11 rounded-xl px-4 text-sm font-semibold transition-all duration-200 disabled:opacity-50',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
