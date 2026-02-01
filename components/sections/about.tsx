"use client"

import { Sparkles, Target, Lightbulb, Users } from "lucide-react"

const values = [
  {
    icon: Sparkles,
    title: "Creative Excellence",
    description: "We push boundaries to deliver designs that stand out and inspire.",
  },
  {
    icon: Target,
    title: "Strategic Thinking",
    description: "Every design decision is backed by purpose and brand strategy.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We stay ahead of trends to keep your brand fresh and relevant.",
  },
  {
    icon: Users,
    title: "Client Partnership",
    description: "Your vision is our mission. We collaborate closely at every step.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="text-center lg:text-left">
              <span className="text-xs sm:text-sm font-medium text-accent uppercase tracking-wider">
                About Us
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-3 sm:mt-4 mb-4 sm:mb-6 text-balance text-foreground">
                Crafting Visual Stories That{" "}
                <span className="text-accent">Define Brands</span>
              </h2>
              <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                <p>
                  BILLION DESIGNS LIMITED is a premium graphics design company
                  dedicated to transforming businesses through exceptional visual
                  communication. We specialize in creating powerful brand
                  identities that resonate with your audience.
                </p>
                <p>
                  From logo design to complete brand systems, our team of creative
                  professionals brings passion, expertise, and strategic insight
                  to every project. We believe great design is the foundation of
                  business success.
                </p>
              </div>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-4 sm:gap-6">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="p-4 sm:p-6 rounded-lg bg-card border border-border hover:border-accent/50 transition-colors group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-accent/20 transition-colors">
                    <value.icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold text-sm sm:text-base mb-1.5 sm:mb-2 text-foreground">{value.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
