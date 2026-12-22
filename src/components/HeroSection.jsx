import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { cn } from '../lib/utils'
import ThreeVoxelGlobe from './ThreeVoxelGlobe'

// ─── CUSTOM LIME-YELLOW CURSOR ────────────────────────────────────────────────
function CustomCursor() {
  const dotRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [hoveringInteractive, setHoveringInteractive] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let curX = mouseX
    let curY = mouseY
    let rafId = 0

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setVisible(true)
      const target = e.target
      if (target instanceof Element) {
        setHoveringInteractive(Boolean(target.closest('a, button, [role="button"]')))
      }
    }

    const onLeave = () => setVisible(false)

    const tick = () => {
      curX += (mouseX - curX) * 0.18
      curY += (mouseY - curY) * 0.18
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed top-0 left-0 z-50 rounded-full bg-[#EAFA50] border border-[#111111]/25 shadow-[0_0_12px_rgba(234,250,80,0.65)] transition-[width,height,opacity] duration-200',
        visible ? 'opacity-100' : 'opacity-0',
        hoveringInteractive ? 'size-6 bg-[#EAFA50]/85' : 'size-3.5'
      )}
    />
  )
} 

// ─── HERO SECTION (SECTION 1) ─────────────────────────────────────────────────
export default function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 })
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight || 800
      const y = window.scrollY
      // Phase 1 (0 -> 0.28vh): Earth stays opacity 1 and rises into the lower half
      // Phase 2 (0.28vh -> 0.62vh): Earth fades smoothly from opacity 1 -> 0
      const progress = Math.min(1, Math.max(0, y / (vh * 0.62)))
      setScrollProgress(progress)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2
    const y = (e.clientY / window.innerHeight - 0.5) * 2
    setMouseOffset({ x, y })
  }

  // Opacity stays 1 during initial scroll rise, then fades smoothly to 0
  const earthOpacity =
    scrollProgress <= 0.42
      ? 1
      : Math.max(0, 1 - (scrollProgress - 0.42) / 0.58)

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full bg-[#FAFAFA] text-[#111111] flex flex-col justify-between overflow-hidden select-none"
    >
      <CustomCursor />

      {/* ── TOP HEADER ── */}
      <header className="relative z-30 w-full max-w-[1440px] mx-auto px-6 sm:px-10 pt-7 pb-4 flex items-center justify-between">
        {/* Monogram Logo */}
        <a
          href="#"
          aria-label="Home"
          className="group inline-flex items-center focus:outline-none"
        >
          <svg
            width="42"
            height="28"
            viewBox="0 0 64 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[#111111] transition-transform duration-300 group-hover:scale-105"
          >
            <path
              d="M22 10C14.268 10 8 15.373 8 22C8 28.627 14.268 34 22 34C27.5 34 32 30.8 34 26.2L30.5 22C29.4 25.6 26.1 28 22 28C17.582 28 14 25.314 14 22C14 18.686 17.582 16 22 16H36C41.523 16 46 19.582 46 24C46 28.418 41.523 32 36 32H31"
              stroke="currentColor"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M36 10H52C55.314 10 58 12.686 58 16"
              stroke="currentColor"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
          </svg>
        </a>

        {/* Minimal 2-Line Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="relative z-40 w-10 h-10 flex flex-col items-center justify-center gap-[7px] rounded-full hover:bg-black/5 transition-colors"
        >
          <span
            className={cn(
              'block w-6 h-[1.5px] bg-[#111111] transition-transform duration-300 origin-center',
              menuOpen && 'translate-y-[4.25px] rotate-45'
            )}
          />
          <span
            className={cn(
              'block w-6 h-[1.5px] bg-[#111111] transition-transform duration-300 origin-center',
              menuOpen && '-translate-y-[4.25px] -rotate-45'
            )}
          />
        </button>
      </header>

      {/* ── NAVIGATION OVERLAY MENU ── */}
      <div
        className={cn(
          'fixed inset-0 z-20 bg-[#FAFAFA]/95 backdrop-blur-md flex flex-col items-center justify-center gap-6 transition-all duration-300',
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        <nav className="flex flex-col items-center gap-5 text-center">
          {[
            { label: 'Home', href: '#' },
            { label: 'About', href: '#about' },
            { label: 'Work', href: '#work' },
            { label: 'Experience', href: '#story' },
            { label: 'Contact', href: '#contact' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-3xl sm:text-4xl font-medium tracking-tight text-[#111111] hover:text-[#737373] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* ── CENTER HERO CONTENT (UPPER HALF) ── */}
      <div
        className="relative z-10 flex flex-col items-center justify-center px-6 pt-2 pb-2 max-w-[1100px] w-full mx-auto text-center"
        style={{
          opacity: Math.max(0, 1 - scrollProgress),
          transform: `translate3d(0, ${scrollProgress * -24}px, 0)`,
        }}
      >
        {/* Floating Lime-Yellow Badge */}
        {/* <div
          className="animate-badge-float hidden sm:flex flex-col items-center justify-center size-[104px] lg:size-[112px] rounded-full bg-[#EAFA50] text-[#111111] shadow-[0_14px_34px_rgba(234,250,80,0.42)] absolute top-[6%] right-[4%] lg:right-[6%] transition-transform duration-300 hover:scale-105"
          style={{
            transform: `translate3d(${mouseOffset.x * -8}px, ${mouseOffset.y * -8}px, 0)`,
          }}
        >
          <span className="text-[14px] font-bold tracking-tight leading-none">CSSLight</span>
          <span className="text-[11px] font-medium mt-1 opacity-80">2024</span>
        </div> */}

        {/* Masked Staggered Headline */}
        <h1 className="text-[clamp(2.25rem,5.4vw,4.65rem)] font-medium tracking-[-0.035em] leading-[1.12] text-[#111111] max-w-[960px]">
          <span className="block overflow-hidden pb-1">
            <span className="block animate-hero-line" style={{ animationDelay: '0.05s' }}>
              Hi, I’m Ashish, a full-stack
            </span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span className="block animate-hero-line" style={{ animationDelay: '0.18s' }}>
              web developer in India
            </span>
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="animate-hero-fade mt-6 sm:mt-8 text-[14px] sm:text-[15px] text-[#737373] font-normal max-w-[540px]"
          style={{ animationDelay: '0.32s' }}
        >
          I build and fix WordPress and custom PHP websites, and turn designs into fast, animated frontends.
        </p>

        {/* Pill CTA Buttons */}
        <div
          className="animate-hero-fade mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4"
          style={{ animationDelay: '0.44s' }}
        >
          <a
            href="#work"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#EAFA50] hover:bg-[#E0F438] text-[#111111] px-7 py-3.5 text-[14px] font-medium tracking-[-0.01em] shadow-[0_6px_20px_rgba(234,250,80,0.3)] hover:shadow-[0_10px_26px_rgba(234,250,80,0.45)] hover:scale-[1.02] active:scale-[0.99] transition-all duration-200"
          >
            <span>View my work</span>
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>

          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-white/80 hover:bg-white text-[#111111] border border-[#D4D4D4] hover:border-[#111111] px-7 py-3.5 text-[14px] font-medium tracking-[-0.01em] hover:scale-[1.02] active:scale-[0.99] transition-all duration-200"
          >
            <span>Get in touch</span>
            <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </div>

        {/* Vertical Scroll Indicator Line */}
        <div
          className="animate-hero-fade mt-7 sm:mt-8 flex flex-col items-center"
          style={{ animationDelay: '0.58s' }}
        >
          <div className="relative w-px h-9 bg-[#DCDCDC] overflow-hidden">
            <span className="animate-scroll-drop absolute top-0 left-0 w-full h-4 bg-[#111111]" />
          </div>
        </div>
      </div>

      {/* ── THREE.JS 3D EARTH (BOTTOM 50% OF HERO, OPACITY 1 -> 0 ON SCROLL) ── */}
      <div
        className="relative z-10 w-full overflow-hidden"
        style={{ opacity: earthOpacity }}
      >
        <ThreeVoxelGlobe mouseOffset={mouseOffset} scrollProgress={scrollProgress} />
      </div>
    </section>
  )
}
