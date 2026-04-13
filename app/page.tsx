import Navigation from '@/components/navigation'
import HeroSection from '@/components/hero-section'
import WhatIDoSection from '@/components/what-i-do-section'
import AboutExperienceSection from '@/components/about-experience-section'
import SkillsSection from '@/components/skills-section'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <WhatIDoSection />
      <AboutExperienceSection />
      <SkillsSection />
      <Footer />
    </main>
  )
}
