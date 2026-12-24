import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { cn } from '../lib/utils'

// Live screenshots captured from Ashish Vishwakarma's portfolio URLs in content.md
const PROJECTS = [
  {
    id: 'obys-agency',
    caseStudyId: 'case-study-1',
    title: 'Obys Agency Clone',
    category: 'Creative Frontend',
    year: '2025',
    stack: 'HTML · Tailwind CSS · JavaScript · GSAP · Locomotive Scroll',
    url: 'https://obys-agency1.netlify.app',
    image: '/projects/obys-agency.png',
    summary:
      'Pixel-perfect recreation of the Obys Agency site featuring smooth scroll, parallax, and choreographed GSAP motion.',
  },
  {
    id: 'gearo-ecommerce',
    caseStudyId: 'case-study-2',
    title: 'Gearo E-commerce',
    category: 'E-commerce Frontend',
    year: '2025',
    stack: 'HTML · CSS · JavaScript · Swiper.js',
    url: 'https://gearo-e-commerce.netlify.app',
    image: '/projects/gearo-ecommerce.png',
    summary:
      'E-commerce storefront with product browsing, live search, interactive Swiper.js carousels, and a clean checkout flow.',
  },
  {
    id: 'exoape-clone',
    caseStudyId: 'case-study-1',
    title: 'Exoape Clone',
    category: 'Motion & Scroll UI',
    year: '2025',
    stack: 'GSAP · ScrollTrigger · Motion Design',
    url: 'https://exoape-clone-404.netlify.app',
    image: '/projects/exoape-clone.png',
    summary:
      'Animation-heavy recreation focused on scroll-based interactions, image transitions, and fluid motion design.',
  },
  {
    id: 'kdk-chaai',
    caseStudyId: 'case-study-2',
    title: 'KDK Chaai',
    category: 'Freelance Brand & Web',
    year: '2025',
    stack: 'Frontend Design · Responsive UI · Netlify',
    url: 'https://kdkchaai.netlify.app',
    image: '/projects/kdk-chaai.png',
    summary:
      'Custom brand and website build for a tea & hospitality client, designed and deployed end-to-end.',
  },
  {
    id: 'langoor-designs',
    caseStudyId: 'case-study-1',
    title: 'Langoor Designs',
    category: 'Freelance Client Site',
    year: '2025',
    stack: 'WordPress · Custom Layout · Responsive Fixes',
    url: 'https://langoordesigns.com',
    image: '/projects/langoor-designs.png',
    summary:
      'Live client website built for a design and interiors studio, balancing visual showcase with fast loading.',
  },
  {
    id: 'managemygyms',
    caseStudyId: 'case-study-2',
    title: 'ManageMyGyms',
    category: 'SaaS & Business Web',
    year: '2025',
    stack: 'Full-Stack Web · Custom UI · Deployment',
    url: 'https://managemygyms.com',
    image: '/projects/managemygyms.png',
    summary:
      'Business web presence and product showcase for a gym management platform serving fitness studios.',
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

  const isRightColumn = index % 2 === 1

  return (
    <article
      ref={cardRef}
      style={{ transitionDelay: `${(index % 2) * 120}ms` }}
      className={cn(
        'group flex flex-col transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
        isRightColumn && 'md:mt-24 lg:mt-28',
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative w-full aspect-[4/4.35] overflow-hidden bg-[#EFEFEF] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
      >
        <img
          src={project.image}
          alt={`${project.title} live website screenshot`}
          loading="lazy"
          className={cn(
            'w-full h-full object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
            inView ? 'scale-100' : 'scale-108',
            'group-hover:scale-[1.05]'
          )}
        />

        {/* Bottom gradient for readable white overlay text */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-500" />

        {/* Bottom-left text block: Category + Title shift upward on hover to reveal VIEW PROJECT */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col items-start">
          <div className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-14">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/80 mb-1.5">
              {project.category}
            </div>
            <h3 className="text-[24px] sm:text-[30px] font-medium tracking-[-0.025em] leading-tight text-white">
              {project.title}
            </h3>
          </div>

          <div className="absolute left-6 sm:left-8 bottom-6 sm:bottom-8 inline-flex items-center gap-2.5 rounded-full bg-[#EAFA50] text-[#111111] px-5 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.08em] translate-y-5 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
            <span>View Project</span>
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </div>
        </div>
      </button>
    </article>
  )
}

export default function WorkSection({ onOpenCaseStudy }) {
  const sectionRef = useRef(null)
  const [scrollLift, setScrollLift] = useState(40)
  const [activeProject, setActiveProject] = useState(null)

  const handleCardSelect = (project) => {
    if (onOpenCaseStudy && project.caseStudyId) {
      onOpenCaseStudy(project.caseStudyId)
      return
    }
    setActiveProject(project)
  }

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.75)))
      setScrollLift((1 - progress) * 48)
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
        {/* ── 2-COLUMN STAGGERED EDITORIAL GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={handleCardSelect}
            />
          ))}
        </div>
      </div>

      {/* ── PROJECT PREVIEW MODAL ── */}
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
            className="relative w-full max-w-[840px] rounded-[24px] bg-[#FAFAFA] border border-[#E5E5E5] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-10 size-10 rounded-full bg-white/95 hover:bg-[#EAFA50] border border-[#E5E5E5] text-[#111111] flex items-center justify-center transition-colors"
            >
              <X className="size-4" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#EFEFEF] overflow-hidden">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#737373] mb-1.5">
                  <span className="font-medium text-[#111111]">{activeProject.category}</span>
                  <span>•</span>
                  <span>{activeProject.stack}</span>
                </div>
                <h3 className="text-2xl font-medium tracking-tight text-[#111111]">
                  {activeProject.title}
                </h3>
                <p className="text-[14px] text-[#737373] mt-1.5 max-w-[540px]">
                  {activeProject.summary}
                </p>
              </div>

              <a
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#EAFA50] hover:bg-[#E0F438] text-[#111111] px-5 py-2.5 text-[13px] font-medium transition-colors"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
