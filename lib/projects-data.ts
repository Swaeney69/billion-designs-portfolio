export interface Project {
  id: string
  title: string
  description: string
  category: string
  image: string
}

export const defaultProjects: Project[] = [
  {
    id: "1",
    title: "Crank or Grind - Classic Logo",
    description: "A bold winged gear emblem representing power and motion for a cycling enthusiast brand.",
    category: "Logo Design",
    image: "/images/crank-classic-logo.jpeg"
  },
  {
    id: "2",
    title: "Crank or Grind - 3D Badge",
    description: "A dimensional red and white badge design with striking visual impact for merchandise and marketing.",
    category: "Brand Identity",
    image: "/images/crank-3d-badge.jpeg"
  },
  {
    id: "3",
    title: "Crank or Grind - Tumbler",
    description: "Premium branded merchandise showcasing the logo on a sleek black travel tumbler.",
    category: "Print Design",
    image: "/images/crank-tumbler.jpeg"
  },
  {
    id: "4",
    title: "Crank or Grind - Nautical Edition",
    description: "An elegant golden nautical-themed logo featuring a ship's wheel and waves for the surf collection.",
    category: "Branding",
    image: "/images/crank-nautical.jpeg"
  }
]
