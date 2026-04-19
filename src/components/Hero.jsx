import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'
import { personalInfo } from '../data'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Hero() {
  const ref = useScrollReveal()

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-16 bg-cream-50 dark:bg-ink-900 transition-colors duration-300"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(#0F0F0E 1px, transparent 1px), linear-gradient(90deg, #0F0F0E 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Gold accent line */}
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-gold-400/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 md:px-10 py-20 relative" ref={ref}>
        <div className="max-w-3xl">
          {/* Availability badge */}
          {personalInfo.available && (
            <div className="inline-flex items-center gap-2 mb-10 opacity-0-init animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-mono text-ink-500 dark:text-ink-400 tracking-wider">
                Available for new opportunities
              </span>
            </div>
          )}

          {/* Headline */}
          <h1 className="opacity-0-init animate-fade-up animate-delay-100">
            <span className="section-label block mb-4">Full-Stack Developer</span>
            <span className="font-serif text-5xl md:text-7xl text-ink-900 dark:text-cream-50 leading-[1.1]">
              Vincentius Dwi Prasetyo
            </span>
          </h1>

          {/* Tagline */}
          <p className="mt-6 text-lg md:text-xl text-ink-500 dark:text-ink-400 leading-relaxed max-w-2xl font-light opacity-0-init animate-fade-up animate-delay-200">
            {personalInfo.tagline}
          </p>

          {/* CTA row */}
          <div className="mt-10 flex flex-wrap items-center gap-4 opacity-0-init animate-fade-up animate-delay-300">
            <a href="#projects" className="btn-primary">
              View My Work
              <ArrowDown size={14} />
            </a>
            <a href="#contact" className="btn-outline">
              Get In Touch
            </a>
          </div>

          {/* Social links */}
          <div className="mt-12 flex items-center gap-5 opacity-0-init animate-fade-up animate-delay-400">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="text-ink-400 hover:text-ink-900 dark:hover:text-cream-50 transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-ink-400 hover:text-ink-900 dark:hover:text-cream-50 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-ink-400 hover:text-ink-900 dark:hover:text-cream-50 transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
            <div className="w-px h-4 bg-cream-200 dark:bg-ink-700 mx-1" />
            <span className="text-xs font-mono text-ink-400">{personalInfo.location}</span>
          </div>
        </div>
        
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0-init animate-fade-in animate-delay-500">
        <span className="text-xs font-mono text-ink-400 tracking-widest">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-ink-400/50 to-transparent" />
      </div>
    </section>
  )
}
