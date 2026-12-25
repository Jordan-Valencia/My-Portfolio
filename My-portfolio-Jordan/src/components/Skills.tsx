"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import type { IconType } from "react-icons"
import {
  DiReact,
  DiAngularSimple,
  DiNodejsSmall,
  DiDocker,
  DiMysql,
  DiPostgresql,
  DiGit,
  DiAws,
} from "react-icons/di"
import {
  SiTailwindcss,
  SiBootstrap,
  SiExpress,
  SiNestjs,
  SiDjango,
  SiAstro,
  SiCloudflare,
  SiTypescript,
  SiVite,
} from "react-icons/si"

interface Skill {
  name: string
  Icon: IconType
  light: string
  dark: string
}

interface SkillsProps {
  darkMode: boolean
  prefersReducedMotion: boolean
  selectedSkill: string | null
  onSelectSkill: (skill: string) => void
}

const frontEndSkills: Skill[] = [
  { name: "React", Icon: DiReact, light: "text-sky-600", dark: "text-sky-400" },
  { name: "Angular", Icon: DiAngularSimple, light: "text-red-600", dark: "text-red-400" },
  { name: "TypeScript", Icon: SiTypescript, light: "text-blue-700", dark: "text-blue-400" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, light: "text-teal-600", dark: "text-teal-400" },
  { name: "Bootstrap", Icon: SiBootstrap, light: "text-purple-700", dark: "text-purple-400" },
  { name: "Astro", Icon: SiAstro, light: "text-orange-600", dark: "text-orange-400" },
  { name: "Vite", Icon: SiVite, light: "text-purple-600", dark: "text-purple-400" },
]

const backEndSkills: Skill[] = [
  { name: "Node.js", Icon: DiNodejsSmall, light: "text-green-700", dark: "text-green-400" },
  { name: "Express", Icon: SiExpress, light: "text-gray-900", dark: "text-gray-200" },
  { name: "NestJS", Icon: SiNestjs, light: "text-red-700", dark: "text-red-400" },
  { name: "Django", Icon: SiDjango, light: "text-green-800", dark: "text-green-400" },
  { name: "MySQL", Icon: DiMysql, light: "text-blue-700", dark: "text-blue-400" },
  { name: "PostgreSQL", Icon: DiPostgresql, light: "text-blue-700", dark: "text-blue-400" },
]

const devOpsSkills: Skill[] = [
  { name: "Git", Icon: DiGit, light: "text-orange-600", dark: "text-orange-400" },
  { name: "Docker", Icon: DiDocker, light: "text-blue-600", dark: "text-blue-400" },
  { name: "AWS", Icon: DiAws, light: "text-amber-600", dark: "text-amber-400" },
  { name: "Cloudflare", Icon: SiCloudflare, light: "text-orange-600", dark: "text-orange-400" },
]

const Skills = ({ darkMode, prefersReducedMotion, selectedSkill, onSelectSkill }: SkillsProps) => {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section id="skills" ref={ref} className={`py-20 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Mis{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
              Habilidades
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Cuento con experiencia en diversas tecnologías que me permiten desarrollar soluciones completas y
            escalables. Selecciona una para ver los proyectos relacionados.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <SkillCategory
            title="Frontend"
            skills={frontEndSkills}
            isInView={isInView}
            darkMode={darkMode}
            prefersReducedMotion={prefersReducedMotion}
            selectedSkill={selectedSkill}
            onSelectSkill={onSelectSkill}
          />
          <SkillCategory
            title="Backend"
            skills={backEndSkills}
            isInView={isInView}
            darkMode={darkMode}
            prefersReducedMotion={prefersReducedMotion}
            selectedSkill={selectedSkill}
            onSelectSkill={onSelectSkill}
          />
          <SkillCategory
            title="DevOps"
            skills={devOpsSkills}
            isInView={isInView}
            darkMode={darkMode}
            prefersReducedMotion={prefersReducedMotion}
            selectedSkill={selectedSkill}
            onSelectSkill={onSelectSkill}
          />
        </div>
      </div>
    </section>
  )
}

interface SkillCategoryProps {
  title: string
  skills: Skill[]
  isInView: boolean
  darkMode: boolean
  prefersReducedMotion: boolean
  selectedSkill: string | null
  onSelectSkill: (skill: string) => void
}

const SkillCategory = ({
  title,
  skills,
  isInView,
  darkMode,
  prefersReducedMotion,
  selectedSkill,
  onSelectSkill,
}: SkillCategoryProps) => {
  const handleSkillClick = (skillName: string) => {
    onSelectSkill(skillName)
    document.getElementById("projects")?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    })
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5 }}
      className={`p-6 rounded-xl ${darkMode ? "bg-gray-800/70 border border-gray-700" : "bg-white shadow-lg"}`}
    >
      <h3 className="text-xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
        {title}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {skills.map(({ name, Icon, light, dark }) => {
          const active = selectedSkill === name
          return (
            <button
              key={name}
              type="button"
              onClick={() => handleSkillClick(name)}
              aria-label={`Filtrar proyectos por ${name}`}
              aria-pressed={active}
              className={`flex flex-col items-center text-center rounded-lg p-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                active ? (darkMode ? "bg-purple-900/60" : "bg-purple-100") : ""
              }`}
            >
              <span
                className={`w-12 h-12 flex items-center justify-center rounded-lg mb-2 transition-colors duration-200 ${
                  darkMode ? "bg-gray-700" : "bg-gray-100"
                } ${active ? "bg-purple-600" : ""}`}
              >
                <Icon className={`text-3xl ${active ? "text-white" : darkMode ? dark : light}`} aria-hidden="true" />
              </span>
              <span className="text-sm font-medium">{name}</span>
            </button>
          )
        })}
      </div>
    </motion.div>
  )
}

export default Skills
