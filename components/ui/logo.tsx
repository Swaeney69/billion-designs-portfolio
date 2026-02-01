import { cn } from "@/lib/utils"

export function BillionDesignsLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("w-full h-full fill-current", className)}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Billion Designs Limited Logo"
    >
      <text
        x="50"
        y="45"
        fontSize="55"
        fontFamily="var(--font-serif)"
        fontWeight="bold"
        textAnchor="middle"
        className="font-serif select-none"
      >
        B-D
      </text>
      <text
        x="50"
        y="95"
        fontSize="65"
        fontFamily="var(--font-serif)"
        fontWeight="bold"
        textAnchor="middle"
        className="font-serif select-none"
      >
        L
      </text>
    </svg>
  )
}
