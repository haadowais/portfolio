"use client"

export default function Contact() {
  return (
    <section id="contact" className="mb-16">
      <h2 className="text-3xl font-bold mb-8 text-accent">Contact</h2>
      <div className="space-y-6">
        <p className="text-muted-foreground leading-relaxed">
          I'm always interested in connecting with professionals in the engineering and technology fields. Whether you
          have questions about my projects, want to discuss engineering solutions, or just want to chat, feel free to
          reach out.
        </p>
        <div className="space-y-3">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Email</p>
            <a
              href="mailto:haadowais@yahoo.com"
              className="text-primary hover:text-secondary transition-colors font-semibold"
            >
              haadowais@yahoo.com
            </a>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">Phone</p>
            <p className="text-foreground font-semibold">306-580-6361</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">Location</p>
            <p className="text-foreground font-semibold">Regina, Saskatchewan, Canada</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">Connect</p>
            <a
              href="https://www.linkedin.com/in/haad-owais-911657217/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-secondary transition-colors font-semibold"
            >
              LinkedIn Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
