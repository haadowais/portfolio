"use client"

interface NavigationProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

export default function Navigation({ activeSection, setActiveSection }: NavigationProps) {
  const sections = [
    { id: "about", label: "ABOUT" },
    { id: "experience", label: "EXPERIENCE" },
    { id: "projects", label: "PROJECTS" },
    { id: "skills", label: "SKILLS" },
    { id: "contact", label: "CONTACT" },
  ]

  const handleScroll = (id: string) => {
    setActiveSection(id)
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav className="fixed left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-6 z-50">
      {sections.map((section) => (
        <button key={section.id} onClick={() => handleScroll(section.id)} className="flex items-center gap-3 group">
          <div
            className={`nav-line transition-all duration-300 ${activeSection === section.id ? "nav-line-active" : ""}`}
          />
          <span
            className={`text-sm font-semibold transition-colors ${
              activeSection === section.id ? "text-accent" : "text-muted-foreground group-hover:text-foreground"
            }`}
          >
            {section.label}
          </span>
        </button>
      ))}
    </nav>
  )
}
