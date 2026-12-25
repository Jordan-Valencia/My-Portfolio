"use client"

import { useMemo, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { FiExternalLink } from "react-icons/fi"
import { BsGithub } from "react-icons/bs"

interface Project {
  title: string
  description: string
  image?: string
  imageAlt?: string
  coverFrom: string
  coverTo: string
  initials: string
  tags: string[]
  links: {
    demo?: string
    github?: string
  }
}

interface ProjectsProps {
  darkMode: boolean
  prefersReducedMotion: boolean
  selectedSkill: string | null
  onClearSkill: () => void
}

const projects: Project[] = [
  {
    title: "Ruta-Sport.com",
    description:
      "E-commerce en producción para un cliente real: Angular, Cloudflare Workers, D1 y Drizzle, con SSR y pagos en línea mediante Epayco.",
    image: "/images/ruta-sport.webp",
    imageAlt: "Captura de pantalla de la tienda Ruta-Sport.com",
    coverFrom: "#7c3aed",
    coverTo: "#2563eb",
    initials: "RS",
    tags: ["Angular", "Cloudflare", "TypeScript", "Tailwind CSS", "Git"],
    links: {
      demo: "https://ruta-sport.com",
      github: "https://github.com/Jordan-Valencia/rutasport",
    },
  },
  {
    title: "GymDigital · Frontend",
    description:
      "Front-end en React + TypeScript (Vite) y Tailwind CSS del sistema de gestión de gimnasio GymDigital.",
    coverFrom: "#0ea5e9",
    coverTo: "#6366f1",
    initials: "GD",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    links: {
      demo: "https://front-gymdigital.vercel.app",
      github: "https://github.com/Jordan-Valencia/front-gymdigital",
    },
  },
  {
    title: "GymDigital · API REST",
    description:
      "API REST con NestJS, Prisma y PostgreSQL para inventario, ventas, membresías, nómina, gastos y reportes en Excel/PDF.",
    coverFrom: "#059669",
    coverTo: "#0d9488",
    initials: "API",
    tags: ["NestJS", "PostgreSQL", "TypeScript", "Git"],
    links: {
      github: "https://github.com/Jordan-Valencia/back-gymdigital",
    },
  },
  {
    title: "API REST NestJS + Swagger",
    description:
      "API REST con NestJS, Prisma y Docker: autenticación con guards y middleware, validación con pipes y documentación Swagger.",
    coverFrom: "#e11d48",
    coverTo: "#9333ea",
    initials: "NS",
    tags: ["NestJS", "Docker", "PostgreSQL", "TypeScript"],
    links: {
      github: "https://github.com/Jordan-Valencia/REST-API-NEST.JS",
    },
  },
  {
    title: "Django E-commerce",
    description: "Aplicación de e-commerce desarrollada con Django y Python.",
    coverFrom: "#166534",
    coverTo: "#65a30d",
    initials: "DJ",
    tags: ["Django", "Python", "Git"],
    links: {
      github: "https://github.com/Jordan-Valencia/django_ecomerece",
    },
  },
  {
    title: "My-Portfolio en Cloudflare",
    description:
      "Este portafolio, migrado de Vercel a Cloudflare Workers con vinext, React y TypeScript, sirviendo el dominio con SSL estricto.",
    coverFrom: "#9333ea",
    coverTo: "#f59e0b",
    initials: "JV",
    tags: ["React", "TypeScript", "Cloudflare", "Git"],
    links: {
      demo: "https://jordan-valencia.com",
      github: "https://github.com/Jordan-Valencia/My-Portfolio",
    },
  },
]

const Projects = ({ darkMode, prefersReducedMotion, selectedSkill, onClearSkill }: ProjectsProps) => {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const { visibleProjects, hasMatches } = useMemo(() => {
    if (!selectedSkill) return { visibleProjects: projects, hasMatches: true }
    const matches = projects.filter((project) =>
      project.tags.some((tag) => tag.toLowerCase() === selectedSkill.toLowerCase()),
    )
    return matches.length > 0
      ? { visibleProjects: matches, hasMatches: true }
      : { visibleProjects: projects, hasMatches: false }
  }, [selectedSkill])

  return (
    <section id="projects" ref={ref} className={`py-20 ${darkMode ? "bg-gray-800" : "bg-white"}`}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Mis{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
              Proyectos
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Aquí hay una selección de mis proyectos más recientes. Cada uno demuestra diferentes habilidades y
            tecnologías.
          </p>
        </motion.div>

        <p className="sr-only" role="status" aria-live="polite">
          {!selectedSkill
            ? `Mostrando todos los proyectos (${projects.length}).`
            : hasMatches
              ? `Mostrando ${visibleProjects.length} ${visibleProjects.length === 1 ? "proyecto" : "proyectos"} con ${selectedSkill}.`
              : `No hay proyectos etiquetados con ${selectedSkill}. Mostrando todos.`}
        </p>

        {selectedSkill && (
          <div
            className={`mb-10 flex flex-wrap items-center justify-center gap-3 rounded-xl border px-4 py-3 text-sm ${
              darkMode ? "border-gray-700 bg-gray-900" : "border-gray-200 bg-gray-50"
            }`}
          >
            <p className="text-gray-700 dark:text-gray-300">
              {hasMatches ? (
                <>
                  Mostrando <strong>{visibleProjects.length}</strong>{" "}
                  {visibleProjects.length === 1 ? "proyecto" : "proyectos"} con{" "}
                  <strong className="text-purple-600 dark:text-purple-400">{selectedSkill}</strong>
                </>
              ) : (
                <>
                  No hay proyectos etiquetados con{" "}
                  <strong className="text-purple-600 dark:text-purple-400">{selectedSkill}</strong>. Mostrando todos.
                </>
              )}
            </p>
            <button
              type="button"
              onClick={onClearSkill}
              className="rounded-lg bg-purple-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-purple-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              Ver todos los proyectos
            </button>
          </div>
        )}

        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0 }}
          animate={isInView ? { opacity: 1 } : undefined}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              darkMode={darkMode}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

interface ProjectCardProps {
  project: Project
  darkMode: boolean
  prefersReducedMotion: boolean
}

const ProjectCard = ({ project, darkMode, prefersReducedMotion }: ProjectCardProps) => (
  <motion.article
    whileHover={prefersReducedMotion ? undefined : { y: -8 }}
    className={`flex flex-col rounded-xl overflow-hidden transition-shadow duration-300 ${
      darkMode ? "bg-gray-900 border border-gray-700" : "bg-white shadow-lg"
    }`}
  >
    <div className="relative overflow-hidden aspect-[16/9] bg-gray-900">
      {project.image ? (
        <img
          src={project.image}
          alt={project.imageAlt || project.title}
          width={1200}
          height={579}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
        />
      ) : (
        <div
          role="img"
          aria-label={`Portada gráfica de ${project.title}`}
          className="w-full h-full flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${project.coverFrom}, ${project.coverTo})` }}
        >
          <span aria-hidden="true" className="text-6xl font-bold tracking-tight text-white/90">
            {project.initials}
          </span>
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-4 text-xs font-semibold uppercase tracking-widest text-white/75"
          >
            {project.title}
          </span>
        </div>
      )}
    </div>

    <div className="p-6 flex flex-col flex-1">
      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
      <p className={`mb-4 text-sm leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className={`text-xs px-2 py-1 rounded-full ${
              darkMode ? "bg-gray-700 text-gray-200" : "bg-gray-200 text-gray-800"
            }`}
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap gap-3 border-t border-gray-700/60 pt-4">
        {project.links.demo && (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver demo de ${project.title} (se abre en una pestaña nueva)`}
            className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-3 py-2 text-xs font-semibold text-white hover:bg-purple-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            <FiExternalLink size={15} aria-hidden="true" /> Ver demo
          </a>
        )}
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver código de ${project.title} en GitHub (se abre en una pestaña nueva)`}
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
              darkMode
                ? "border-gray-600 text-gray-200 hover:border-purple-400"
                : "border-gray-300 text-gray-800 hover:border-purple-600"
            }`}
          >
            <BsGithub size={15} aria-hidden="true" /> Código
          </a>
        )}
      </div>
    </div>
  </motion.article>
)

export default Projects
