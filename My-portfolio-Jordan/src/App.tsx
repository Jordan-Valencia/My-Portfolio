"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import Header from "./components/Header"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import "./App.css"

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const userToggled = useRef(false)
  const { scrollYProgress } = useScroll()

  // El tema real ya fue aplicado por el script de app/layout.tsx antes del paint.
  useEffect(() => {
    setDarkMode(document.documentElement.classList.contains("dark"))
  }, [])

  useEffect(() => {
    if (!userToggled.current) return
    document.documentElement.classList.toggle("dark", darkMode)
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light")
    } catch {
      // Almacenamiento no disponible (modo privado, etc.)
    }
  }, [darkMode])

  const toggleDarkMode = () => {
    userToggled.current = true
    setDarkMode((current) => !current)
  }

  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0])

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      }`}
    >
      <motion.div
        className="fixed inset-0 pointer-events-none z-0"
        style={prefersReducedMotion ? undefined : { opacity }}
        aria-hidden="true"
      />

      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main id="main-content" className="relative z-10">
        <Hero darkMode={darkMode} prefersReducedMotion={Boolean(prefersReducedMotion)} />
        <About darkMode={darkMode} prefersReducedMotion={Boolean(prefersReducedMotion)} />
        <Skills
          darkMode={darkMode}
          prefersReducedMotion={Boolean(prefersReducedMotion)}
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
        />
        <Projects
          darkMode={darkMode}
          prefersReducedMotion={Boolean(prefersReducedMotion)}
          selectedSkill={selectedSkill}
          onClearSkill={() => setSelectedSkill(null)}
        />
        <Contact darkMode={darkMode} prefersReducedMotion={Boolean(prefersReducedMotion)} />
      </main>
    </div>
  )
}

export default App
