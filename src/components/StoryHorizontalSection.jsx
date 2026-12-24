import { useEffect, useRef, useState } from 'react'

export default function StoryHorizontalSection() {
  const wrapperRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const [translateX, setTranslateX] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateScroll = () => {
      const wrapper = wrapperRef.current
      const viewport = viewportRef.current
      const track = trackRef.current
      if (!wrapper || !viewport || !track) return

      const rect = wrapper.getBoundingClientRect()
      const totalScrollable = wrapper.offsetHeight - window.innerHeight
      if (totalScrollable <= 0) return

      const rawProgress = -rect.top / totalScrollable
      const clamped = Math.min(1, Math.max(0, rawProgress))
      const maxTranslate = Math.max(0, track.scrollWidth - viewport.clientWidth + 48)

      setProgress(clamped)
      setTranslateX(clamped * maxTranslate)
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll)
    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [])

  return (
    <section
      ref={wrapperRef}
      id="story"
      className="relative z-20 w-full bg-[#FAFAFA] text-[#111111] h-[250vh]"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden py-10">
        {/* ── SECTION HEADER ── */}
        <div className="w-full max-w-[1380px] mx-auto px-6 sm:px-10 mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-[clamp(1.85rem,3.8vw,3.4rem)] font-normal tracking-[-0.035em] leading-[1.1] text-[#111111]">
            From backend PHP to GSAP motion.
          </h2>

          <a
            href="#contact"
            className="inline-flex self-start sm:self-auto items-center gap-2.5 rounded-full bg-[#111111] hover:bg-[#222222] text-white px-5 py-2.5 text-[11px] font-mono uppercase tracking-[0.14em] transition-colors shrink-0"
          >
            <span className="size-1.5 rounded-full bg-[#EAFA50]" />
            <span>Experience &amp; Story</span>
          </a>
        </div>

        {/* ── HORIZONTAL CARD TRACK ── */}
        <div ref={viewportRef} className="w-full overflow-hidden px-6 sm:px-10">
          <div
            ref={trackRef}
            className="flex items-stretch gap-5 sm:gap-6 w-max will-change-transform transition-transform duration-75 ease-out"
            style={{ transform: `translate3d(-${translateX}px, 0, 0)` }}
          >
            {/* Card 1: Portrait Photo */}
            <article className="relative w-[300px] sm:w-[350px] lg:w-[375px] h-[420px] sm:h-[470px] shrink-0 overflow-hidden bg-[#E5E5E5] group">
              <img
                src="/projects/ashish.jpg"
                alt="Ashish Vishwakarma"
                className="w-full h-full object-cover grayscale contrast-110 transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4 text-white font-mono text-[10.5px] uppercase tracking-[0.12em] leading-relaxed">
                <div>
                  <div>Ashish</div>
                  <div>Vishwakarma</div>
                </div>
                <div className="text-right text-white/85">
                  <div>Full-Stack Web</div>
                  <div>Developer</div>
                </div>
              </div>
            </article>

            {/* Card 2: Lime-Yellow Quote Card */}
            <article className="w-[300px] sm:w-[350px] lg:w-[375px] h-[420px] sm:h-[470px] shrink-0 bg-[#D9FF2F] text-[#111111] p-7 sm:p-8 flex flex-col justify-between">
              <p className="text-[20px] sm:text-[23px] font-normal leading-[1.34] tracking-[-0.02em]">
                I take a website from backend fixes and custom PHP logic through to polished,
                animation-driven frontends using GSAP and Locomotive Scroll.
              </p>
              <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#111111]/80">
                — Ashish · Ahmednagar, MH
              </div>
            </article>

            {/* Card 3: Stone Stat Card */}
            <article className="w-[300px] sm:w-[350px] lg:w-[375px] h-[420px] sm:h-[470px] shrink-0 bg-[#E4E2DC] text-[#111111] p-7 sm:p-8 flex flex-col justify-between">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#555555]">
                Webzsol + Freelance + Creative
              </div>
              <div>
                <div className="text-[68px] sm:text-[84px] font-medium tracking-[-0.045em] leading-none">
                  19+
                </div>
                <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#555555]">
                  Live websites &amp; builds shipped
                </div>
              </div>
            </article>

            {/* Card 4: Webzsol Experience Card */}
            <article className="w-[300px] sm:w-[350px] lg:w-[375px] h-[420px] sm:h-[470px] shrink-0 bg-[#F3F2EE] text-[#111111] p-7 sm:p-8 flex flex-col justify-between">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#737373]">
                Experience · 2024 – Present
              </div>
              <div>
                <h3 className="text-[24px] font-medium tracking-tight leading-snug">
                  Junior Web Developer at Webzsol, Mumbai
                </h3>
                <p className="mt-3 text-[14px] text-[#555555] leading-relaxed">
                  Developing and maintaining live WordPress client sites, custom PHP functionality,
                  and responsive frontend fixes.
                </p>
              </div>
            </article>

            {/* Card 5: Live Creative Build Screenshot Card */}
            <article className="relative w-[300px] sm:w-[350px] lg:w-[375px] h-[420px] sm:h-[470px] shrink-0 overflow-hidden bg-[#141414] group">
              <img
                src="/projects/exoape-clone.png"
                alt="Exoape Clone GSAP build"
                className="w-full h-full object-cover object-top opacity-85 transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#EAFA50] mb-1.5">
                  Education · SPPU
                </div>
                <p className="text-[18px] font-normal leading-snug">
                  Pursuing MCA (1st year completed) · English, Hindi, Marathi.
                </p>
              </div>
            </article>

            {/* Card 6: Services Card */}
            <article className="w-[300px] sm:w-[350px] lg:w-[375px] h-[420px] sm:h-[470px] shrink-0 bg-[#111111] text-white p-7 sm:p-8 flex flex-col justify-between">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#EAFA50]">
                Services &amp; Process
              </div>
              <ul className="flex flex-col gap-2.5 text-[14.5px] text-white/85">
                <li>01. WordPress &amp; Plugin Customization</li>
                <li>02. Custom PHP Development</li>
                <li>03. Design to Deployment</li>
                <li>04. GSAP &amp; Locomotive Motion</li>
                <li>05. E-commerce Frontends</li>
              </ul>
            </article>
          </div>
        </div>

        {/* Horizontal scroll progress bar */}
        <div className="w-full max-w-[1380px] mx-auto px-6 sm:px-10 mt-7">
          <div className="w-full h-px bg-[#E5E5E5] relative overflow-hidden">
            <div
              className="h-full bg-[#111111] transition-all duration-75"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
