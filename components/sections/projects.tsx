"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { type Project, defaultProjects } from "@/lib/projects-data"

export function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>(defaultProjects)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [filter, setFilter] = useState<string>("All")

  useEffect(() => {
    // Load projects from localStorage (admin-added projects)
    const savedProjects = localStorage.getItem("bdl-projects")
    if (savedProjects) {
      try {
        const parsed = JSON.parse(savedProjects)
        setProjects([...defaultProjects, ...parsed])
      } catch {
        setProjects(defaultProjects)
      }
    }
  }, [])

  const categories = ["All", ...new Set(projects.map((p) => p.category))]
  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="py-16 sm:py-20 md:py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 lg:mb-16">
            <span className="text-xs sm:text-sm font-medium text-accent uppercase tracking-wider">
              Our Portfolio
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-3 sm:mt-4 text-balance text-foreground">
              Featured Projects
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-3 sm:mt-4 max-w-2xl mx-auto px-4 sm:px-0">
              Explore our collection of work showcasing creativity, precision,
              and brand transformation.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 lg:mb-12 px-2 sm:px-0">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(category)}
                className={`text-xs sm:text-sm ${
                  filter === category
                    ? "bg-foreground text-background"
                    : "bg-transparent"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => e.key === "Enter" && setSelectedProject(project)}
                tabIndex={0}
                role="button"
                aria-label={`View project: ${project.title}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg sm:rounded-xl bg-secondary">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 sm:transition-opacity sm:duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 sm:translate-y-4 sm:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 sm:transition-all sm:duration-300">
                    <span className="inline-block px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium bg-accent text-accent-foreground rounded-full mb-1.5 sm:mb-2">
                      {project.category}
                    </span>
                    <h3 className="text-sm sm:text-lg font-semibold text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>
                <div className="mt-3 sm:mt-4">
                  <span className="text-[10px] sm:text-xs font-medium text-accent uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-semibold mt-0.5 sm:mt-1 text-foreground">{project.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1 line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-card rounded-2xl overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white"
              onClick={() => setSelectedProject(null)}
            >
              <X className="h-5 w-5" />
            </Button>
            <div className="relative aspect-video">
              <Image
                src={selectedProject.image || "/placeholder.svg"}
                alt={selectedProject.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <span className="inline-block px-3 py-1 text-xs font-medium bg-accent text-accent-foreground rounded-full mb-3">
                {selectedProject.category}
              </span>
              <h3 className="text-2xl font-bold font-serif">
                {selectedProject.title}
              </h3>
              <p className="text-muted-foreground mt-2 leading-relaxed">
                {selectedProject.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
