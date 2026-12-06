import { cn } from '../../lib/utils'
import type { ProjectStatus } from '../../config/site'
import { STATUS_LABEL } from '../../config/site'

const styles: Record<ProjectStatus, string> = {
  live: 'text-ice border-ice/30 bg-ice/10',
  prototype: 'text-gold border-gold/30 bg-gold/10',
  experimental: 'text-platinum border-white/20 bg-white/5',
  concept: 'text-platinum/70 border-white/[0.12] bg-white/[0.03]',
}

export function StatusPill({
  status,
  className,
}: {
  status: ProjectStatus
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em]',
        styles[status],
        className,
      )}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
      </span>
      {STATUS_LABEL[status]}
    </span>
  )
}
