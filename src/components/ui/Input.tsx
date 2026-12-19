import React from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-premium-ink mb-1.5">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={cn(
          'block w-full rounded-xl border bg-white px-4 py-3 text-premium-ink placeholder:text-premium-muted transition-all',
          error
            ? 'border-red-500 focus:ring-2 focus:ring-red-500 focus:border-transparent'
            : 'border-premium-line focus:ring-2 focus:ring-brand-500 focus:border-transparent',
          className,
        )}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  ),
)
Input.displayName = 'Input'
