"use client"

export default function Skills() {
  const skillCategories = [
    {
      category: "Software & Modeling",
      skills: ["Python", "MATLAB", "CMG WinProp", "Solid Edge", "AutoCAD", "Fusion 360"],
    },
    {
      category: "Analysis & Tools",
      skills: [
        "Microsoft Excel",
        "Microsoft Word",
        "GIS Tools",
        "AccuMap",
        "Data Visualization",
        "Statistical Modeling",
      ],
    },
    {
      category: "Engineering Focus",
      skills: [
        "Energy Systems",
        "Traffic Analysis",
        "PVT Simulation",
        "Fluid Mechanics",
        "Numerical Methods",
        "CAD Design",
      ],
    },
  ]

  return (
    <section id="skills" className="mb-16">
      <h2 className="text-3xl font-bold mb-8 text-accent">Skills</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {skillCategories.map((category, idx) => (
          <div key={idx}>
            <h3 className="text-lg font-semibold text-secondary mb-4">{category.category}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-primary/10 border border-primary/20 text-foreground rounded-lg text-sm font-medium hover:border-primary/50 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
