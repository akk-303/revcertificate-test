import React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'outline'
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', asChild, ...props }, ref) => {
    const Comp = asChild ? React.Fragment : 'button'
    const base = 'inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none'
    const variants: Record<string, string> = {
      primary: 'bg-brand-600 text-white hover:bg-brand-700 active:scale-95 shadow-sm shadow-brand-600/20',
      ghost: 'bg-white text-premium-ink border border-premium-line hover:bg-premium-dark/5 active:scale-95',
      outline: 'border border-premium-line text-premium-ink bg-transparent hover:bg-premium-dark/5 active:scale-95',
    }
    return (
      <Comp
        ref={ref}
        className={cn(base, variants[variant], className)}
        {...props}
      />
    )
  },
)

Button.displayName = 'Button'
export default Button
