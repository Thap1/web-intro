import { z } from "zod"

export const projectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  technologies: z.array(z.string()).min(1, "At least one technology is required"),
  outcomes: z.string().optional(),
  githubUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
  liveUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
  imageUrl: z.string().optional(),
  featured: z.boolean(),
  order: z.number(),
})

export type ProjectInput = z.infer<typeof projectSchema>
