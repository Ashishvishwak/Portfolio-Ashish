import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { cn } from '../lib/utils'

// Replace these demo images and copy with your own projects anytime
const DEMO_PROJECTS = [
  {
    id: 'vector',
    title: 'Vector Workflow Engine',
    category: 'SaaS Product & Web',
    year: '2026',
    span: 'lg:col-span-7',
    aspect: 'aspect-[16/10]',
    image: '/vector_hero.jpg',
    summary:
      'End-to-end product redesign and marketing site for an enterprise workflow automation platform.',
  },
  {
    id: 'vestige',
    title: 'VESTIGE® Studio',
    category: 'Brand Identity & Editorial',
    year: '2025',
    span: 'lg:col-span-5',
    aspect: 'aspect-[4/3] lg:aspect-[11/10]',
    image: '/vestige.jpg',
    summary:
      'Minimalist digital flagship and art direction system crafted for a modern creative agency.',
  },
  {
    id: 'horizon',
    title: 'Horizon Outdoor',
    category: 'Mobile App & Design System',
    year: '2025',
    span: 'lg:col-span-5',
    aspect: 'aspect-[4/3] lg:aspect-[11/10]',
    image: '/desert_bg.jpg',
    summary:
      'Activity tracking experience balancing high-contrast telemetry with calm, tactile visuals.',
  },
  {
    id: 'studio-portrait',
    title: 'Sameer — Personal Archive',
    category: 'Art Direction & 3D',
    year: '2026',
    span: 'lg:col-span-7',
    aspect: 'aspect-[16/10]',
    image: '/avatar.jpg',
    summary:
      'Experimental 3D interactions, micro-animations, and typographic explorations for the web.',
  },
]

function ProjectCard({ project, index, onSelect }) {
  const cardRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <article
      ref={cardRef}
      style={{ transitionDelay: `${(index % 2) * 120}ms` }}
      className={cn(
        project.span,
        'group flex flex-col transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      )}
    >
      {/* Clean image card — text is hidden until hover */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className={cn(
          'relative w-full overflow-hidden rounded-[24px] bg-[#EFEFEF] border border-[#E8E8E8] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]',
          project.aspect
        )}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className={cn(
            'w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
            inView ? 'scale-100' : 'scale-110',
            'group-hover:scale-[1.05]'
          )}
        />

        {/* Smooth bottom gradient overlay that appears on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

        {/* Hover-revealed text & action pill rising up */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-7 flex items-end justify-between gap-4 translate-y-5 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
          <div className="text-white">
            <div className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.08em] text-white/75 mb-1.5">
              <span>{project.category}</span>
              <span>•</span>
              <span>{project.year}</span>
            </div>
            <h3 className="text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] leading-tight">
              {project.title}
            </h3>
          </div>

          <div className="shrink-0 size-11 rounded-full bg-[#EAFA50] text-[#111111] flex items-center justify-center shadow-[0_10px_25px_rgba(234,250,80,0.4)] transition-transform duration-300 group-hover:scale-105">
            <ArrowUpRight className="size-5" />
          </div>
        </div>
      </button>
    </article>
  )
}

export default function WorkSection() {
  const sectionRef = useRef(null)
  const [scrollLift, setScrollLift] = useState(48)
  const [activeProject, setActiveProject] = useState(null)

  // Continuous scroll-up reveal as the user scrolls from the Hero into Section 2
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      // Progress 0 -> 1 as top of Section 2 travels from bottom of viewport to upper third
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.75)))
      setScrollLift((1 - progress) * 56)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!activeProject) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeProject])

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative z-20 w-full bg-[#FAFAFA] text-[#111111] pt-10 pb-24 sm:pt-14 sm:pb-32 px-6 sm:px-10"
    >
      <div
        className="max-w-[1320px] mx-auto transition-transform duration-150 ease-out"
        style={{ transform: `translate3d(0, ${scrollLift}px, 0)` }}
      >
        {/* ── ASYMMETRIC EDITORIAL IMAGE GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {DEMO_PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </div>

      {/* ── MINIMAL PROJECT PREVIEW MODAL ── */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[820px] rounded-[28px] bg-[#FAFAFA] border border-[#E5E5E5] overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-10 size-10 rounded-full bg-white/90 hover:bg-[#EAFA50] text-[#111111] flex items-center justify-center shadow-sm transition-colors"
            >
              <X className="size-4" />
            </button>

            <div className="aspect-[16/9] w-full bg-[#EFEFEF] overflow-hidden">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[12px] text-[#737373] mb-1">
                  <span>{activeProject.category}</span>
                  <span>•</span>
                  <span>{activeProject.year}</span>
                </div>
                <h3 className="text-2xl font-medium tracking-tight text-[#111111]">
                  {activeProject.title}
                </h3>
                <p className="text-[14px] text-[#737373] mt-1.5 max-w-[560px]">
                  {activeProject.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
