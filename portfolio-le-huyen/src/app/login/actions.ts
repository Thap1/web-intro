"use server"

import { signIn } from "@/lib/auth"
import { loginSchema, type LoginInput } from "@/schemas/auth"
import { AuthError } from "next-auth"

export async function loginAction(data: LoginInput) {
  const validatedFields = loginSchema.safeParse(data)

  if (!validatedFields.success) {
    return {
      success: false,
      error: "Invalid input",
    }
  }

  try {
    await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    })

    return { success: true }
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { success: false, error: "Invalid email or password" }
        default:
          return { success: false, error: "Something went wrong" }
      }
    }
    throw error
  }
}
