import { experience } from '../data'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Experience() {
  const ref = useScrollReveal()

  return (
    <section id="experience" className="py-24 md:py-32 bg-cream-100 dark:bg-ink-800 transition-colors duration-300" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="mb-16">
          <p className="section-label">Career</p>
          <h2 className="section-title">Experience</h2>
          <div className="divider" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-[200px] top-0 bottom-0 w-px bg-cream-200 dark:bg-ink-600 hidden md:block" />

          <div className="flex flex-col gap-0">
            {experience.map((job, i) => (
              <div
                key={job.id}
                className="relative md:grid md:grid-cols-[200px_1fr] gap-8 md:gap-12 pb-12 last:pb-0 opacity-0-init animate-fade-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Period / Company */}
                <div className="mb-4 md:mb-0 md:text-right md:pr-10 pt-0.5">
                  <p className="font-mono text-xs text-ink-400 dark:text-ink-500 tracking-wide">{job.period}</p>
                  <p className="font-medium text-ink-700 dark:text-ink-300 mt-1 text-sm">{job.company}</p>
                </div>

                {/* Content */}
                <div className="relative">
                  {/* Dot on timeline */}
                  <div className="absolute -left-[calc(2rem+1px)] top-1.5 w-2 h-2 rounded-full bg-gold-400 hidden md:block" />

                  <h3 className="font-serif text-xl text-ink-900 dark:text-cream-50 mb-3">{job.role}</h3>
                  <p className="text-ink-500 dark:text-ink-400 text-sm leading-relaxed font-light mb-4">
                    {job.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
