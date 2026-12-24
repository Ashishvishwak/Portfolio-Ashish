import { cn } from '../lib/utils'

export default function BrandLogo({ className = 'h-9 w-auto', animated = false }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('group/logo overflow-visible', className)}
      aria-hidden="true"
    >
      <g fill="currentColor">
        <polygon
          points="38,16 47,16 77,84 68,84"
          className={cn(
            'origin-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/logo:scale-y-105',
            animated && 'animate-pulse'
          )}
        />
        <polygon
          points="44,30 50,38 26,84 17,84"
          className="origin-bottom-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/logo:-translate-x-0.5 group-hover/logo:translate-y-0.5"
        />
        <polygon
          points="55,51 71,29 80,29 60,57"
          className="origin-bottom-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/logo:translate-x-0.5 group-hover/logo:-translate-y-0.5"
        />
      </g>
    </svg>
  )
}
