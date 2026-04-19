import { personalInfo } from '../data'

export default function Footer() {
  return (
    <footer className="bg-ink-900 dark:bg-ink-900 border-t border-ink-700 py-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <a
          href="#"
          className="font-serif text-lg text-cream-50 hover:text-gold-400 transition-colors"
        >
          VDP.
        </a>
        <p className="text-xs font-mono text-ink-500 text-center">
          © {new Date().getFullYear()} {personalInfo.name}. Designed & built with React + Tailwind.
        </p>
        <a
          href="#"
          className="text-xs font-mono text-ink-500 hover:text-cream-50 transition-colors"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
