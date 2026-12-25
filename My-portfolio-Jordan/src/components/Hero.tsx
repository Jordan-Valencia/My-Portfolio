"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { FiDownload, FiArrowDown } from "react-icons/fi"
import { BsGithub, BsLinkedin } from "react-icons/bs"

interface HeroProps {
  darkMode: boolean
  prefersReducedMotion: boolean
}

const Hero = ({ darkMode, prefersReducedMotion }: HeroProps) => {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const parallax = prefersReducedMotion ? undefined : { y, opacity }
  const enter = (x: number, delay: number) =>
    prefersReducedMotion ? undefined : { initial: { opacity: 0, x }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.8, delay } }

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={parallax} className="container mx-auto px-4 md:px-6 z-10 pt-24 pb-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <motion.div {...enter(-50, 0.2)} className="md:w-1/2">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-purple-500 dark:text-purple-400">
              Desarrollo web · Frontend &amp; Backend
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="block">Hola, soy</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
                Jordan Valencia
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-6">Desarrollador Full-Stack</h2>
            <p className="text-lg mb-8 max-w-lg opacity-90">
              Especializado en crear soluciones web modernas y escalables. Con experiencia en tecnologías frontend y
              backend, puedo ayudarte a llevar tu proyecto al siguiente nivel.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                href="#contact"
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                Contrátame
              </motion.a>

              <motion.a
                whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                href="/files/Jordan-ValenciaCV.pdf"
                download
                className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  darkMode
                    ? "border-gray-700 hover:border-gray-500"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                <FiDownload aria-hidden="true" /> Descargar CV
              </motion.a>

              <a
                href="https://github.com/Jordan-Valencia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver perfil de Jordan Valencia en GitHub (se abre en una pestaña nueva)"
                className={`p-3 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  darkMode ? "border-gray-700 hover:border-purple-500" : "border-gray-300 hover:border-purple-600"
                }`}
              >
                <BsGithub size={20} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/jordan-valencia-dev-7944a9331/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver perfil de Jordan Valencia en LinkedIn (se abre en una pestaña nueva)"
                className={`p-3 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  darkMode ? "border-gray-700 hover:border-purple-500" : "border-gray-300 hover:border-purple-600"
                }`}
              >
                <BsLinkedin size={20} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div {...enter(50, 0.4)} className="md:w-1/2 flex justify-center">
            <div
              className={`relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 ${
                darkMode ? "border-purple-600" : "border-blue-600"
              }`}
            >
              <img
                src="/images/profile.png"
                alt="Retrato de Jordan Valencia"
                width={483}
                height={581}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        {...(prefersReducedMotion
          ? undefined
          : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 1 } })}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 10, 0] }}
          transition={prefersReducedMotion ? undefined : { duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
        >
          <a
            href="#about"
            aria-label="Desplazarse a la sección Sobre mí"
            className="flex flex-col items-center rounded-lg px-3 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <span className="text-sm mb-2">Descubre más</span>
            <FiArrowDown size={24} aria-hidden="true" />
          </a>
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className={`absolute top-20 left-10 w-64 h-64 rounded-full ${
            darkMode ? "bg-purple-900" : "bg-purple-200"
          } filter blur-3xl opacity-20`}
        />
        <div
          className={`absolute bottom-20 right-10 w-64 h-64 rounded-full ${
            darkMode ? "bg-blue-900" : "bg-blue-200"
          } filter blur-3xl opacity-20`}
        />
      </div>
    </section>
  )
}

export default Hero
