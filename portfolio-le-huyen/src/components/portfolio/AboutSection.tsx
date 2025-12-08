import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

const highlights = [
  "5+ năm kinh nghiệm Testing trong các dự án Enterprise",
  "Chuyên gia Automation Testing với Playwright, Selenium, Cypress",
  "Kinh nghiệm Manual Testing với quy trình Agile/Scrum",
  "Đam mê cải tiến quy trình và đảm bảo chất lượng phần mềm",
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          About Me
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto mb-12 rounded-full"></div>

        <div className="space-y-8">
          {/* Introduction */}
          <Card className="bg-card/50 backdrop-blur">
            <CardContent className="p-6 md:p-8">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Xin chào! Tôi là <span className="text-foreground font-semibold">Lê Huyền</span>,
                một Senior Tester với hơn 5 năm kinh nghiệm trong lĩnh vực đảm bảo chất lượng phần mềm.
                Tôi đã làm việc với nhiều dự án từ startup đến enterprise, tập trung vào việc xây dựng
                các hệ thống testing automation hiệu quả và đáng tin cậy.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                Với niềm đam mê về chất lượng phần mềm, tôi luôn tìm cách cải tiến quy trình testing
                và áp dụng các best practices mới nhất. Tôi tin rằng testing không chỉ là tìm bug,
                mà còn là đảm bảo trải nghiệm tốt nhất cho người dùng cuối.
              </p>
            </CardContent>
          </Card>

          {/* Key Highlights */}
          <div className="grid md:grid-cols-2 gap-4">
            {highlights.map((highlight, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur">
                <CardContent className="p-4 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground">{highlight}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
