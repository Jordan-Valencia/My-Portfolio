import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  Layers,
  Palette,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import DemoPanel from './demo-panel'
import './x.css'

export const metadata: Metadata = {
  title: 'X | Demo de diseño en Cloudflare',
  description:
    'Página de prueba X en /x: demo de diseño construida con ui-ux-pro-max y servida desde Cloudflare Workers.',
  robots: { index: false, follow: true },
}

const features = [
  {
    number: '01',
    icon: Globe,
    title: 'Una ruta, sin mover el DNS',
    description:
      'Añadir app/x/page.tsx y redesplegar el Worker basta. Los custom domains del portfolio siguen intactos.',
  },
  {
    number: '02',
    icon: Layers,
    title: 'Bloques con profundidad',
    description:
      'Layout por bloques, contrastes duotone y paneles interactivos en lugar de una página plana y saturada de texto.',
  },
  {
    number: '03',
    icon: Palette,
    title: 'Sistema de diseño explícito',
    description:
      'Paleta Code dark + run green, tipografía Archivo / Space Grotesk e iconos SVG consistentes de Lucide.',
  },
]

const specs = [
  { value: '/x', label: 'Ruta de prueba' },
  { value: 'Workers', label: 'Runtime en Cloudflare' },
  { value: 'ui-ux-pro-max', label: 'Sistema de diseño' },
]

