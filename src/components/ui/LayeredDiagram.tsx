import { cn } from '@/lib/cn'

interface LayeredDiagramProps {
  layers: { label: string; nodes: { title: string; highlight?: boolean }[] }[]
  highlightLabel: string
}

/** Arquitectura por capas: cada fila agrupa componentes del mismo tipo. */
export function LayeredDiagram({ layers, highlightLabel }: LayeredDiagramProps) {
  return (
    <div className="border-border divide-border divide-y rounded-xl border px-5">
      {layers.map((layer) => (
        <div key={layer.label} className="py-4">
          <p className="text-fg-muted mb-2 text-[11px] font-medium tracking-wide uppercase">
            {layer.label}
          </p>
          <ul className="flex flex-wrap gap-2">
            {layer.nodes.map((node) => (
              <li
                key={node.title}
                className={cn(
                  'rounded-lg border px-3 py-1.5 text-sm',
                  node.highlight
                    ? 'border-accent bg-accent/10 font-medium'
                    : 'border-border text-fg-muted',
                )}
              >
                {node.title}
                {node.highlight && (
                  <span className="text-accent ml-2 text-[11px] font-semibold tracking-wide uppercase">
                    {highlightLabel}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
