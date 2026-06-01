"use server"

import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"

function safeRedirectPath(path: string | null | undefined): string {
  if (!path) return "/"
  if (!path.startsWith("/") || path.startsWith("//")) return "/"
  return path
}

export async function loginAction(
  _prevState: { error?: string } | undefined,
  formData: FormData
) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string
  const redirectTo = safeRedirectPath(formData.get("redirectTo") as string)

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) return { error: "Invalid email or password" }

  redirect(redirectTo)
}
