"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Background Pattern - uses border color for theme compatibility */}
      <div className="absolute inset-0 bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-[size:60px_60px] opacity-30" />
      
      {/* Accent Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] sm:w-[400px] md:w-[600px] h-[300px] sm:h-[400px] md:h-[600px] bg-accent/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20 sm:pt-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-secondary/50 border border-border text-xs sm:text-sm text-muted-foreground mb-6 sm:mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-accent animate-pulse" />
            Premium Graphics Design Agency
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-4 sm:mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 text-balance text-foreground">
            Where Vision Meets{" "}
            <span className="text-accent">Visual Excellence</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 leading-relaxed px-4 sm:px-0">
            We craft compelling brand identities and stunning visual designs
            that elevate businesses and captivate audiences worldwide.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500 px-4 sm:px-0">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-foreground text-background hover:bg-foreground/90 px-6 sm:px-8"
            >
              <Link href="#projects">
                View Our Work
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto px-6 sm:px-8 bg-transparent"
            >
              <Link href="#contact">Get in Touch</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-12 sm:mt-16 md:mt-20 pt-8 sm:pt-10 border-t border-border animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-accent">50+</p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">Projects Completed</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-accent">48+</p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">Happy Clients</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-accent">5+</p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">Years Experience</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 rounded-full bg-muted-foreground/50" />
        </div>
      </div>
    </section>
  )
}
