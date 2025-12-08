import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Github, Linkedin, Mail } from "lucide-react"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-16 pb-12 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Profile Photo */}
          <div className="relative">
            <Avatar className="w-48 h-48 md:w-64 md:h-64 border-4 border-primary/50 shadow-2xl shadow-primary/20">
              <AvatarImage src="/profile.jpg" alt="Lê Huyền - Senior Tester" />
              <AvatarFallback className="bg-gradient-to-br from-primary/20 to-accent/20 text-5xl md:text-6xl font-bold text-primary">
                LH
              </AvatarFallback>
            </Avatar>
            {/* Status Badge */}
            <Badge className="absolute bottom-4 right-0 bg-accent text-accent-foreground">
              Available for hire
            </Badge>
          </div>

          {/* Text Content */}
          <div className="text-center md:text-left max-w-xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Lê Huyền
            </h1>
            <h2 className="text-xl md:text-2xl text-primary font-semibold mb-4">
              Senior Tester
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              5+ năm kinh nghiệm | Automation & Manual Testing
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-8">
              <Badge variant="outline" className="text-sm py-1 px-3">
                <span className="inline-block w-2 h-2 rounded-full bg-accent mr-2"></span>
                Test Coverage &gt;80%
              </Badge>
              <Badge variant="outline" className="text-sm py-1 px-3">
                Playwright Expert
              </Badge>
              <Badge variant="outline" className="text-sm py-1 px-3">
                CI/CD Automation
              </Badge>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <Button size="lg" asChild>
                <a href="#contact">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Me
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a
                  href="https://github.com/lehuyen"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-4 h-4 mr-2" />
                  GitHub
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a
                  href="https://linkedin.com/in/lehuyen"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
