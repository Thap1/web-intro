import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, Loader2 } from "lucide-react"

interface CIStatusBadgeProps {
  status?: "passing" | "failing" | "pending"
  link?: string
  className?: string
}

export function CIStatusBadge({
  status = "passing",
  link,
  className,
}: CIStatusBadgeProps) {
  const config = {
    passing: {
      icon: CheckCircle2,
      label: "Build Passing",
      color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    },
    failing: {
      icon: XCircle,
      label: "Build Failing",
      color: "bg-red-500/10 text-red-500 border-red-500/20",
    },
    pending: {
      icon: Loader2,
      label: "Building...",
      color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    },
  }

  const { icon: Icon, label, color } = config[status]

  const badge = (
    <Badge variant="outline" className={cn("gap-1.5 px-3 py-1", color, className)}>
      <Icon className={cn("h-3.5 w-3.5", status === "pending" && "animate-spin")} />
      <span className="text-xs">{label}</span>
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
