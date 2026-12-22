import './App.css'
import HeroSection from './components/HeroSection'
import AboutToolsSection from './components/AboutToolsSection'
import WorkSection from './components/WorkSection'
import StoryHorizontalSection from './components/StoryHorizontalSection'
import ScrollFooterSection from './components/ScrollFooterSection'

export default function App() {
  return (
    <main className="min-h-screen bg-[#FAFAFA] text-[#111111]">
      <HeroSection />
      <AboutToolsSection />
      <WorkSection />
      <StoryHorizontalSection />
      <ScrollFooterSection />
    </main>
  )
}
