"use client"

import { useState, useEffect } from "react"
import { HiMenu, HiX } from "react-icons/hi"
import { BsMoonStars, BsSun } from "react-icons/bs"

interface HeaderProps {
  darkMode: boolean
  toggleDarkMode: () => void
}

const navItems = [
  { href: "#home", label: "Inicio" },
  { href: "#about", label: "Sobre mí" },
  { href: "#skills", label: "Habilidades" },
  { href: "#projects", label: "Proyectos" },
  { href: "#contact", label: "Contacto" },
]

const Header = ({ darkMode, toggleDarkMode }: HeaderProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen])

  const toggleMenu = () => setIsOpen((current) => !current)
  const themeLabel = darkMode ? "Activar modo claro" : "Activar modo oscuro"

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "py-2 backdrop-blur-md bg-opacity-90 " + (darkMode ? "bg-gray-900" : "bg-white")
          : "py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <a
            href="#home"
            className="text-xl font-bold rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
              Jordan Valencia
            </span>
          </a>

          <nav aria-label="Navegación principal" className="hidden md:flex items-center space-x-8">
            <NavLinks darkMode={darkMode} />
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={themeLabel}
              aria-pressed={darkMode}
              title={themeLabel}
              className="p-2 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              {darkMode ? (
                <BsSun className="text-yellow-300" aria-hidden="true" />
              ) : (
                <BsMoonStars className="text-gray-700" aria-hidden="true" />
              )}
            </button>
          </nav>

          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={themeLabel}
              aria-pressed={darkMode}
              title={themeLabel}
              className="p-2 mr-2 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              {darkMode ? (
                <BsSun className="text-yellow-300" aria-hidden="true" />
              ) : (
                <BsMoonStars className="text-gray-700" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="p-2 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              {isOpen ? (
                <HiX size={24} aria-hidden="true" />
              ) : (
                <HiMenu size={24} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Navegación móvil"
          hidden={!isOpen}
          className={`md:hidden overflow-hidden ${isOpen ? "py-4" : ""}`}
        >
          <div className="py-2 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block py-2 px-1 rounded-lg hover:text-purple-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}

const NavLinks = ({ darkMode }: { darkMode: boolean }) => (
  <>
    {navItems.map((item) => (
      <a
        key={item.href}
        href={item.href}
        className={`rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 hover:text-purple-500 transition-colors ${
          darkMode ? "text-white" : "text-gray-900"
        }`}
      >
        {item.label}
      </a>
    ))}
  </>
)

export default Header
