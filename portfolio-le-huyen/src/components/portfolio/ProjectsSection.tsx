"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Github, ExternalLink, ChevronRight } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "E-Commerce Test Automation Framework",
    description:
      "Built a comprehensive Playwright-based automation framework for a large e-commerce platform. Reduced regression testing time by 70%.",
    fullDescription:
      "Developed and implemented a scalable test automation framework using Playwright and TypeScript. The framework supports parallel test execution, cross-browser testing, and integrates seamlessly with CI/CD pipelines. Key features include page object model architecture, custom reporting, and visual regression testing.",
    technologies: ["Playwright", "TypeScript", "GitHub Actions", "Docker"],
    outcomes: "70% reduction in regression testing time, 85% automation coverage",
    imageUrl: "/projects/ecommerce.jpg",
    githubUrl: "https://github.com/lehuyen/ecommerce-automation",
    liveUrl: null,
    featured: true,
  },
  {
    id: 2,
    title: "API Testing Suite for Fintech App",
    description:
      "Designed and implemented API testing suite for a fintech application with 500+ endpoints.",
    fullDescription:
      "Created a robust API testing framework using Postman and Newman, with automated collection runs integrated into Jenkins pipeline. Implemented contract testing, performance testing, and security testing for RESTful APIs. The suite covers authentication, authorization, data validation, and error handling scenarios.",
    technologies: ["Postman", "Newman", "Jenkins", "Python"],
    outcomes: "Detected 40+ critical bugs before production",
    imageUrl: "/projects/fintech.jpg",
    githubUrl: "https://github.com/lehuyen/api-testing-suite",
    liveUrl: null,
    featured: true,
  },
  {
    id: 3,
    title: "Performance Testing Dashboard",
    description:
      "Created a real-time performance monitoring dashboard using JMeter and Grafana.",
    fullDescription:
      "Built a comprehensive performance testing solution that combines JMeter for load testing with Grafana for real-time visualization. The dashboard displays key metrics like response time, throughput, error rate, and server resource utilization. Implemented automated performance regression detection with alerting capabilities.",
    technologies: ["JMeter", "Grafana", "InfluxDB", "Docker"],
    outcomes: "Improved system capacity planning by 50%",
    imageUrl: "/projects/performance.jpg",
    githubUrl: "https://github.com/lehuyen/performance-dashboard",
    liveUrl: "https://perf-dashboard.demo.com",
    featured: false,
  },
  {
    id: 4,
    title: "Mobile App Testing Framework",
    description:
      "Developed cross-platform mobile testing framework supporting iOS and Android.",
    fullDescription:
      "Implemented a mobile test automation framework using Appium with support for both iOS and Android platforms. The framework includes device farm integration, visual testing, and gesture automation. Achieved consistent test execution across 20+ device configurations.",
    technologies: ["Appium", "Java", "TestNG", "BrowserStack"],
    outcomes: "Enabled testing across 20+ device configurations",
    imageUrl: "/projects/mobile.jpg",
    githubUrl: "https://github.com/lehuyen/mobile-testing",
    liveUrl: null,
    featured: false,
  },
]

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="bg-card/50 backdrop-blur hover:bg-card/70 transition-all cursor-pointer group overflow-hidden">
          {/* Project Image */}
          <div className="relative h-48 bg-muted overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <span className="text-4xl font-bold text-primary/30">
                {project.title.charAt(0)}
              </span>
            </div>
            {project.featured && (
              <Badge className="absolute top-3 right-3 bg-accent">Featured</Badge>
            )}
          </div>

          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-1 mb-4">
              {project.technologies.slice(0, 3).map((tech) => (
                <Badge key={tech} variant="outline" className="text-xs">
                  {tech}
                </Badge>
              ))}
              {project.technologies.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{project.technologies.length - 3}
                </Badge>
              )}
            </div>

            {/* Outcome */}
            {project.outcomes && (
              <p className="text-xs text-accent font-medium">
                {project.outcomes}
              </p>
            )}

            {/* View More */}
            <div className="flex items-center text-sm text-primary mt-4 group-hover:translate-x-1 transition-transform">
              View Details <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </CardContent>
        </Card>
      </DialogTrigger>

      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">{project.title}</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {project.outcomes}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Full Description */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2">
              Description
            </h4>
            <p className="text-muted-foreground">{project.fullDescription}</p>
          </div>

          {/* Technologies */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
            {project.githubUrl && (
              <Button variant="outline" asChild>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-4 h-4 mr-2" />
                  View Code
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button asChild>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Projects
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto mb-12 rounded-full"></div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects
            .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
            .map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
        </div>
      </div>
    </section>
  )
}
