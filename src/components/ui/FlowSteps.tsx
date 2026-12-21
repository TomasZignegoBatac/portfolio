import { cn } from '@/lib/cn'

interface FlowStepsProps {
  steps: { title: string; caption: string; tag?: string; highlight?: boolean }[]
  highlightLabel: string
}

/** Pasos numerados de un flujo; los resaltados marcan la parte propia. */
export function FlowSteps({ steps, highlightLabel }: FlowStepsProps) {
  return (
    <ol className="border-border rounded-xl border p-5">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1
        return (
          <li key={step.title} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span
                aria-hidden
                className={cn(
                  'flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium',
                  step.highlight
                    ? 'border-accent bg-accent text-accent-fg'
                    : 'border-border text-fg-muted',
                )}
              >
                {index + 1}
              </span>
              {!isLast && <span aria-hidden className="bg-border my-1 w-px flex-1" />}
            </div>

            <div className={cn('min-w-0 flex-1', !isLast && 'pb-4')}>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p className="text-sm font-medium">{step.title}</p>
                {step.tag && (
                  <span className="bg-bg-subtle text-fg-muted rounded-full px-2 py-0.5 text-[11px]">
                    {step.tag}
                  </span>
                )}
                {step.highlight && (
                  <span className="text-accent text-[11px] font-semibold tracking-wide uppercase">
                    {highlightLabel}
                  </span>
                )}
              </div>
              <p className="text-fg-muted mt-1 text-xs leading-relaxed">{step.caption}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
