import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import './App.css'
import HeroSection from './components/HeroSection'
import AboutToolsSection from './components/AboutToolsSection'
import WorkSection from './components/WorkSection'
import StoryHorizontalSection from './components/StoryHorizontalSection'
import ScrollFooterSection from './components/ScrollFooterSection'
import CaseStudyPage from './components/CaseStudyPage'
import { cn } from './lib/utils'

function getRouteFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '')
  if (hash === 'case-study-1' || hash === 'case-study-2') {
    return hash
  }
  return 'home'
}

export default function App() {
  const [route, setRoute] = useState(getRouteFromHash)
  const [transitioning, setTransitioning] = useState(false)
  const lenisRef = useRef(null)

  // Global Lenis smooth scrolling throughout the whole website
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    // Intercept in-page anchor links so Lenis smoothly scrolls to them
    const handleAnchorClick = (e) => {
      const target = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null
      if (!target) return
      const href = target.getAttribute('href')
      if (!href || href.startsWith('#/')) return

      if (href === '#') {
        e.preventDefault()
        lenis.scrollTo(0)
        return
      }

      const sectionEl = document.querySelector(href)
      if (sectionEl) {
        e.preventDefault()
        lenis.scrollTo(sectionEl, { offset: 0 })
      }
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash())
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigateTo = (targetRoute) => {
    if (targetRoute === route) return
    setTransitioning(true)

    setTimeout(() => {
      window.location.hash = targetRoute === 'home' ? '' : `/${targetRoute}`
      setRoute(targetRoute)
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }

      requestAnimationFrame(() => {
        setTransitioning(false)
      })
    }, 260)
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111]">
      {/* Smooth page transition curtain */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none fixed inset-0 z-50 bg-[#FAFAFA] transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
          transitioning ? 'opacity-100' : 'opacity-0'
        )}
      />

      <main
        className={cn(
          'transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]',
          transitioning ? 'opacity-0 translate-y-3' : 'opacity-100 translate-y-0'
        )}
      >
        {route === 'home' ? (
          <>
            <HeroSection onNavigate={navigateTo} />
            <AboutToolsSection />
            <WorkSection onOpenCaseStudy={navigateTo} />
            <StoryHorizontalSection />
            <ScrollFooterSection />
          </>
        ) : (
          <CaseStudyPage studyId={route} onNavigate={navigateTo} />
        )}
      </main>
    </div>
  )
}