export default function XDemoPage() {
  return (
    <main className="x-demo relative min-h-screen overflow-x-hidden">
      <div className="x-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="x-glow pointer-events-none absolute inset-x-0 top-0 h-[620px]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <header className="pt-4">
          <nav
            aria-label="Navegación de la demo"
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#334155] bg-[#1E293B]/85 px-5 py-3 shadow-xl shadow-black/30 backdrop-blur"
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="x-display flex h-9 w-9 items-center justify-center rounded-xl bg-[#22C55E] text-lg font-bold text-[#0F172A]"
              >
                X
              </span>
              <span className="x-display text-base font-bold tracking-tight text-[#F8FAFC]">
                X <span className="font-normal text-[#94A3B8]">/ Demo</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-4">
              <a
                href="#demo"
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#CBD5E1] transition-colors duration-200 hover:text-[#F8FAFC] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
              >
                Demo
              </a>
              <a
                href="#caracteristicas"
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#CBD5E1] transition-colors duration-200 hover:text-[#F8FAFC] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
              >
                Características
              </a>
              <Link
                href="/"
                className="flex items-center gap-2 rounded-lg border border-[#334155] bg-[#0F172A] px-3 py-2 text-sm font-semibold text-[#F8FAFC] transition-colors duration-200 hover:border-[#22C55E]/60 hover:bg-[#334155] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Portfolio
              </Link>
            </div>
          </nav>
        </header>

        <section className="grid items-center gap-12 pt-20 pb-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:pt-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#334155] bg-[#1E293B] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#CBD5E1]">
              <Zap className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
              Prueba de ruta · Cloudflare Workers
            </span>

            <h1 className="x-display mt-8 text-4xl font-bold leading-[1.08] tracking-tight text-[#F8FAFC] sm:text-6xl lg:text-7xl">
              X. Una página de prueba
              <span className="block text-[#22C55E]">con criterio.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#CBD5E1] sm:text-xl">
              Esta demo vive en <code className="rounded bg-[#1E293B] px-2 py-0.5 text-[#4ADE80]">/x</code>,
              se sirve desde el mismo Worker del portfolio y aplica el sistema de diseño generado con
              <span className="font-semibold text-[#F8FAFC]"> ui-ux-pro-max</span>. Sin tocar el DNS ni
              desplegar un segundo proyecto.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#demo"
                className="inline-flex items-center gap-2 rounded-xl bg-[#22C55E] px-6 py-3.5 text-sm font-bold text-[#0F172A] transition-colors duration-200 hover:bg-[#4ADE80] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
              >
                Explorar la demo
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl border border-[#334155] bg-[#1E293B] px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors duration-200 hover:border-[#22C55E]/60 hover:bg-[#334155] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                Volver al portfolio
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block" aria-hidden="true">
            <div className="relative mx-auto flex h-80 w-80 items-center justify-center rounded-3xl border border-[#334155] bg-[#1E293B] shadow-2xl shadow-black/50">
              <div className="absolute -top-6 -right-6 h-28 w-28 rounded-2xl border border-[#22C55E]/40 bg-[#22C55E]/10" />
              <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-3xl border border-[#334155] bg-[#0F172A]" />
              <span className="x-display relative text-[11rem] font-bold leading-none text-[#22C55E]">
                X
              </span>
              <span className="absolute right-6 bottom-6 rounded-lg bg-[#0F172A] px-3 py-1.5 font-mono text-xs font-semibold text-[#4ADE80]">
                200 OK
              </span>
            </div>
          </div>
        </section>

        <section id="demo" className="scroll-mt-24 pt-12">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#4ADE80]">
                Demo interactiva
              </p>
              <h2 className="x-display mt-3 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                Del código al edge, en una sola ruta
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#94A3B8]">
              Cambia de pestaña para ver la respuesta HTTP, el despliegue y las decisiones de diseño
              de esta página.
            </p>
          </div>

          <DemoPanel />
        </section>

        <section id="caracteristicas" className="scroll-mt-24 pt-24">
          <p className="text-xs font-bold uppercase tracking-widest text-[#4ADE80]">
            Características
          </p>
          <h2 className="x-display mt-3 max-w-2xl text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Diseñada para demostrar que el nuevo stack responde
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <article
                  key={feature.number}
                  tabIndex={0}
                  className="group relative flex flex-col rounded-2xl border border-[#334155] bg-[#1E293B] p-7 shadow-xl shadow-black/30 transition-all duration-200 hover:border-[#22C55E]/60 hover:bg-[#334155]/60 hover:shadow-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F172A] text-[#22C55E] transition-colors duration-200 group-hover:bg-[#22C55E] group-hover:text-[#0F172A]">
                      <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="x-display text-sm font-bold text-[#64748B]">
                      {feature.number}
                    </span>
                  </div>
                  <h3 className="x-display mt-8 text-xl font-bold text-[#F8FAFC]">
                    {feature.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                    {feature.description}
                  </p>
                  <div
                    aria-hidden="true"
                    className="mt-8 h-1 w-12 rounded-full bg-[#22C55E]/40 transition-colors duration-200 group-hover:bg-[#22C55E]"
                  />
                </article>
              )
            })}
          </div>
        </section>

        <section className="mt-24 rounded-3xl border border-[#334155] bg-[#1E293B] p-8 shadow-2xl shadow-black/40 sm:p-12">
          <div className="grid gap-8 sm:grid-cols-3">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl border border-[#334155] bg-[#0F172A] px-6 py-7"
              >
                <p className="x-display break-all text-2xl font-bold text-[#22C55E] sm:text-3xl">
                  {spec.value}
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-[#94A3B8]">
                  {spec.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-[#334155] pt-10">
            <div className="flex items-start gap-4">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#22C55E]" aria-hidden="true" />
              <div>
                <h2 className="x-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                  La ruta responde. El diseño también.
                </h2>
                <p className="mt-2 text-sm text-[#CBD5E1]">
                  Prueba completada sobre la migración a Cloudflare.
                </p>
              </div>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#22C55E] px-6 py-3.5 text-sm font-bold text-[#0F172A] transition-colors duration-200 hover:bg-[#4ADE80] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E293B]"
            >
              Volver al portfolio
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#334155] pt-8 text-xs text-[#94A3B8]">
          <span>Página de prueba X · ui-ux-pro-max · Cloudflare Workers</span>
          <span>jordan-valencia.com/x</span>
        </footer>
      </div>
    </main>
  )
}
