import { z } from "zod"

export const contactSchema = z.object({
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  linkedin: z.string().url("Invalid URL").optional().or(z.literal("")),
  github: z.string().url("Invalid URL").optional().or(z.literal("")),
  twitter: z.string().url("Invalid URL").optional().or(z.literal("")),
})

export type ContactInput = z.infer<typeof contactSchema>
