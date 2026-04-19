import { skills } from '../data'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Skills() {
  const ref = useScrollReveal()

  return (
    <section id="skills" className="py-24 md:py-32 bg-ink-900 dark:bg-ink-800 transition-colors duration-300" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="mb-16">
          <p className="section-label text-gold-400">Expertise</p>
          <h2 className="font-serif text-3xl md:text-4xl text-cream-50 leading-tight">
            Skills & Technologies
          </h2>
          <div className="w-12 h-px bg-gold-400 mt-6" />
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink-700 dark:bg-ink-600">
          {skills.map((group, i) => (
            <div
              key={group.category}
              className="bg-ink-900 dark:bg-ink-800 p-8 md:p-10 opacity-0-init animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-gold-400 mb-6">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm font-light text-cream-100 border border-ink-600 dark:border-ink-500 hover:border-gold-400/50 hover:text-gold-400 transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
