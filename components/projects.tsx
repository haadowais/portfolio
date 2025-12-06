"use client"

interface ProjectsProps {
  setActiveSection: (section: string) => void
}

export default function Projects({ setActiveSection }: ProjectsProps) {
  const projects = [
    {
      title: "Wind Resource Assessment",
      subtitle: "Regina, SK - Academic Project",
      description:
        "Analyzed hourly wind speed data at 100m elevation to calculate key statistics and develop probability models using Rayleigh and Weibull distributions.",
      metrics: ["Mean: 22 km/h", "Std Dev: 11.3 km/h", "Mean Cubic: 27.1 km/h"],
      skills: ["Python", "Data Analysis", "Statistical Modeling"],
    },
    {
      title: "Piezoelectric Energy Harvesting Platform",
      subtitle: "Renewable Micro-Energy Conversion",
      description:
        "Designed and built a piezoelectric flooring prototype converting footsteps into electrical energy. Integrated 10+ piezo elements into a circuit powering LEDs.",
      metrics: ["0.5–1.2 V output", "Practical micro-energy conversion", "Performance documented"],
      skills: ["Circuit Design", "Energy Conversion", "Prototyping"],
    },
    {
      title: "Reservoir Fluid PVT Simulation",
      subtitle: "CMG WinProp - Academic Project",
      description:
        "Simulated Constant Composition Expansion and Differential Liberation experiments to characterize reservoir fluid behavior and generate black-oil PVT properties.",
      metrics: ["EOS-based calculations", "Phase behavior analysis", "Z-factor determination"],
      skills: ["CMG WinProp", "Fluid Simulation", "Reservoir Engineering"],
    },
  ]

  return (
    <section id="projects" className="mb-16">
      <h2 className="text-3xl font-bold mb-8 text-accent">Projects</h2>
      <div className="grid gap-6">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="bg-card border border-border rounded-lg p-6 hover:border-secondary/50 transition-colors"
          >
            <h3 className="text-xl font-bold text-foreground mb-1">{project.title}</h3>
            <p className="text-secondary font-semibold text-sm mb-3">{project.subtitle}</p>
            <p className="text-muted-foreground mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.skills.map((skill, i) => (
                <span key={i} className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-medium">
                  {skill}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              {project.metrics.map((metric, i) => (
                <span key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-secondary" />
                  {metric}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
