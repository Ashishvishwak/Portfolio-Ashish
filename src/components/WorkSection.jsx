import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '../lib/utils'

// Featured 7 live projects from public/projects and content.md
const PROJECTS = [
  {
    id: 'langoordesigns',
    title: 'Langoor Designs',
    category: 'Branding & Packaging Agency',
    year: '2025',
    url: 'https://langoordesigns.com',
    image: '/projects/langoordesigns.png',
  },
  {
    id: 'webzsol',
    title: 'Webzsol',
    category: 'SEO & Web Agency',
    year: '2025',
    url: 'https://webzsol.com',
    image: '/projects/webzsol.png',
  },
  {
    id: 'exoape-clone',
    title: 'Exoape Clone',
    category: 'Motion & Scroll UI',
    year: '2025',
    url: 'https://exoape-clone-404.netlify.app',
    image: '/projects/exoape-clone.png',
  },
  {
    id: 'gymnex',
    title: 'Gymnex',
    category: 'SaaS & Fitness Platform',
    year: '2025',
    url: 'https://managemygyms.com',
    image: '/projects/gymnex.png',
  },
  {
    id: 'landsetgo',
    title: 'LandSetGo',
    category: 'Real Estate Web',
    year: '2025',
    url: 'https://landsetgo.com',
    image: '/projects/landsetgo.png',
  },
  {
    id: 'pkboosocial',
    title: 'PKBoo Social',
    category: 'Social & Digital Media',
    year: '2025',
    url: 'https://pkboosocial.com',
    image: '/projects/pkboosocial.png',
  },
  {
    id: 'vynoragriex',
    title: 'Vynora Agriex',
    category: 'Export & Corporate Web',
    year: '2025',
    url: 'https://vynoragriex.com',
    image: '/projects/vynoragriex.png',
  },
]

function ProjectCard({ project, index }) {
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
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-full aspect-[3/2] overflow-hidden bg-[#EFEFEF] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
      >
        <img
          src={project.image}
          alt={`${project.title} live website screenshot`}
          loading="lazy"
          className={cn(
            'w-full h-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
            inView ? 'scale-[1.32]' : 'scale-[1.38]',
            'group-hover:scale-[1.37]'
          )}
        />

        {/* Subtle bottom gradient so white card typography stays legible */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Clean floating card text (no box container) shifting up on hover to reveal VIEW PROJECT */}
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
      </a>
    </article>
  )
}

export default function WorkSection() {
  const sectionRef = useRef(null)
  const [scrollLift, setScrollLift] = useState(40)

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
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
