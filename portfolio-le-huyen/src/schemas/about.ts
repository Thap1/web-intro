import { z } from "zod"

export const aboutSchema = z.object({
  content: z.string().min(10, "Content must be at least 10 characters"),
})

export type AboutInput = z.infer<typeof aboutSchema>
