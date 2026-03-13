import { cn } from '@/lib/utils'

type CardProps = {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white border border-border rounded-sm',
        hover && 'transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5',
        className
      )}
    >
      {children}
    </div>
  )
}
