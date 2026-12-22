import { useEffect, useRef, useState } from 'react'
import {
  Blocks,
  Box,
  CreditCard,
  GitBranch,
  Layers,
  ShoppingBag,
  Sparkles,
  Terminal,
  Wind,
} from 'lucide-react'
import { cn } from '../lib/utils'

const TOOLS = [
  {
    name: 'Next.js',
    sub: 'In the toolkit',
    bg: '#10B981',
    icon: Layers,
  },
  {
    name: 'TailwindCSS',
    sub: '8 projects — SaaS & Web +6',
    bg: '#08B4D4',
    icon: Wind,
  },
  {
    name: 'Node JS',
    sub: 'In the toolkit',
    bg: '#58A55C',
    icon: Terminal,
  },
  {
    name: 'GSAP Animation',
    sub: '4 projects — Motion UI +2',
    bg: '#12D850',
    icon: Sparkles,
  },
  {
    name: 'Headless CMS (Strapi)',
    sub: 'In the toolkit',
    bg: '#544DF2',
    icon: Blocks,
  },
  {
    name: 'Payment Gateway Integration',
    sub: 'In the toolkit',
    bg: '#7C66FF',
    icon: CreditCard,
  },
  {
    name: 'Custom Shopify Sections',
    sub: '3 projects — Storefronts +1',
    bg: '#8FB935',
    icon: ShoppingBag,
  },
  {
    name: 'Git',
    sub: 'In the toolkit',
    bg: '#F1392B',
    icon: GitBranch,
  },
  {
    name: 'Three.js / WebGL',
    sub: 'Interactive 3D Experiences',
    bg: '#141414',
    accent: '#EAFA50',
    icon: Box,
  },
]

function ToolCard({ tool }) {
  const Icon = tool.icon
  return (
    <div className="shrink-0 flex flex-col items-center w-[170px] sm:w-[186px] group">
      <div
        className="w-full aspect-square rounded-[2px] flex flex-col items-center justify-center p-5 text-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:shadow-lg"
        style={{ backgroundColor: tool.bg }}
      >
        <Icon
          className="size-9 mb-3.5 transition-transform duration-300 group-hover:scale-110"
          style={{ color: tool.accent || '#FFFFFF' }}
          strokeWidth={1.75}
        />
        <span
          className="text-[14px] font-medium leading-snug tracking-[-0.01em]"
          style={{ color: tool.accent || '#FFFFFF' }}
        >
          {tool.name}
        </span>
      </div>
      <p className="mt-2.5 text-[11.5px] text-[#737373] text-center leading-snug px-2">
        {tool.sub}
      </p>
    </div>
  )
}

export default function AboutToolsSection() {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.16 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const headlineLines = [
    { text: 'I build interactive websites, Shopify' },
    { text: 'stores and SaaS dashboards —' },
    { text: 'user-friendly, high-quality, and' },
    { text: 'more than my clients ', muted: 'expect.' },
  ]

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-20 w-full bg-[#FAFAFA] text-[#111111] pt-16 pb-20 sm:pt-24 sm:pb-28 overflow-hidden"
    >
      {/* ── LARGE STATEMENT HEADLINE ── */}
      <div className="max-w-[1120px] mx-auto px-6 sm:px-10 text-center">
        <h2 className="text-[clamp(2rem,4.7vw,4.25rem)] font-normal tracking-[-0.035em] leading-[1.12] text-[#111111]">
          {headlineLines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-1">
              <span
                className={cn(
                  'block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
                )}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                {line.text}
                {line.muted && <span className="text-[#9E9E9E]">{line.muted}</span>}
              </span>
            </span>
          ))}
        </h2>

        {/* ── MICRO LABEL ── */}
        <div
          className={cn(
            'mt-14 sm:mt-20 mb-8 text-[11px] font-mono uppercase tracking-[0.2em] text-[#737373] transition-all duration-700',
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
          style={{ transitionDelay: '360ms' }}
        >
          ( TOOLS BEHIND THE WORK )
        </div>
      </div>

      {/* ── INFINITE TOOLS MARQUEE ── */}
      <div
        className={cn(
          'relative w-full transition-opacity duration-700',
          inView ? 'opacity-100' : 'opacity-0'
        )}
        style={{ transitionDelay: '450ms' }}
      >
        {/* Left & Right edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#FAFAFA] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#FAFAFA] to-transparent"
        />

        <div className="flex w-max animate-marquee gap-4 sm:gap-5 px-4">
          {[...TOOLS, ...TOOLS].map((tool, index) => (
            <ToolCard key={`${tool.name}-${index}`} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  )
}
