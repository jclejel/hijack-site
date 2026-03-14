import { cn } from '@/lib/utils'
import { forwardRef } from 'react'

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={id} className="block text-sm font-semibold text-[#1c1410]">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={id}
          className={cn(
            'w-full px-4 py-3 text-base bg-surface border rounded-sm text-[#1c1410] placeholder:text-[#a09080] transition-colors resize-none',
            'focus:outline-none focus:ring-2 focus:ring-[#1c1410] focus:ring-offset-1 focus:bg-white',
            error ? 'border-accent-alert' : 'border-border hover:border-[#c4b9ae]',
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-accent-alert">{error}</p>}
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'
