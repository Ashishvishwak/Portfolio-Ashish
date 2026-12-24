import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { CASE_STUDIES } from '../data/caseStudies'
import { cn } from '../lib/utils'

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
        <div className="mt-10 rounded-[20px] overflow-hidden border border-[#E5E5E5] bg-[#EFEFEF] aspect-[16/10]">
          <img
            src={study.heroImage}
            alt={study.title}
            className="w-full h-full object-cover object-top"
          />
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

      {/* ── 4. DARK EDITORIAL CRITIQUE BAND (MATCHING PDF MID-SECTION) ── */}
      <section className="w-full bg-[#141414] text-white py-20 sm:py-28 px-6 sm:px-10 mt-10">
        <div className="max-w-[1040px] mx-auto">
          <p className="text-[clamp(1.35rem,2.6vw,2.15rem)] font-normal tracking-[-0.02em] leading-[1.35] text-white/90 max-w-[760px]">
            {study.critiqueStatement}
          </p>

          <div className="mt-12 rounded-[20px] overflow-hidden border border-white/15 bg-[#1E1E1E] aspect-[16/9]">
            <img
              src={study.critiqueImage}
              alt="Audit visual"
              className="w-full h-full object-cover object-top"
            />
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
              <div className="rounded-[20px] overflow-hidden border border-[#E5E5E5] bg-[#EFEFEF] aspect-[16/9]">
                <img
                  src={item.image}
                  alt={item.caption}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="text-[12.5px] text-[#737373]">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── 7. AFTER THE REDESIGN & EXPECTED IMPACT ── */}
      <section className="w-full bg-white border-t border-[#EAEAEA] py-16 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1160px] mx-auto">
          <div className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#737373] mb-6">
            {study.afterLabel}
          </div>

          <div className="rounded-[20px] overflow-hidden border border-[#E5E5E5] bg-[#EFEFEF] aspect-[16/9]">
            <img
              src={study.afterImage}
              alt="After the redesign"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Expected Impact */}
          <div className="mt-16 pt-12 border-t border-[#EAEAEA]">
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
