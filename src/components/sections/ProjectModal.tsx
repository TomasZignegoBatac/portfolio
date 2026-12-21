import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react'
import { ChevronDown, X } from 'lucide-react'
import { RequestTerminal } from '@/components/ui/RequestTerminal'
import { CompilerTerminal } from '@/components/ui/CompilerTerminal'
import { ArchitectureDiagram } from '@/components/ui/ArchitectureDiagram'
import { LayeredDiagram } from '@/components/ui/LayeredDiagram'
import { FlowSteps } from '@/components/ui/FlowSteps'
import { useLanguage } from '@/hooks/useLanguage'
import { cn } from '@/lib/cn'
import { localize } from '@/lib/localize'
import type { Project } from '@/data/projects'
import type { LocalizedText } from '@/types/content'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

const METRIC_COLUMNS: Record<number, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-4',
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-accent text-xs font-semibold tracking-wide uppercase">{title}</dt>
      <dd className="mt-2">{children}</dd>
    </div>
  )
}

function Paragraph({ children }: { children: ReactNode }) {
  return <p className="text-fg-muted text-sm leading-relaxed">{children}</p>
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="text-fg-muted text-sm leading-relaxed">
          · {item}
        </li>
      ))}
    </ul>
  )
}

function Chips({ items, outlined = false }: { items: string[]; outlined?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            'text-fg-muted rounded-full px-3 py-1 text-xs',
            outlined ? 'border-border border' : 'bg-bg-subtle',
          )}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { locale, t } = useLanguage()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project) {
      dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [project])

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      dialogRef.current?.close()
    }
  }

  const translate = (texts: LocalizedText[]) => texts.map((text) => text[locale])
  const details = project?.details

  return (
    // El cierre con Escape ya lo maneja el navegador de forma nativa en <dialog>;
    // este onClick solo agrega "click afuera para cerrar" (patrón estándar de MDN).
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      className="bg-bg text-fg m-auto w-full max-w-3xl rounded-2xl p-0 backdrop:bg-black/60"
    >
      {details && project && (
        <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              {project.context && (
                <p className="text-fg-muted text-xs">{project.context[locale]}</p>
              )}
              <h3 className="mt-1 text-2xl font-semibold text-balance">
                {project.title[locale]}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={t.projects.close}
              className="text-fg-muted hover:text-accent hover:bg-bg-subtle -m-2 shrink-0 rounded-md p-2 transition-colors"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          {project.metrics && (
            <div className="mt-6">
              <div
                className={cn('grid grid-cols-2 gap-3', METRIC_COLUMNS[project.metrics.length])}
              >
                {project.metrics.map((metric) => (
                  <div key={metric.label[locale]} className="border-border rounded-lg border p-3">
                    <p className="text-xl font-semibold tracking-tight">
                      {localize(metric.value, locale)}
                    </p>
                    <p className="text-fg-muted mt-0.5 text-xs leading-snug">
                      {metric.label[locale]}
                    </p>
                  </div>
                ))}
              </div>
              {project.metricsNote && (
                <p className="text-fg-muted mt-2 text-xs">{project.metricsNote[locale]}</p>
              )}
            </div>
          )}

          <dl className="mt-8 space-y-8">
            <Section title={t.projects.problem}>
              <Paragraph>{details.problem[locale]}</Paragraph>
            </Section>

            <Section title={t.projects.role}>
              <Paragraph>{details.role[locale]}</Paragraph>
              {details.contributions && (
                <div className="mt-3">
                  <BulletList items={translate(details.contributions)} />
                </div>
              )}
            </Section>

            <Section title={t.projects.architecture}>
              <Paragraph>{details.architecture[locale]}</Paragraph>
            </Section>

            {details.layeredDiagram && (
              <Section title={t.projects.diagramTitle}>
                <LayeredDiagram
                  highlightLabel={t.projects.mine}
                  layers={details.layeredDiagram.layers.map((layer) => ({
                    label: layer.label[locale],
                    nodes: layer.nodes.map((node) => ({
                      title: localize(node.title, locale),
                      highlight: node.highlight,
                    })),
                  }))}
                />
              </Section>
            )}

            {details.architectureDiagram && (
              <Section title={t.projects.diagramTitle}>
                <ArchitectureDiagram
                  highlightLabel={t.projects.mine}
                  hub={{
                    ...details.architectureDiagram.hub,
                    parts: details.architectureDiagram.hub.parts.map((part) =>
                      localize(part, locale),
                    ),
                  }}
                  connectorLabel={details.architectureDiagram.connectorLabel[locale]}
                  nodes={details.architectureDiagram.nodes.map((node) => ({
                    title: node.title,
                    caption: node.caption[locale],
                  }))}
                />
              </Section>
            )}

            {details.flow && (
              <Section title={details.flow.title[locale]}>
                <FlowSteps
                  highlightLabel={t.projects.mine}
                  steps={details.flow.steps.map((step) => ({
                    title: step.title[locale],
                    caption: step.caption[locale],
                    tag: step.tag && localize(step.tag, locale),
                    highlight: step.highlight,
                  }))}
                />
              </Section>
            )}

            {details.apiDemo && (
              <Section title={t.projects.demoTitle}>
                <RequestTerminal steps={details.apiDemo} runLabel={t.projects.runDemo} />
              </Section>
            )}

            {details.compilerDemo && (
              <Section title={t.projects.consoleDemoTitle}>
                <CompilerTerminal steps={details.compilerDemo} runLabel={t.projects.runDemo} />
              </Section>
            )}

            <Section title={t.projects.challenges}>
              <BulletList items={translate(details.challenges)} />
            </Section>

            <Section title={t.projects.decisions}>
              <BulletList items={translate(details.decisions)} />
            </Section>

            {details.cases && (
              <Section title={t.projects.cases}>
                <ul className="space-y-3">
                  {details.cases.map((item) => (
                    <li key={item.title[locale]} className="border-border rounded-lg border p-4">
                      <p className="text-sm font-medium">{item.title[locale]}</p>
                      <p className="text-fg-muted mt-1.5 text-sm leading-relaxed">
                        {item.story[locale]}
                      </p>
                      {item.lesson && (
                        <p className="mt-2 text-sm leading-relaxed">
                          <span className="text-accent font-medium">{t.projects.lesson}</span>{' '}
                          {item.lesson[locale]}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {details.stages && (
              <Section title={t.projects.stages}>
                <details className="group">
                  <summary className="hover:text-accent flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium transition-colors [&::-webkit-details-marker]:hidden">
                    <ChevronDown
                      className="size-4 transition-transform group-open:rotate-180"
                      aria-hidden
                    />
                    {t.projects.stagesToggle}
                  </summary>
                  <ol className="mt-4 space-y-5">
                    {details.stages.map((stage) => (
                      <li key={stage.title[locale]} className="border-border border-l-2 pl-4">
                        <p className="text-fg-muted text-xs font-medium tracking-wide uppercase">
                          {stage.period[locale]}
                        </p>
                        <p className="mt-0.5 text-sm font-medium">{stage.title[locale]}</p>
                        {stage.items.length > 0 && (
                          <div className="mt-2">
                            <BulletList items={translate(stage.items)} />
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                </details>
              </Section>
            )}

            <Section title={t.projects.learnings}>
              <Paragraph>{details.learnings[locale]}</Paragraph>
            </Section>

            {(details.stackGroups || details.concepts) && (
              <Section title={t.projects.stack}>
                <div className="space-y-4">
                  {details.stackGroups?.map((group, _index, groups) => (
                    <div key={group.label[locale]}>
                      {groups.length > 1 && (
                        <p className="text-fg-muted mb-2 text-xs">{group.label[locale]}</p>
                      )}
                      <Chips items={group.items} />
                    </div>
                  ))}
                  {details.concepts && (
                    <div>
                      <p className="text-fg-muted mb-2 text-xs">{t.projects.concepts}</p>
                      <Chips items={translate(details.concepts)} outlined />
                    </div>
                  )}
                </div>
              </Section>
            )}
          </dl>
        </div>
      )}
    </dialog>
  )
}
