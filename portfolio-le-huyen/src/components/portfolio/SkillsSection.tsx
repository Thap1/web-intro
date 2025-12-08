import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    title: "Testing Tools",
    skills: [
      { name: "Playwright", proficiency: 95 },
      { name: "Selenium", proficiency: 90 },
      { name: "Postman", proficiency: 85 },
      { name: "JMeter", proficiency: 80 },
      { name: "Cypress", proficiency: 85 },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "JavaScript", proficiency: 90 },
      { name: "TypeScript", proficiency: 85 },
      { name: "Python", proficiency: 80 },
      { name: "Java", proficiency: 75 },
    ],
  },
  {
    title: "Frameworks",
    skills: [
      { name: "Jest", proficiency: 90 },
      { name: "Pytest", proficiency: 85 },
      { name: "TestNG", proficiency: 80 },
      { name: "Mocha", proficiency: 75 },
    ],
  },
  {
    title: "Other Tools",
    skills: [
      { name: "Git", proficiency: 90 },
      { name: "CI/CD", proficiency: 85 },
      { name: "Docker", proficiency: 75 },
      { name: "Jira", proficiency: 90 },
      { name: "Agile/Scrum", proficiency: 90 },
    ],
  },
]

function SkillBar({ name, proficiency }: { name: string; proficiency: number }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs text-muted-foreground">{proficiency}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500"
          style={{ width: `${proficiency}%` }}
        />
      </div>
    </div>
  )
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Skills & Tools
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto mb-12 rounded-full"></div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <Card key={category.title} className="bg-card/50 backdrop-blur">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg text-primary">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.skills.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    proficiency={skill.proficiency}
                  />
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Skills Tags */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Core Competencies</p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "Test Automation",
              "API Testing",
              "Performance Testing",
              "Mobile Testing",
              "Security Testing",
              "Test Planning",
              "Bug Tracking",
              "Code Review",
            ].map((skill) => (
              <Badge key={skill} variant="secondary" className="text-sm">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
