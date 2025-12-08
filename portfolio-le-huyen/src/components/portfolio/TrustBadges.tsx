import { TestCoverageBadge } from "./TestCoverageBadge"
import { CIStatusBadge } from "./CIStatusBadge"
import { GitHubBadge } from "./GitHubBadge"

interface TrustBadgesProps {
  coveragePercentage?: number
  ciStatus?: "passing" | "failing" | "pending"
  githubUrl?: string
  actionsUrl?: string
}

export function TrustBadges({
  coveragePercentage = 100,
  ciStatus = "passing",
  githubUrl = "https://github.com/lehuyen/portfolio-le-huyen",
  actionsUrl,
}: TrustBadgesProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <TestCoverageBadge
        percentage={coveragePercentage}
        link={actionsUrl}
      />
      <CIStatusBadge
        status={ciStatus}
        link={actionsUrl}
      />
      <GitHubBadge repoUrl={githubUrl} />
    </div>
  )
}
