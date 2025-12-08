import { z } from "zod"

export const skillSchema = z.object({
  name: z.string().min(1, "Name is required"),
  category: z.string().min(1, "Category is required"),
  proficiency: z.number().min(0).max(100),
  order: z.number(),
})

export type SkillInput = z.infer<typeof skillSchema>

export const skillCategories = [
  "Testing Tools",
  "Languages",
  "Frameworks",
  "Other",
] as const
