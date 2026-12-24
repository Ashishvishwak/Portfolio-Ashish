import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUp, Check, Loader2, Mail, MapPin } from 'lucide-react'
import { cn } from '../lib/utils'
import BrandLogo from './BrandLogo'

const PROJECT_TYPES = [
  'WordPress / PHP',
  'Frontend & GSAP',
  'E-commerce',
  'Full Website',
]

export default function ScrollFooterSection() {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [scrolledPixels, setScrolledPixels] = useState(0)
  const [archProgress, setArchProgress] = useState(0)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0])
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const y = Math.round(window.scrollY)
      setScrolledPixels(y)

      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.85)))
      setArchProgress(p)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim() || submitting) return

    setSubmitting(true)
    setError('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'd291a95f-a3a6-45c2-837b-359a1eef1cec',
          subject: `[${projectType}] Portfolio Inquiry from ${name}`,
          from_name: 'Ashish Vishwakarma Portfolio',
          name: name.trim(),
          email: email.trim(),
          project_type: projectType,
          message: message.trim(),
        }),
      })

      const data = await response.json()
      if (data.success) {
        setSubmitted(true)
        setName('')
        setEmail('')
        setMessage('')
      } else {
        setError(data.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setError('Network error. Please try again or email vishwakarmaashish1320@gmail.com.')
    } finally {
      setSubmitting(false)
    }
  }

  const curveControlY = 12 + archProgress * 44

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-30 w-full bg-[#FAFAFA] text-[#111111] pt-10"
    >
      {/* ── CURVED WHITE ARCH MASK RISING UP ── */}
      <div className="relative w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="w-full h-14 sm:h-24 block"
          aria-hidden="true"
        >
          <path
            d={`M0,88 Q720,${curveControlY} 1440,88 L1440,90 L0,90 Z`}
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* ── MAIN WHITE CONTENT AREA ── */}
      <div className="w-full bg-white pt-14 pb-20 sm:pt-20 sm:pb-28 px-6 sm:px-10">
        <div className="max-w-[980px] mx-auto text-center flex flex-col items-center">
          {/* Availability Indicator */}
          <div
            className={cn(
              'inline-flex items-center gap-2.5 text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.18em] text-[#555555] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
            style={{ transitionDelay: '0ms' }}
          >
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
            </span>
            <span>Available for new projects · Ahmednagar, MH</span>
          </div>

          {/* Masked Staggered Headline with Live Scroll Pixel Counter */}
          <h2 className="mt-8 sm:mt-10 text-[clamp(2.25rem,5.4vw,4.75rem)] font-medium tracking-[-0.035em] leading-[1.16] text-[#111111]">
            <span className="block overflow-hidden pb-1">
              <span
                className={cn(
                  'block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
                )}
                style={{ transitionDelay: '120ms' }}
              >
                You&apos;ve scrolled
              </span>
            </span>

            <span className="block overflow-hidden pb-2">
              <span
                className={cn(
                  'block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
                )}
                style={{ transitionDelay: '240ms' }}
              >
                <span className="relative inline-block px-2 sm:px-3 mx-1">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 bottom-1 top-2 bg-[#EAFA50] -z-0 origin-left transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
                      inView ? 'scale-x-100' : 'scale-x-0'
                    )}
                    style={{ transitionDelay: '420ms' }}
                  />
                  <span className="relative z-10 tabular-nums">
                    {scrolledPixels.toLocaleString()}
                  </span>
                </span>{' '}
                pixels to get here.
              </span>
            </span>
          </h2>

          <p
            className={cn(
              'mt-6 text-[14.5px] sm:text-[15.5px] text-[#737373] max-w-[490px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
            style={{ transitionDelay: '360ms' }}
          >
            Let&apos;s build something. Have a project or a role in mind? Send a message and I&apos;ll
            reply within 24 hours.
          </p>
        </div>

        {/* ── CONTACT FORM (FLAT 1PX-BORDERED, ZERO SHADOW) ── */}
        <div
          className={cn(
            'max-w-[780px] mx-auto mt-12 p-6 sm:p-10 rounded-[24px] bg-[#FAFAFA] border border-[#E5E5E5] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
          style={{ transitionDelay: '440ms' }}
        >
          {submitted ? (
            <div className="py-10 text-center flex flex-col items-center gap-3">
              <div className="size-12 rounded-full bg-[#EAFA50] text-[#111111] flex items-center justify-center">
                <Check className="size-5" />
              </div>
              <h3 className="text-xl font-medium text-[#111111]">Message sent!</h3>
              <p className="text-[14px] text-[#737373] max-w-[400px]">
                Thanks for reaching out. Your inquiry has been delivered and I&apos;ll reply within
                24 hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 px-5 py-2 rounded-full border border-[#D4D4D4] bg-white text-[13px] font-medium hover:border-[#111111] transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#EAEAEA]">
                <div className="flex items-center gap-3">
                  <div className="group/logo size-10 rounded-[12px] bg-[#EAFA50] text-[#111111] flex items-center justify-center transition-transform duration-300 hover:scale-105">
                    <BrandLogo animated className="size-6" />
                  </div>
                  <div>
                    <div className="text-[14px] font-medium text-[#111111]">Let&apos;s build something</div>
                    <div className="text-[12px] text-[#737373]">Reply within 24 hours</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-name" className="text-[12px] font-medium text-[#555555]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-11 px-4 rounded-[12px] bg-white border border-[#E2E2E2] focus:border-[#111111] focus:outline-none text-[14px] text-[#111111] placeholder:text-[#A3A3A3] transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-email" className="text-[12px] font-medium text-[#555555]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full h-11 px-4 rounded-[12px] bg-white border border-[#E2E2E2] focus:border-[#111111] focus:outline-none text-[14px] text-[#111111] placeholder:text-[#A3A3A3] transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-medium text-[#555555]">Project type</span>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((type) => {
                    const active = projectType === type
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setProjectType(type)}
                        className={cn(
                          'px-4 py-2 rounded-full text-[12.5px] font-medium border transition-colors',
                          active
                            ? 'bg-[#EAFA50] text-[#111111] border-[#111111]/20'
                            : 'bg-white text-[#555555] border-[#E2E2E2] hover:border-[#111111]'
                        )}
                      >
                        {type}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="text-[12px] font-medium text-[#555555]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project, timeline, and goals..."
                  className="w-full p-4 rounded-[14px] bg-white border border-[#E2E2E2] focus:border-[#111111] focus:outline-none text-[14px] text-[#111111] placeholder:text-[#A3A3A3] resize-y transition-colors"
                />
              </div>

              {error && (
                <p role="alert" className="text-[13px] text-red-600">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <div className="flex flex-wrap items-center gap-4 text-[12.5px] text-[#737373]">
                  <a
                    href="mailto:vishwakarmaashish1320@gmail.com"
                    className="inline-flex items-center gap-1.5 hover:text-[#111111] transition-colors"
                  >
                    <Mail className="size-3.5" />
                    <span>vishwakarmaashish1320@gmail.com</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5" />
                    <span>Ahmednagar, Maharashtra</span>
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex self-start sm:self-auto items-center justify-center gap-3 rounded-full bg-[#EAFA50] hover:bg-[#E0F438] disabled:opacity-60 disabled:cursor-not-allowed text-[#111111] px-7 py-3.5 text-[14px] font-medium tracking-[-0.01em] hover:scale-[1.02] active:scale-[0.99] transition-all duration-200"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send message</span>
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* ── MINIMAL FOOTER BAR ── */}
        <footer className="max-w-[1320px] mx-auto mt-20 sm:mt-24 pt-8 border-t border-[#EFEFEF] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#737373]">
          <div className="flex items-center gap-2.5">
            <BrandLogo className="size-6 text-[#111111]" />
            <span>© 2026 Ashish Vishwakarma</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#work" className="hover:text-[#111111] transition-colors">
              Work
            </a>
            <a href="#about" className="hover:text-[#111111] transition-colors">
              About
            </a>
            <a href="#story" className="hover:text-[#111111] transition-colors">
              Story
            </a>
            <a
              href="https://github.com/Ashishvishwak"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111111] transition-colors"
            >
              GitHub
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-[#111111] font-medium hover:opacity-70 transition-opacity"
            >
              <span>Back to top</span>
              <ArrowUp className="size-3.5" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
