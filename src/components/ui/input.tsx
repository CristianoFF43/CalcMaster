import type { InputHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'h-11 w-full rounded-xl border border-white/10 bg-[#0E0E15] px-3 text-sm text-white outline-none transition focus:border-[#7C3AED]',
        className,
      )}
      {...props}
    />
  )
}
