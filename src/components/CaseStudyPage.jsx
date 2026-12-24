import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { CASE_STUDIES } from '../data/caseStudies'
import { cn } from '../lib/utils'

function BrowserMockupFrame({ domain, children, dark = false }) {
  return (
    <div
      className={cn(
        'w-full rounded-[14px] overflow-hidden border',
        dark ? 'border-white/15 bg-[#1B1B1B]' : 'border-[#E5E5E5] bg-white'
      )}
    >
      {/* MacBook / macOS Browser Top Chrome */}
      <div
        className={cn(
          'h-10 px-4 flex items-center justify-between border-b',
          dark ? 'bg-[#1F1F1F] border-white/10' : 'bg-white border-[#E5E5E5]'
        )}
      >
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-[#FF5F56]" />
          <span className="size-3 rounded-full bg-[#FFBD2E]" />
          <span className="size-3 rounded-full bg-[#27C93F]" />
        </div>

        <div
          className={cn(
            'px-6 py-1 rounded-[6px] border text-[11.5px]',
            dark
              ? 'border-white/10 bg-[#141414] text-white/65'
              : 'border-[#E5E5E5] bg-[#FAFAFA] text-[#555555]'
          )}
        >
          {domain}
        </div>

        <div className="w-12" />
      </div>

      {children}
    </div>
  )
}

function TopToBottomShowcase({ study, onStartProject }) {
  const wrapperRef = useRef(null)
  const viewportRef = useRef(null)
  const imgRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [panY, setPanY] = useState(0)

  const totalScreens = study.totalScreens || 10

  useEffect(() => {
    const update = () => {
      const wrapper = wrapperRef.current
      const viewport = viewportRef.current
      const img = imgRef.current
      if (!wrapper || !viewport || !img) return

      const rect = wrapper.getBoundingClientRect()
      const totalScrollable = wrapper.offsetHeight - window.innerHeight
      if (totalScrollable <= 0) return

      const clamped = Math.min(1, Math.max(0, -rect.top / totalScrollable))
      const maxPan = Math.max(0, img.offsetHeight - viewport.clientHeight)

      setProgress(clamped)
      setPanY(clamped * maxPan)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [study.id])

  const currentScreen = Math.min(
    totalScreens,
    Math.max(1, Math.floor(progress * (totalScreens - 0.01)) + 1)
  )
  const paddedCurrent = String(currentScreen).padStart(2, '0')
  const paddedTotal = String(totalScreens).padStart(2, '0')

  return (
    <section
      ref={wrapperRef}
      className="relative w-full bg-[#141414] text-white h-[340vh]"
    >
      <div className="sticky top-0 h-screen w-full flex items-center px-6 sm:px-10 overflow-hidden">
        <div className="max-w-[1320px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: ( THE HOME PAGE, TOP TO BOTTOM ) + 01 / 10 Counter */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-white/55">
              ( The Home Page, Top to Bottom )
            </div>

            <div className="mt-4 text-[60px] sm:text-[76px] font-medium tracking-[-0.04em] leading-none tabular-nums">
              <span className="text-[#EAFA50]">{paddedCurrent}</span>
              <span className="text-white/90"> / {paddedTotal}</span>
            </div>

            <div className="mt-3 text-[11px] font-mono uppercase tracking-[0.16em] text-white/80">
              Screens
            </div>

            <p className="mt-5 text-[14.5px] text-white/70 leading-relaxed max-w-[290px]">
              Scroll to run through the whole page as it is live today on{' '}
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-white hover:text-[#EAFA50] transition-colors"
              >
                {study.domain}
              </a>
              .
            </p>
          </div>

          {/* Right Column: Browser Frame + Bottom Pill Bar */}
          <div className="lg:col-span-8 flex flex-col items-center">
            <BrowserMockupFrame domain={study.domain}>
              {/* Scroll-driven Full-Page Screenshot Viewport */}
              <div
                ref={viewportRef}
                className="relative h-[50vh] sm:h-[60vh] w-full overflow-hidden bg-white"
              >
                <img
                  ref={imgRef}
                  src={study.fullPageImage}
                  alt={`${study.domain} full homepage`}
                  onLoad={() => window.dispatchEvent(new Event('resize'))}
                  className="w-full h-auto block will-change-transform transition-transform duration-75 ease-out"
                  style={{ transform: `translate3d(0, -${panY}px, 0)` }}
                />
              </div>
            </BrowserMockupFrame>

            {/* Bottom Floating Pill Controls (Zero Shadow) */}
            <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 p-1.5 rounded-full bg-[#1C1C1C] border border-white/15">
              <button
                type="button"
                onClick={onStartProject}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#EAFA50] hover:bg-[#E0F438] text-[#111111] px-5 py-2.5 text-[13px] font-medium transition-colors"
              >
                <span>Let&apos;s start a project</span>
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-transparent hover:bg-white/10 text-white border border-white/15 px-5 py-2.5 text-[13px] font-medium transition-colors"
              >
                <span>View live site</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function CaseStudyPage({ studyId, onNavigate }) {
  const study = CASE_STUDIES.find((c) => c.id === studyId) || CASE_STUDIES[0]
  const nextStudy = CASE_STUDIES.find((c) => c.id === study.nextId) || CASE_STUDIES[0]

  return (
    <article className="min-h-screen w-full bg-[#FAFAFA] text-[#111111]">
      {/* ── TOP STICKY BAR: BACK TO HOME + CASE STUDY 1 / 2 SWITCHER ── */}
      <header className="sticky top-0 z-30 w-full bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#EAEAEA]">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-[#555555] hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center gap-2">
            {CASE_STUDIES.map((item) => {
              const active = item.id === study.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    'px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors border',
                    active
                      ? 'bg-[#EAFA50] text-[#111111] border-[#111111]/15'
                      : 'bg-white text-[#555555] border-[#E2E2E2] hover:border-[#111111] hover:text-[#111111]'
                  )}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>
      </header>

      {/* ── 1. SPLIT HERO HEADER ── */}
      <section className="max-w-[1160px] mx-auto px-6 sm:px-10 pt-14 sm:pt-20 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#737373] mb-4">
              <span className="size-2 rounded-full bg-[#EAFA50] border border-[#111111]/20" />
              <span>{study.brand}</span>
            </div>
            <h1 className="text-[clamp(2rem,4vw,3.15rem)] font-medium tracking-[-0.03em] leading-[1.12] text-[#111111]">
              {study.title}
            </h1>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4 text-[14.5px] text-[#555555] leading-relaxed lg:pt-7">
            {study.intro.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            <div className="pt-2">
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#EAFA50] hover:bg-[#E0F438] text-[#111111] px-5 py-2.5 text-[12.5px] font-medium transition-colors"
              >
                <span>View Live Demo</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* ── 2. 4-COLUMN METADATA STRIP ── */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-[#E5E5E5]">
          {study.meta.map((m) => (
            <div key={m.label}>
              <div className="text-[11px] uppercase tracking-[0.12em] text-[#888888] mb-1">
                {m.label}
              </div>
              <div className="text-[14px] font-medium text-[#111111]">{m.value}</div>
            </div>
          ))}
        </div>

        {/* ── 3. FULL-WIDTH HERO SHOWCASE IMAGE + 3-COL CONTEXT ── */}
        <div className="mt-10">
          <BrowserMockupFrame domain={study.domain}>
            <div className="aspect-[16/10] w-full overflow-hidden bg-white">
              <img
                src={study.heroImage}
                alt={study.title}
                className="w-full h-full object-cover scale-[1.22]"
                style={{ objectPosition: study.heroImagePosition || '50% 50%' }}
              />
            </div>
          </BrowserMockupFrame>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {study.contextColumns.map((col) => (
            <div key={col.title} className="p-5 rounded-[16px] bg-white border border-[#EAEAEA]">
              <div className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#111111] mb-2">
                {col.title}
              </div>
              <p className="text-[13.5px] text-[#666666] leading-relaxed">{col.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 4. DARK EDITORIAL CRITIQUE BAND ── */}
      <section className="w-full bg-[#141414] text-white py-20 sm:py-28 px-6 sm:px-10 mt-10">
        <div className="max-w-[1040px] mx-auto">
          <p className="text-[clamp(1.35rem,2.6vw,2.15rem)] font-normal tracking-[-0.02em] leading-[1.35] text-white/90 max-w-[760px]">
            {study.critiqueStatement}
          </p>

          <div className="mt-12">
            <BrowserMockupFrame domain={study.domain}>
              <div className="aspect-[16/9] w-full overflow-hidden bg-white">
                <img
                  src={study.critiqueImage}
                  alt="Audit visual"
                  className="w-full h-full object-cover scale-[1.22]"
                  style={{ objectPosition: study.critiqueImagePosition || '50% 50%' }}
                />
              </div>
            </BrowserMockupFrame>
          </div>
          <p className="mt-4 text-[12.5px] text-white/60">{study.critiqueCaption}</p>
        </div>
      </section>

      {/* ── 5. 3-COLUMN KEY DECISIONS ── */}
      <section className="max-w-[1160px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-14 border-b border-[#EAEAEA]">
          {study.decisions.map((d) => (
            <div key={d.title}>
              <h2 className="text-[15px] font-semibold text-[#111111] mb-2">{d.title}</h2>
              <p className="text-[13.5px] text-[#666666] leading-relaxed">{d.text}</p>
            </div>
          ))}
        </div>

        {/* ── 6. ANNOTATED WALKTHROUGH FRAMES ── */}
        <div className="mt-14 flex flex-col gap-12 sm:gap-16">
          {study.walkthrough.map((item, idx) => (
            <figure key={idx} className="flex flex-col gap-3">
              <BrowserMockupFrame domain={study.domain}>
                <div className="aspect-[16/9] w-full overflow-hidden bg-white">
                  <img
                    src={item.image}
                    alt={item.caption}
                    className="w-full h-full object-cover scale-[1.22]"
                    style={{ objectPosition: item.position || '50% 50%' }}
                  />
                </div>
              </BrowserMockupFrame>
              <figcaption className="text-[12.5px] text-[#737373]">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── 7. LIVE EXPERIENCE: TOP-TO-BOTTOM SCROLLABLE BROWSER SHOWCASE ── */}
      <div className="w-full bg-[#141414] pt-14 sm:pt-16 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto text-[12px] font-mono uppercase tracking-[0.14em] text-white/60">
          {study.afterLabel}
        </div>
      </div>

      <TopToBottomShowcase
        study={study}
        onStartProject={() => {
          onNavigate('home')
          setTimeout(() => {
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
          }, 350)
        }}
      />

      {/* ── 8. EXPECTED IMPACT & NEXT CASE STUDY ── */}
      <section className="w-full bg-white border-t border-[#EAEAEA] py-16 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1160px] mx-auto">
          {/* Expected Impact */}
          <div>
            <h2 className="text-[clamp(1.6rem,3vw,2.4rem)] font-medium tracking-[-0.03em] text-[#111111] mb-8">
              {study.impactTitle}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {study.impactStats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-6 rounded-[18px] bg-[#FAFAFA] border border-[#EAEAEA]"
                >
                  <div className="text-[36px] sm:text-[42px] font-medium tracking-[-0.03em] text-[#111111]">
                    {stat.value}
                  </div>
                  <p className="mt-2 text-[13.5px] text-[#666666]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── 8. NEXT CASE STUDY TRANSITION CARD ── */}
          <div className="mt-16 pt-12 border-t border-[#EAEAEA] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#737373] mb-1">
                Next Case Study
              </div>
              <div className="text-[22px] sm:text-[26px] font-medium tracking-tight text-[#111111]">
                {nextStudy.label} — {nextStudy.brand}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate(nextStudy.id)}
              className="group inline-flex self-start sm:self-auto items-center gap-3 rounded-full bg-[#EAFA50] hover:bg-[#E0F438] text-[#111111] px-7 py-3.5 text-[14px] font-medium transition-colors"
            >
              <span>Read {nextStudy.label}</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
    </article>
  )
}
