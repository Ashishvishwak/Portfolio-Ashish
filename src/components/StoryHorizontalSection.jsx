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
      {/* Sticky full-height viewport that translates cards horizontally on vertical scroll */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden py-10">
        {/* ── SECTION HEADER ── */}
        <div className="w-full max-w-[1380px] mx-auto px-6 sm:px-10 mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-[clamp(1.85rem,3.8vw,3.4rem)] font-normal tracking-[-0.035em] leading-[1.1] text-[#111111]">
            Building for the web for 4+ years.
          </h2>

          <a
            href="#work"
            className="inline-flex self-start sm:self-auto items-center gap-2.5 rounded-full bg-[#111111] hover:bg-[#222222] text-white px-5 py-2.5 text-[11px] font-mono uppercase tracking-[0.14em] transition-colors shrink-0"
          >
            <span className="size-1.5 rounded-full bg-[#EAFA50]" />
            <span>The Full Story</span>
          </a>
        </div>

        {/* ── HORIZONTAL CARD TRACK ── */}
        <div ref={viewportRef} className="w-full overflow-hidden px-6 sm:px-10">
          <div
            ref={trackRef}
            className="flex items-stretch gap-5 sm:gap-6 w-max will-change-transform transition-transform duration-75 ease-out"
            style={{ transform: `translate3d(-${translateX}px, 0, 0)` }}
          >
            {/* Card 1: Grayscale Portrait Photo Placeholder */}
            <article className="relative w-[300px] sm:w-[350px] lg:w-[375px] h-[420px] sm:h-[470px] shrink-0 overflow-hidden bg-[#E5E5E5] group">
              <img
                src="/avatar.jpg"
                alt="Portrait placeholder"
                className="w-full h-full object-cover grayscale contrast-110 transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4 text-white font-mono text-[10.5px] uppercase tracking-[0.12em] leading-relaxed">
                <div>
                  <div>Sameer</div>
                  <div>Singh</div>
                </div>
                <div className="text-right text-white/85">
                  <div>Full Stack Developer &amp;</div>
                  <div>UI Designer</div>
                </div>
              </div>
            </article>

            {/* Card 2: Lime-Yellow Quote Card */}
            <article className="w-[300px] sm:w-[350px] lg:w-[375px] h-[420px] sm:h-[470px] shrink-0 bg-[#D9FF2F] text-[#111111] p-7 sm:p-8 flex flex-col justify-between">
              <p className="text-[21px] sm:text-[24px] font-normal leading-[1.32] tracking-[-0.02em]">
                I&apos;m dedicated to delivering high-quality work, solving challenges, and creating
                user-friendly solutions.
              </p>
              <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#111111]/80">
                — Sameer
              </div>
            </article>

            {/* Card 3: Stone Stat Card */}
            <article className="w-[300px] sm:w-[350px] lg:w-[375px] h-[420px] sm:h-[470px] shrink-0 bg-[#E4E2DC] text-[#111111] p-7 sm:p-8 flex flex-col justify-end">
              <div className="text-[68px] sm:text-[84px] font-medium tracking-[-0.045em] leading-none">
                80+
              </div>
              <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#555555]">
                Projects delivered in 4 years
              </div>
            </article>

            {/* Card 4: Minimal Character / Image Placeholder Card */}
            <article className="w-[300px] sm:w-[350px] lg:w-[375px] h-[420px] sm:h-[470px] shrink-0 bg-[#F3F2EE] text-[#111111] p-8 flex flex-col items-center justify-center relative overflow-hidden">
              <svg
                viewBox="0 0 180 200"
                className="w-44 h-48 text-[#111111]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* Hair */}
                <path
                  d="M42 74C38 44 62 24 96 24C128 24 146 42 146 66C146 74 138 78 130 76C116 68 82 64 56 76C48 79 44 78 42 74Z"
                  fill="currentColor"
                />
                {/* Face outline */}
                <path
                  d="M52 76C52 114 66 146 95 148C122 150 134 124 134 78"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {/* Ear */}
                <path
                  d="M52 94C42 94 38 104 42 114C45 121 52 120 56 116"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {/* Eyes */}
                <circle cx="82" cy="96" r="4.5" fill="currentColor" />
                <circle cx="114" cy="96" r="4.5" fill="currentColor" />
                {/* Nose */}
                <path
                  d="M100 94L104 110L95 112"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Smile */}
                <path
                  d="M84 124C92 132 106 132 112 123"
                  stroke="currentColor"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#737373]">
                Image Placeholder
              </span>
            </article>

            {/* Card 5: Demo Image Placeholder Card (revealed on horizontal scroll) */}
            <article className="relative w-[300px] sm:w-[350px] lg:w-[375px] h-[420px] sm:h-[470px] shrink-0 overflow-hidden bg-[#141414] group">
              <img
                src="/vestige.jpg"
                alt="Editorial workspace placeholder"
                className="w-full h-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#EAFA50] mb-1.5">
                  Craft &amp; Motion
                </div>
                <p className="text-[18px] font-normal leading-snug">
                  Pixel-accurate interfaces built for speed and delight.
                </p>
              </div>
            </article>

            {/* Card 6: Final Horizontal Card */}
            <article className="w-[300px] sm:w-[350px] lg:w-[375px] h-[420px] sm:h-[470px] shrink-0 bg-[#111111] text-white p-7 sm:p-8 flex flex-col justify-between">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#EAFA50]">
                04 / Always Learning
              </div>
              <div>
                <div className="text-[48px] sm:text-[56px] font-medium tracking-[-0.04em] leading-none">
                  100%
                </div>
                <p className="mt-3 text-[14px] text-white/75 leading-relaxed">
                  Focused on clean architecture, interactive 3D, and measurable product impact.
                </p>
              </div>
            </article>
          </div>
        </div>

        {/* Subtle horizontal scroll progress bar */}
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
