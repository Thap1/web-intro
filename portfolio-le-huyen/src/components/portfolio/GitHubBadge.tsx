import { Github } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface GitHubBadgeProps {
  repoUrl: string
  className?: string
}

export function GitHubBadge({ repoUrl, className }: GitHubBadgeProps) {
  return (
    <a
      href={repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block hover:opacity-80 transition-opacity"
    >
      <Badge
        variant="outline"
        className={cn(
          "gap-1.5 px-3 py-1",
          "bg-slate-500/10 text-slate-300 border-slate-500/20",
          "hover:bg-slate-500/20",
          className
        )}
      >
        <Github className="h-3.5 w-3.5" />
        <span className="text-xs">View Source</span>
      </Badge>
    </a>
  )
}
