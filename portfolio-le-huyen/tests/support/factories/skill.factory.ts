/**
 * Skill factory for generating test data
 *
 * Usage:
 *   import { createSkill, createSkills } from '../support/factories/skill.factory'
 *   const skill = createSkill()
 *   const skills = createSkills(5)
 */

const randomString = (length: number): string => {
  const chars = 'abcdefghijklmnopqrstuvwxyz'
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}

const skillNames = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'PostgreSQL',
  'Tailwind CSS',
  'GraphQL',
  'Docker',
  'AWS',
  'Git',
  'Python',
  'Java',
  'Go',
  'Rust',
  'Kubernetes',
]

const categories = ['Frontend', 'Backend', 'Database', 'DevOps', 'Cloud', 'Mobile']

export interface Skill {
  id: number
  name: string
  level: number
  category: string
  createdAt: string
  updatedAt: string
}

export interface SkillOverrides {
  id?: number
  name?: string
  level?: number
  category?: string
  createdAt?: string
  updatedAt?: string
}

/**
 * Create a single skill with optional overrides
 */
export const createSkill = (overrides: SkillOverrides = {}): Skill => {
  const now = new Date().toISOString()
  return {
    id: Math.floor(Math.random() * 10000),
    name: skillNames[Math.floor(Math.random() * skillNames.length)] + '_' + randomString(4),
    level: Math.floor(Math.random() * 41) + 60, // 60-100
    category: categories[Math.floor(Math.random() * categories.length)],
    createdAt: now,
    updatedAt: now,
    ...overrides,
  }
}

/**
 * Create multiple skills
 */
export const createSkills = (count: number, overrides: SkillOverrides = {}): Skill[] => {
  return Array.from({ length: count }, () => createSkill(overrides))
}

/**
 * Create a skill with specific category
 */
export const createSkillInCategory = (category: string, overrides: SkillOverrides = {}): Skill => {
  return createSkill({ category, ...overrides })
}
