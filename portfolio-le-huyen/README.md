# Portfolio Lê Huyền

Senior Tester Portfolio với 5+ năm kinh nghiệm trong Automation & Manual Testing.

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Database:** PostgreSQL with Prisma ORM
- **Testing:** Jest + React Testing Library
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database (local or cloud)

### Installation

```bash
# Clone repository
git clone https://github.com/your-username/portfolio-le-huyen.git
cd portfolio-le-huyen

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Fill in your values in .env.local

# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Seed database (optional)
npm run db:seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (Turbopack) |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript type checking |
| `npm run test` | Run Jest tests |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:migrate` | Run database migrations |
| `npm run db:seed` | Seed database with sample data |
| `npm run db:studio` | Open Prisma Studio |

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | Auth.js secret (32+ chars) |
| `NEXTAUTH_URL` | Production URL |
| `UPLOADTHING_SECRET` | UploadThing API key |
| `UPLOADTHING_APP_ID` | UploadThing app ID |

### Database Setup

**Option A: Neon (Recommended for Vercel)**
1. Create account at [neon.tech](https://neon.tech)
2. Create new project
3. Copy connection string to `DATABASE_URL`

**Option B: Docker Local**
```bash
docker run --name portfolio-db -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres
```

## Deployment

This project is deployed on [Vercel](https://vercel.com).

### Deploy to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables in Vercel

Add these in Vercel Project Settings > Environment Variables:
- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `UPLOADTHING_SECRET`
- `UPLOADTHING_APP_ID`

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css         # Global styles + CSS variables
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/
│   └── ui/                 # shadcn/ui components
├── lib/
│   ├── prisma.ts           # Prisma client singleton
│   ├── theme.ts            # Theme constants
│   └── utils.ts            # Utilities (cn function)
└── __tests__/              # Jest tests

prisma/
├── schema.prisma           # Database schema
└── seed.ts                 # Seed data

.github/
└── workflows/
    └── ci.yml              # GitHub Actions CI/CD
```

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

Coverage threshold: 80% (branches, functions, lines, statements)

## License

MIT
