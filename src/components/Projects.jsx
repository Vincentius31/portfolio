import { ExternalLink, Github } from 'lucide-react'
import { projects } from '../data'
import { useScrollReveal } from '../hooks/useScrollReveal'

function ProjectCard({ project }) {
  return (
    <div className="card group hover:border-gold-400/40 dark:hover:border-gold-400/40 transition-colors duration-300">
      <div className="flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className="font-mono text-xs text-ink-400 dark:text-ink-500 mb-2 block">{project.year}</span>
            <h3 className="font-serif text-xl md:text-2xl text-ink-900 dark:text-cream-50 group-hover:text-gold-500 dark:group-hover:text-gold-400 transition-colors">
              {project.title}
            </h3>
          </div>
          <div className="flex items-center gap-3 mt-1 flex-shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="text-ink-400 hover:text-ink-900 dark:hover:text-cream-50 transition-colors"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="text-ink-400 hover:text-ink-900 dark:hover:text-cream-50 transition-colors"
              aria-label="Live site"
            >
              <ExternalLink size={16} />
            </a>
          </div>
        </div>

        <p className="text-ink-500 dark:text-ink-400 text-sm leading-relaxed font-light">{project.description}</p>

        <div className="flex flex-wrap gap-2 mt-6">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const ref = useScrollReveal()
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-24 md:py-32 bg-cream-50 dark:bg-ink-900 transition-colors duration-300" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="mb-16">
          <p className="section-label">Selected Work</p>
          <h2 className="section-title">Projects</h2>
          <div className="divider" />
          <p className="text-ink-500 dark:text-ink-400 font-light max-w-xl">
            A curated selection of projects I've built — spanning SaaS platforms, developer tools, and open-source libraries.
          </p>
        </div>

        {/* Featured */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {featured.map((project, i) => (
            <div
              key={project.id}
              className="opacity-0-init animate-fade-up"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* Others */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {others.map((project, i) => (
            <div
              key={project.id}
              className="opacity-0-init animate-fade-up"
              style={{ animationDelay: `${(i + 2) * 150}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com/Vincentius31"
            target="_blank"
            rel="noreferrer"
            className="btn-outline inline-flex"
          >
            <Github size={16} />
            More on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
