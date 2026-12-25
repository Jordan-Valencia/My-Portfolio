"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

interface AboutProps {
  darkMode: boolean
  prefersReducedMotion: boolean
}

const experience = [
  "Diseño y desarrollo de soluciones a medida para pequeños negocios, mejorando la organización de inventarios y ventas.",
  "Automatización de tareas manuales y reportes, reduciendo tiempos operativos y errores en la gestión de información.",
  "Acompañamiento a clientes desde la idea hasta la puesta en producción, incluyendo soporte y mejoras continuas.",
]

const education = [
  { title: "Desarrollo de software", place: "UTP" },
  { title: "Técnico en sistemas", place: "SENA" },
  { title: "English", place: "ILEX Institute" },
]

const softSkills = [
  "Liderazgo",
  "Comunicación efectiva",
  "Toma de decisiones",
  "Organización del tiempo",
  "Trabajo en equipo",
  "Proactividad",
]

const About = ({ darkMode, prefersReducedMotion }: AboutProps) => {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section id="about" ref={ref} className={`py-20 ${darkMode ? "bg-gray-900" : "bg-white"}`}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Sobre{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">mí</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Un vistazo a mi experiencia, mi formación y cómo trabajo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <article
            className={`p-7 rounded-xl ${darkMode ? "bg-gray-800/70 border border-gray-700" : "bg-gray-50 shadow-lg"}`}
          >
            <h3 className="text-xl font-bold mb-4 text-purple-500 dark:text-purple-400">Perfil</h3>
            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              Desarrollador enfocado en crear soluciones eficientes y escalables tanto en front-end como en back-end.
              Destaco por combinar rapidez en proyectos urgentes con solidez en desarrollos de gran alcance. Me motiva
              aprender de todas las áreas del equipo y tener visión completa. Una de mis principales fortalezas es
              mantener la calidad incluso bajo presión.
            </p>
          </article>

          <article
            className={`p-7 rounded-xl ${darkMode ? "bg-gray-800/70 border border-gray-700" : "bg-gray-50 shadow-lg"}`}
          >
            <h3 className="text-xl font-bold mb-1 text-purple-500 dark:text-purple-400">Experiencia</h3>
            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-4">
              2024 – 2026 · Desarrollador freelance
            </p>
            <ul className="space-y-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300 list-disc pl-5">
              {experience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article
            className={`p-7 rounded-xl ${darkMode ? "bg-gray-800/70 border border-gray-700" : "bg-gray-50 shadow-lg"}`}
          >
            <h3 className="text-xl font-bold mb-4 text-purple-500 dark:text-purple-400">Formación</h3>
            <ul className="space-y-3 mb-7">
              {education.map((item) => (
                <li key={item.title} className="flex flex-col">
                  <span className="font-semibold">{item.title}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{item.place}</span>
                </li>
              ))}
            </ul>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-3">
              Habilidades blandas
            </h4>
            <div className="flex flex-wrap gap-2">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className={`text-xs px-3 py-1 rounded-full ${
                    darkMode ? "bg-gray-700 text-gray-200" : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default About
