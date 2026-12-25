'use client'

import { useState } from 'react'
import { Check, Copy, Globe, Layers, Palette, Terminal } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type TabKey = 'edge' | 'build' | 'design'

const tabs: { key: TabKey; label: string; icon: LucideIcon }[] = [
  { key: 'edge', label: 'Edge', icon: Globe },
  { key: 'build', label: 'Build', icon: Terminal },
  { key: 'design', label: 'Design', icon: Palette },
]

const panels: Record<
  TabKey,
  {
    command: string
    lines: { text: string; tone?: 'muted' | 'accent' }[]
    badge: string
  }
> = {
  edge: {
    command: 'GET https://jordan-valencia.com/x',
    badge: 'RUTA ACTIVA',
    lines: [
      { text: '> curl -I https://jordan-valencia.com/x', tone: 'muted' },
      { text: 'HTTP/2 200 OK', tone: 'accent' },
      { text: 'server: cloudflare', tone: 'accent' },
      { text: 'worker: my-portfolio-jordan' },
      { text: 'route: /x  ->  app/x/page.tsx' },
      { text: 'ssl: Full (strict) · cert: Google Trust Services' },
    ],
  },
  build: {
    command: 'npm run deploy:vinext',
    badge: 'VINEXT + WORKERS',
    lines: [
      { text: '> vite build (rsc · ssr · client)', tone: 'muted' },
      { text: '✓ 2 page(s) compiladas', tone: 'accent' },
      { text: '✓ assets estáticos en /_next/static/*' },
      { text: '✓ custom domains: jordan-valencia.com, www' },
      { text: '✓ deploy completo · sin cambios de DNS' },
    ],
  },
  design: {
    command: 'ui-ux-pro-max --design-system "X Demo"',
    badge: 'SISTEMA DE DISEÑO',
    lines: [
      { text: '> patrón: Product Demo + Features', tone: 'muted' },
      { text: 'estilo: Vibrant & Block-based', tone: 'accent' },
      { text: 'color: #0F172A / #1E293B / #22C55E / #F8FAFC' },
      { text: 'tipografía: Archivo / Space Grotesk' },
      { text: 'iconos: Lucide SVG · foco visible · motion-reduce' },
    ],
  },
}

export default function DemoPanel() {
  const [active, setActive] = useState<TabKey>('edge')
  const [copied, setCopied] = useState(false)
  const current = panels[active]

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(current.command)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#334155] bg-[#1E293B]/95 shadow-2xl shadow-black/50">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#334155] bg-[#0F172A]/70 px-5 py-4">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[#334155]" />
          <span className="h-3 w-3 rounded-full bg-[#334155]" />
          <span className="h-3 w-3 rounded-full bg-[#22C55E]" />
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Detalles de la demo">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const selected = active === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                id={`x-tab-${tab.key}`}
                aria-selected={selected}
                aria-controls={`x-panel-${tab.key}`}
                onClick={() => {
                  setActive(tab.key)
                  setCopied(false)
                }}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A] ${
                  selected
                    ? 'bg-[#22C55E] text-[#0F172A]'
                    : 'bg-[#1E293B] text-[#CBD5E1] hover:bg-[#334155] hover:text-[#F8FAFC]'
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`x-panel-${active}`}
        aria-labelledby={`x-tab-${active}`}
        className="p-6 sm:p-8"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#334155] bg-[#0F172A] px-4 py-3">
          <code className="min-w-0 break-all text-sm font-medium text-[#F8FAFC]">
            {current.command}
          </code>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copiar comando"
            className="flex items-center gap-2 rounded-lg border border-[#334155] bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-[#CBD5E1] transition-colors duration-200 hover:border-[#22C55E]/60 hover:text-[#F8FAFC] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
          >
            {copied ? (
              <Check className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            {copied ? 'Copiado' : 'Copiar'}
          </button>
        </div>

        <div className="space-y-3 font-mono text-sm leading-7 sm:text-base">
          {current.lines.map((line) => (
            <p
              key={line.text}
              className={
                line.tone === 'accent'
                  ? 'text-[#4ADE80]'
                  : line.tone === 'muted'
                    ? 'text-[#94A3B8]'
                    : 'text-[#E2E8F0]'
              }
            >
              {line.text}
            </p>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#334155] bg-[#0F172A]/60 px-6 py-3 text-xs font-semibold tracking-wide text-[#94A3B8]">
        <span className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
          {current.badge}
        </span>
        <span>ui-ux-pro-max · /x</span>
      </div>
    </div>
  )
}
