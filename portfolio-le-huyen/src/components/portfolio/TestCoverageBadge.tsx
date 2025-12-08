import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

interface TestCoverageBadgeProps {
  percentage: number
  className?: string
  showIcon?: boolean
  link?: string
}

export function TestCoverageBadge({
  percentage,
  className,
  showIcon = true,
  link,
}: TestCoverageBadgeProps) {
  const getColor = (pct: number) => {
    if (pct >= 80) return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
    if (pct >= 60) return "bg-amber-500/10 text-amber-500 border-amber-500/20"
    return "bg-red-500/10 text-red-500 border-red-500/20"
  }

  const badge = (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 px-3 py-1",
        getColor(percentage),
        className
      )}
    >
      {showIcon && <CheckCircle2 className="h-3.5 w-3.5" />}
      <span className="font-mono font-medium">{percentage}%</span>
      <span className="text-xs opacity-75">Coverage</span>
    </Badge>
  )

  if (link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block hover:opacity-80 transition-opacity"
      >
        {badge}
      </a>
    )
  }

  return badge
}
