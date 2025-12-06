"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import Skills from "@/components/skills"
import Contact from "@/components/contact"
import ThemeToggle from "@/components/theme-toggle"

export default function Home() {
  const [activeSection, setActiveSection] = useState("about")

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ThemeToggle />
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex flex-col lg:flex-row">
        <div className="lg:w-1/3 lg:h-screen lg:sticky lg:top-0">
          <Hero />
        </div>
        <div className="lg:w-2/3 p-8 lg:p-12">
          <section id="about" className="mb-16">
            <h2 className="text-3xl font-bold mb-4 text-accent">About</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm an engineering student at the University of Regina pursuing a Bachelor of Applied Science in Energy
              Systems Engineering. With hands-on experience in traffic analysis, renewable energy assessment, and fluid
              simulation, I'm passionate about solving complex engineering problems through data analysis and technical
              modeling. I combine strong analytical skills with practical problem-solving abilities.
            </p>
          </section>

          <Experience setActiveSection={setActiveSection} />
          <Projects setActiveSection={setActiveSection} />
          <Skills />
          <Contact />
        </div>
      </main>
    </div>
  )
}
