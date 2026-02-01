"use client"

import React, { useState, useEffect, useRef, useCallback } from "react"
import { Check, ChevronDown } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const themes = [
  { 
    id: "light", 
    name: "Light", 
    colors: ["#fafafa", "#e5e5e5", "#d4a574"],
    description: "Clean and bright"
  },
  { 
    id: "dark", 
    name: "Dark", 
    colors: ["#1a1a1a", "#262626", "#d4a574"],
    description: "Easy on the eyes"
  },
  { 
    id: "ocean", 
    name: "Ocean", 
    colors: ["#0f172a", "#1e3a5f", "#22d3ee"],
    description: "Deep sea vibes"
  },
  { 
    id: "forest", 
    name: "Forest", 
    colors: ["#14231a", "#1e3a2a", "#84cc16"],
    description: "Natural greens"
  },
  { 
    id: "sunset", 
    name: "Sunset", 
    colors: ["#2a1810", "#3d2317", "#f97316"],
    description: "Warm and cozy"
  },
  { 
    id: "lavender", 
    name: "Lavender", 
    colors: ["#1e1a2e", "#2d2640", "#c084fc"],
    description: "Soft purples"
  },
]

export function ThemeSwitcher() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (
      menuRef.current && 
      buttonRef.current &&
      !menuRef.current.contains(event.target as Node) &&
      !buttonRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false)
    }
  }, [])

  const handleEscape = useCallback((event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setIsOpen(false)
      buttonRef.current?.focus()
    }
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      document.addEventListener("keydown", handleEscape)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [isOpen, handleClickOutside, handleEscape])

  const handleThemeSelect = useCallback((themeId: string) => {
    setTheme(themeId)
    setIsOpen(false)
    setTimeout(() => {
      buttonRef.current?.focus()
    }, 100)
  }, [setTheme])

  const handleKeyDown = useCallback((event: React.KeyboardEvent, themeId: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      handleThemeSelect(themeId)
    }
  }, [handleThemeSelect])

  // Loading skeleton
  if (!mounted) {
    return (
      <div className="h-9 w-24 sm:w-28 rounded-md bg-muted/50 animate-pulse" />
    )
  }

  const activeTheme = theme || resolvedTheme || "dark"
  const currentTheme = themes.find(t => t.id === activeTheme) || themes[1]

  return (
    <div className="relative">
      <Button
        ref={buttonRef}
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 h-9 px-2.5 sm:px-3 min-w-[90px] sm:min-w-[110px]",
          "border-border/60 bg-background/50 hover:bg-secondary/80",
          "transition-all duration-200",
          isOpen && "ring-2 ring-ring ring-offset-2 ring-offset-background"
        )}
        aria-label={`Current theme: ${currentTheme.name}. Click to change theme`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <div className="flex items-center gap-1" aria-hidden="true">
          {currentTheme.colors.map((color, i) => (
            <span
              key={`current-${i}`}
              className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full ring-1 ring-border/40"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <span className="text-xs font-medium truncate hidden xs:inline sm:inline">
          {currentTheme.name}
        </span>
        <ChevronDown 
          className={cn(
            "h-3 w-3 opacity-50 transition-transform duration-200 ml-auto",
            isOpen && "rotate-180"
          )} 
          aria-hidden="true" 
        />
      </Button>

      {isOpen && (
        <>
          {/* Backdrop for mobile */}
          <div 
            className="fixed inset-0 z-40 sm:hidden" 
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          
          <div
            ref={menuRef}
            role="listbox"
            aria-label="Select theme"
            className={cn(
              "absolute z-50 mt-2 rounded-lg border border-border bg-popover shadow-xl",
              "animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-150",
              // Responsive positioning
              "right-0 w-[200px] sm:w-[220px]",
              // Mobile: center on smaller screens
              "max-sm:fixed max-sm:right-4 max-sm:left-4 max-sm:w-auto max-sm:top-20"
            )}
          >
            <div className="p-1.5">
              <div className="px-2 py-2 mb-1">
                <p className="text-[10px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Choose Theme
                </p>
              </div>
              <div className="space-y-0.5">
                {themes.map((t) => {
                  const isSelected = activeTheme === t.id
                  return (
                    <button
                      key={t.id}
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleThemeSelect(t.id)}
                      onKeyDown={(e) => handleKeyDown(e, t.id)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-md px-2.5 py-2.5 text-sm transition-all duration-150",
                        "hover:bg-accent/15 focus:bg-accent/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                        isSelected && "bg-accent/10"
                      )}
                    >
                      <div 
                        className={cn(
                          "flex items-center gap-0.5 p-1 rounded-md transition-all",
                          isSelected && "ring-2 ring-accent/50"
                        )} 
                        aria-hidden="true"
                      >
                        {t.colors.map((color, i) => (
                          <span
                            key={`${t.id}-${i}`}
                            className="h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full ring-1 ring-border/20"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      <div className="flex-1 text-left min-w-0">
                        <span className={cn(
                          "block text-sm font-medium truncate",
                          isSelected ? "text-foreground" : "text-foreground/80"
                        )}>
                          {t.name}
                        </span>
                        <span className="block text-[10px] sm:text-xs text-muted-foreground truncate">
                          {t.description}
                        </span>
                      </div>
                      <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                        {isSelected && (
                          <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
