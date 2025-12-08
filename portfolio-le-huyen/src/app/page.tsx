import { Navbar } from "@/components/portfolio/Navbar"
import { HeroSection } from "@/components/portfolio/HeroSection"
import { AboutSection } from "@/components/portfolio/AboutSection"
import { SkillsSection } from "@/components/portfolio/SkillsSection"
import { ExperienceSection } from "@/components/portfolio/ExperienceSection"
import { ProjectsSection } from "@/components/portfolio/ProjectsSection"
import { ContactSection } from "@/components/portfolio/ContactSection"
import { Footer } from "@/components/portfolio/Footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
