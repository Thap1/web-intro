import { auth } from "@/lib/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Wrench, Briefcase, FolderKanban, Mail } from "lucide-react"
import Link from "next/link"

const sections = [
  {
    title: "About",
    description: "Manage your personal introduction",
    href: "/admin/about",
    icon: User,
  },
  {
    title: "Skills",
    description: "Add and manage your technical skills",
    href: "/admin/skills",
    icon: Wrench,
  },
  {
    title: "Experience",
    description: "Update your work history",
    href: "/admin/experience",
    icon: Briefcase,
  },
  {
    title: "Projects",
    description: "Showcase your best work",
    href: "/admin/projects",
    icon: FolderKanban,
  },
  {
    title: "Contact",
    description: "Update contact information",
    href: "/admin/contact",
    icon: Mail,
  },
]

export default async function AdminDashboard() {
  const session = await auth()

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold">Welcome back{session?.user?.name ? `, ${session.user.name}` : ""}!</h1>
        <p className="text-muted-foreground mt-1">
          Manage your portfolio content from here.
        </p>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map((section) => {
          const Icon = section.icon
          return (
            <Link key={section.href} href={section.href}>
              <Card className="hover:bg-muted/50 transition-colors cursor-pointer h-full">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{section.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{section.description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Quick Links */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Links</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:underline"
          >
            View Portfolio &rarr;
          </a>
          <a
            href="https://github.com/lehuyen/portfolio-le-huyen"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:underline"
          >
            GitHub Repository &rarr;
          </a>
        </CardContent>
      </Card>
    </div>
  )
}
