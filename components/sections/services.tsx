"use client"

import { Palette, Fingerprint, Share2, Printer, Layout } from "lucide-react"

const services = [
  {
    icon: Palette,
    title: "Logo Design",
    description:
      "Distinctive, memorable logos that capture your brand essence and make lasting impressions.",
  },
  {
    icon: Fingerprint,
    title: "Brand Identity",
    description:
      "Comprehensive visual identity systems including color palettes, typography, and brand guidelines.",
  },
  {
    icon: Share2,
    title: "Social Media Designs",
    description:
      "Eye-catching graphics optimized for social platforms to boost engagement and reach.",
  },
  {
    icon: Printer,
    title: "Print Design",
    description:
      "Professional print materials from business cards to brochures and large format displays.",
  },
  {
    icon: Layout,
    title: "UI Graphics",
    description:
      "Beautiful interface elements and visual assets for websites and applications.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-20 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 lg:mb-16">
            <span className="text-xs sm:text-sm font-medium text-accent uppercase tracking-wider">
              What We Do
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-3 sm:mt-4 text-balance text-foreground">
              Services We Offer
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-3 sm:mt-4 max-w-2xl mx-auto px-4 sm:px-0">
              From concept to completion, we deliver comprehensive design
              solutions tailored to your unique needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="group relative p-5 sm:p-6 lg:p-8 rounded-xl bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl bg-secondary flex items-center justify-center mb-4 sm:mb-5 lg:mb-6 group-hover:bg-accent/10 transition-colors">
                    <service.icon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-accent" />
                  </div>
                  <h3 className="text-base sm:text-lg lg:text-xl font-semibold mb-2 sm:mb-3 text-foreground">{service.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
