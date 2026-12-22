import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUp, Mail } from 'lucide-react'
import { cn } from '../lib/utils'

export default function ScrollFooterSection() {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [scrolledPixels, setScrolledPixels] = useState(0)
  const [archProgress, setArchProgress] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
        }
      },
      { threshold: 0.15 }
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Curved top mask rises and gently flattens as you scroll into the section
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
          {/* Availability Indicator (Delay 0ms) */}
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
            <span>Available for new projects</span>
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
                  {/* Animated lime-yellow highlight bar sweeping left-to-right */}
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

          {/* Subtitle (Delay 360ms) */}
          <p
            className={cn(
              'mt-6 sm:mt-8 text-[14.5px] sm:text-[15.5px] text-[#737373] max-w-[460px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
            style={{ transitionDelay: '360ms' }}
          >
            Now let&apos;s build something together. Tell me about your product, timeline, and goals.
          </p>

          {/* CTA Buttons (Delay 480ms) */}
          <div
            className={cn(
              'mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
            style={{ transitionDelay: '480ms' }}
          >
            <a
              href="https://cal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#EAFA50] hover:bg-[#E0F438] text-[#111111] px-7 py-3.5 text-[14px] font-medium tracking-[-0.01em] shadow-[0_6px_20px_rgba(234,250,80,0.3)] hover:shadow-[0_10px_26px_rgba(234,250,80,0.45)] hover:scale-[1.02] active:scale-[0.99] transition-all duration-200"
            >
              <span>Start a project</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="mailto:hello@samwrks.in"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white text-[#111111] border border-[#D4D4D4] hover:border-[#111111] px-7 py-3.5 text-[14px] font-medium tracking-[-0.01em] hover:scale-[1.02] active:scale-[0.99] transition-all duration-200"
            >
              <Mail className="size-4 text-[#737373] group-hover:text-[#111111] transition-colors" />
              <span>hello@samwrks.in</span>
            </a>
          </div>
        </div>

        {/* ── MINIMAL FOOTER BAR ── */}
        <footer className="max-w-[1320px] mx-auto mt-20 sm:mt-28 pt-8 border-t border-[#EFEFEF] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#737373]">
          <div>© 2026 Sameer Singh. All rights reserved.</div>

          <div className="flex items-center gap-6">
            <a
              href="https://x.com/samtwtss"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111111] transition-colors"
            >
              X (Twitter)
            </a>
            <a
              href="https://instagram.com/design.sameer"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111111] transition-colors"
            >
              Instagram
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#111111] font-medium hover:opacity-70 transition-opacity"
            >
              <span>Back to top</span>
              <ArrowUp className="size-3.5" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  )
}
