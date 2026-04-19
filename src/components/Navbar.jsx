import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-50/95 dark:bg-ink-900/95 backdrop-blur-sm border-b border-cream-200 dark:border-ink-700'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-serif text-xl text-ink-900 dark:text-cream-50 hover:text-gold-500 dark:hover:text-gold-400 transition-colors">
          VDP.
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm text-ink-500 dark:text-ink-400 hover:text-ink-900 dark:hover:text-cream-50 transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 flex items-center justify-center border border-ink-200 dark:border-ink-600 text-ink-500 dark:text-ink-400 hover:text-ink-900 dark:hover:text-cream-50 hover:border-ink-400 dark:hover:border-ink-400 transition-colors"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <a
            href="https://docs.google.com/document/d/18Pv5Yu4qmGOfCRmXO-cns5RKjYJBagS9uCNzIdo8T6E/edit?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs py-2 px-5"
          >
            Resume
          </a>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 text-ink-500 dark:text-ink-400"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            className="p-2 text-ink-700 dark:text-ink-300"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream-50 dark:bg-ink-900 border-b border-cream-200 dark:border-ink-700 px-6 pb-6 pt-2">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-ink-600 dark:text-ink-300 hover:text-ink-900 dark:hover:text-cream-50 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="https://docs.google.com/document/d/18Pv5Yu4qmGOfCRmXO-cns5RKjYJBagS9uCNzIdo8T6E/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 text-xs py-2 px-5 inline-flex">
            Resume
          </a>
        </div>
      )}
    </header>
  )
}
