import Link from "next/link"

const footerLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="border-t border-border py-8 sm:py-10 lg:py-12 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="text-center md:text-left">
              <Link href="/" className="text-base sm:text-lg font-bold tracking-tight inline-flex items-center gap-1">
                <span className="font-serif text-foreground">BILLION DESIGNS</span>
                <span className="text-accent">LIMITED</span>
              </Link>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 sm:mt-2">
                Premium Graphics Design Agency
              </p>
            </div>

            <nav className="flex flex-wrap justify-center gap-4 sm:gap-6" aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-border text-center">
            <p className="text-xs sm:text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} BILLION DESIGNS LIMITED. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
