import { cn } from '@/lib/utils'

type BadgeProps = {
  children: React.ReactNode
  variant?: 'cyber' | 'ai' | 'alert' | 'neutral' | 'outline'
  className?: string
}

const variants = {
  cyber: 'bg-accent-cyber/10 text-cyan-700 border border-accent-cyber/20',
  ai: 'bg-accent-ai/10 text-purple-700 border border-accent-ai/20',
  alert: 'bg-accent-alert/10 text-red-700 border border-accent-alert/20',
  neutral: 'bg-surface text-[#4a4f52] border border-border',
  outline: 'bg-transparent text-[#0f0f0f] border border-[#0f0f0f]',
}

export function Badge({ children, variant = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 text-xs font-semibold tracking-wide uppercase rounded-sm',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
