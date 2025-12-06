"use client"

import { Linkedin, Mail, Phone } from "lucide-react"

export default function Hero() {
  return (
    <div className="h-full flex flex-col justify-between p-8 lg:p-12 bg-gradient-to-br from-primary/10 to-secondary/10">
      <div>
        <h1 className="text-4xl lg:text-5xl font-bold mb-2 text-primary">Haad Owais</h1>
        <p className="text-xl text-secondary font-semibold mb-4">Energy Systems Engineer</p>
        <p className="text-base text-muted-foreground leading-relaxed max-w-sm">
          Specializing in renewable energy assessment, traffic analysis, and fluid simulation. Problem solver passionate
          about leveraging data to drive engineering solutions.
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
            <Mail className="w-5 h-5" />
            <a href="mailto:haadowais@yahoo.com" className="text-sm">
              haadowais@yahoo.com
            </a>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
            <Phone className="w-5 h-5" />
            <span className="text-sm">306-580-6361</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
            <Linkedin className="w-5 h-5" />
            <a
              href="https://www.linkedin.com/in/haad-owais-911657217/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm"
            >
              LinkedIn Profile
            </a>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <a
            href="https://www.linkedin.com/in/haad-owais-911657217/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-accent transition-colors"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="mailto:haadowais@yahoo.com" className="text-muted-foreground hover:text-accent transition-colors">
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </div>
  )
}
