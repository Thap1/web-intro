import 'dotenv/config'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
})
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('🌱 Starting seed...')

  // Clean existing data
  await prisma.skill.deleteMany()
  await prisma.experience.deleteMany()
  await prisma.project.deleteMany()
  await prisma.about.deleteMany()
  await prisma.contact.deleteMany()
  await prisma.user.deleteMany()

  // About
  await prisma.about.create({
    data: {
      content: `Xin chào! Tôi là Lê Huyền - Senior Tester với hơn 5 năm kinh nghiệm trong lĩnh vực QA và Testing.

Tôi đam mê việc đảm bảo chất lượng phần mềm thông qua automation testing và manual testing. Chuyên môn của tôi bao gồm Playwright, Selenium, Jest, và API testing với Postman.

Điểm khác biệt của tôi: Portfolio này chính là bằng chứng năng lực testing - với test coverage >80%, unit tests, và E2E automation.`
    }
  })
  console.log('✅ About created')

  // Skills - Testing Tools
  const testingTools = [
    { name: 'Playwright', category: 'Testing Tools', proficiency: 95, order: 1 },
    { name: 'Selenium', category: 'Testing Tools', proficiency: 90, order: 2 },
    { name: 'Postman', category: 'Testing Tools', proficiency: 88, order: 3 },
    { name: 'JMeter', category: 'Testing Tools', proficiency: 75, order: 4 },
  ]

  const languages = [
    { name: 'JavaScript', category: 'Languages', proficiency: 90, order: 1 },
    { name: 'TypeScript', category: 'Languages', proficiency: 85, order: 2 },
    { name: 'Python', category: 'Languages', proficiency: 80, order: 3 },
  ]

  const frameworks = [
    { name: 'Jest', category: 'Frameworks', proficiency: 88, order: 1 },
    { name: 'Cypress', category: 'Frameworks', proficiency: 82, order: 2 },
    { name: 'pytest', category: 'Frameworks', proficiency: 78, order: 3 },
  ]

  const otherSkills = [
    { name: 'Git', category: 'Other', proficiency: 90, order: 1 },
    { name: 'CI/CD', category: 'Other', proficiency: 85, order: 2 },
    { name: 'Agile/Scrum', category: 'Other', proficiency: 88, order: 3 },
  ]

  await prisma.skill.createMany({
    data: [...testingTools, ...languages, ...frameworks, ...otherSkills]
  })
  console.log('✅ Skills created')

  // Experience
  await prisma.experience.createMany({
    data: [
      {
        company: 'TechCorp Vietnam',
        role: 'Senior QA Engineer',
        startDate: new Date('2022-01-01'),
        endDate: null,
        description: `- Lead QA team của 5 người cho dự án fintech
- Xây dựng automation framework với Playwright từ đầu
- Giảm 40% bug escaped to production
- Implement CI/CD testing pipeline với GitHub Actions`,
        order: 1
      },
      {
        company: 'StartupXYZ',
        role: 'QA Engineer',
        startDate: new Date('2019-06-01'),
        endDate: new Date('2021-12-31'),
        description: `- Manual và automation testing cho e-commerce platform
- Viết và maintain 500+ test cases
- API testing với Postman và Newman
- Performance testing với JMeter`,
        order: 2
      },
      {
        company: 'SoftwareHouse',
        role: 'Junior Tester',
        startDate: new Date('2018-01-01'),
        endDate: new Date('2019-05-31'),
        description: `- Bắt đầu career với manual testing
- Học automation testing với Selenium
- Tham gia 10+ dự án outsourcing
- Training và mentor cho interns`,
        order: 3
      }
    ]
  })
  console.log('✅ Experience created')

  // Projects
  await prisma.project.createMany({
    data: [
      {
        title: 'E-commerce Automation Framework',
        description: `Xây dựng framework automation testing hoàn chỉnh cho platform e-commerce với 200K+ users.

Framework bao gồm: Page Object Model, data-driven testing, và CI/CD integration. Kết quả: giảm 60% thời gian regression testing.`,
        technologies: ['Playwright', 'TypeScript', 'GitHub Actions', 'Docker'],
        outcomes: 'Giảm 60% thời gian regression, 40% bug escaped',
        githubUrl: 'https://github.com/lehuyen/ecommerce-automation',
        liveUrl: null,
        featured: true,
        order: 1
      },
      {
        title: 'API Testing Suite',
        description: `Comprehensive API testing suite cho fintech REST APIs với 150+ endpoints.

Sử dụng Newman cho CI/CD integration, Postman collections với environment management, và custom assertions.`,
        technologies: ['Postman', 'Newman', 'JavaScript', 'Jenkins'],
        outcomes: '100% API coverage, 95% bug detection rate',
        githubUrl: 'https://github.com/lehuyen/api-testing-suite',
        liveUrl: null,
        featured: true,
        order: 2
      },
      {
        title: 'Performance Testing Dashboard',
        description: `Dashboard monitoring performance testing results với real-time metrics.

Integrate JMeter results với Grafana visualization, alerting cho performance regressions.`,
        technologies: ['JMeter', 'Grafana', 'InfluxDB', 'Python'],
        outcomes: 'Phát hiện 15+ performance bottlenecks',
        githubUrl: 'https://github.com/lehuyen/perf-dashboard',
        liveUrl: null,
        featured: false,
        order: 3
      }
    ]
  })
  console.log('✅ Projects created')

  // Contact
  await prisma.contact.create({
    data: {
      email: 'lehuyen.tester@gmail.com',
      phone: '+84 912 345 678',
      linkedin: 'https://linkedin.com/in/lehuyen-tester',
      github: 'https://github.com/lehuyen',
      twitter: 'https://twitter.com/lehuyen_qa'
    }
  })
  console.log('✅ Contact created')

  // Admin User (email: admin@admin.com, password: admin123)
  const hashedPassword = await bcrypt.hash('admin123', 10)
  await prisma.user.create({
    data: {
      email: 'admin@admin.com',
      password: hashedPassword,
      name: 'Admin'
    }
  })
  console.log('✅ Admin user created')

  console.log('🎉 Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
