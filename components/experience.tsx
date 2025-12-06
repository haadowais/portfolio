"use client"

interface ExperienceProps {
  setActiveSection: (section: string) => void
}

export default function Experience({ setActiveSection }: ExperienceProps) {
  const experiences = [
    {
      title: "Engineering Assistant I",
      company: "City Of Regina",
      date: "April 2025 - August 2025",
      highlights: [
        "Collected and processed 576 traffic data sets across 36 sites per week for 16 weeks; generated 700+ validated reports",
        "Performed pedestrian and traffic signal warrant analyses at 10+ intersections providing recommendations for $1M+ capital projects",
        "Summarized findings into Excel and GIS-based reports for senior engineers and city planners",
      ],
    },
    {
      title: "Security Patrol Driver",
      company: "ESM",
      date: "September 2024 - Present",
      highlights: [
        "Patrol multiple client sites ensuring safety and compliance",
        "Document incidents in detailed reports and maintain vigilance during operations",
        "Operate company vehicle independently with focus on safety and professional standards",
      ],
    },
  ]

  return (
    <section id="experience" className="mb-16">
      <h2 className="text-3xl font-bold mb-8 text-accent">Experience</h2>
      <div className="space-y-8">
        {experiences.map((exp, idx) => (
          <div key={idx} className="border-l-2 border-secondary/30 pl-6 pb-6">
            <h3 className="text-xl font-bold text-foreground">{exp.title}</h3>
            <p className="text-secondary font-semibold text-sm mb-1">{exp.company}</p>
            <p className="text-muted-foreground text-sm mb-4">{exp.date}</p>
            <ul className="space-y-2">
              {exp.highlights.map((highlight, i) => (
                <li key={i} className="text-muted-foreground flex gap-3">
                  <span className="text-secondary mt-1">•</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
