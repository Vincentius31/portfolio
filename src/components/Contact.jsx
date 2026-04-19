import { useState } from 'react'
import { Mail, Github, Linkedin, Send, MapPin } from 'lucide-react'
import { personalInfo } from '../data'
import { useScrollReveal } from '../hooks/useScrollReveal'

// ─── EmailJS config ────────────────────────────────────────────────────────────
// 1. Sign up at https://www.emailjs.com (free tier: 200 emails/month)
// 2. Create an Email Service (Gmail, Outlook, etc.)
// 3. Create an Email Template with these variables:
//      {{from_name}}  {{from_email}}  {{message}}
// 4. Replace the three constants below with your own IDs
const EMAILJS_SERVICE_ID = 'service_portfolio'   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'template_m7ma2h7'  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY = 'yt5H-lo0asmeFd9Qd'   // e.g. 'AbCdEfGhIjKlMnOp'
// ───────────────────────────────────────────────────────────────────────────────

async function sendEmail({ name, email, message }) {
  const payload = {
    service_id: EMAILJS_SERVICE_ID,
    template_id: EMAILJS_TEMPLATE_ID,
    user_id: EMAILJS_PUBLIC_KEY,
    template_params: {
      from_name: name,
      from_email: email,
      message,
      to_email: personalInfo.email,
    },
  }

  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || 'EmailJS request failed')
  }
}

export default function Contact() {
  const ref = useScrollReveal()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMsg('')
    try {
      await sendEmail(form)
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      console.error(err)
      setErrorMsg('Something went wrong. Please try again or email me directly.')
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-ink-900 dark:bg-ink-900 transition-colors duration-300"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">

          {/* ── Left: info ── */}
          <div className="opacity-0-init animate-fade-up">
            <p className="section-label text-gold-400">Let's Talk</p>
            <h2 className="font-serif text-3xl md:text-4xl text-cream-50 leading-tight">
              Get In Touch
            </h2>
            <div className="w-12 h-px bg-gold-400 my-6" />

            <p className="text-ink-400 font-light leading-relaxed text-sm mb-10">
              I'm always open to discussing new projects, interesting ideas, or
              opportunities to be part of something great. Drop me a message and
              I'll get back to you within 24 hours.
            </p>

            <div className="flex flex-col gap-5">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 text-ink-400 hover:text-cream-50 transition-colors group"
              >
                <div className="w-9 h-9 border border-ink-600 group-hover:border-gold-400/50 flex items-center justify-center transition-colors">
                  <Mail size={15} />
                </div>
                <span className="text-sm font-mono">{personalInfo.email}</span>
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-ink-400 hover:text-cream-50 transition-colors group"
              >
                <div className="w-9 h-9 border border-ink-600 group-hover:border-gold-400/50 flex items-center justify-center transition-colors">
                  <Github size={15} />
                </div>
                <span className="text-sm font-mono">github.com/Vincentius31</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-ink-400 hover:text-cream-50 transition-colors group"
              >
                <div className="w-9 h-9 border border-ink-600 group-hover:border-gold-400/50 flex items-center justify-center transition-colors">
                  <Linkedin size={15} />
                </div>
                <span className="text-sm font-mono">linkedin.com/in/vincentiusdwiprasetyo</span>
              </a>

              <div className="flex items-center gap-4 text-ink-500">
                <div className="w-9 h-9 border border-ink-700 flex items-center justify-center">
                  <MapPin size={15} />
                </div>
                <span className="text-sm font-mono">{personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* ── Right: form ── */}
          <div className="opacity-0-init animate-fade-up animate-delay-200">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-16">
                <div className="w-12 h-12 border border-gold-400/40 flex items-center justify-center mb-6">
                  <Send size={20} className="text-gold-400" />
                </div>
                <h3 className="font-serif text-2xl text-cream-50 mb-3">Message Sent</h3>
                <p className="text-ink-400 text-sm font-light">
                  Thank you for reaching out. I'll be in touch shortly.
                </p>
                <button
                  onClick={() => setStatus(null)}
                  className="mt-6 text-xs font-mono text-ink-500 hover:text-cream-50 transition-colors underline underline-offset-4"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Name */}
                <div>
                  <label className="block text-xs font-mono text-ink-400 mb-2 tracking-wider">
                    NAME
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="w-full bg-transparent border border-ink-600 text-cream-50 text-sm px-4 py-3 placeholder-ink-600 focus:outline-none focus:border-gold-400/50 transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-mono text-ink-400 mb-2 tracking-wider">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full bg-transparent border border-ink-600 text-cream-50 text-sm px-4 py-3 placeholder-ink-600 focus:outline-none focus:border-gold-400/50 transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-mono text-ink-400 mb-2 tracking-wider">
                    MESSAGE
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full bg-transparent border border-ink-600 text-cream-50 text-sm px-4 py-3 placeholder-ink-600 focus:outline-none focus:border-gold-400/50 transition-colors resize-none"
                  />
                </div>

                {/* Error message */}
                {status === 'error' && (
                  <p className="text-xs font-mono text-red-400">{errorMsg}</p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-cream-50 text-sm font-medium tracking-wide py-3 px-6 transition-colors duration-200 disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                  <Send size={14} />
                </button>

                {/* Setup hint — remove once EmailJS is configured */}
                {EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY' && (
                  <p className="text-xs font-mono text-ink-600 leading-relaxed">
                    ⚠ EmailJS not configured yet. See{' '}
                    <code className="text-ink-500">src/components/Contact.jsx</code>{' '}
                    for setup instructions.
                  </p>
                )}
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
