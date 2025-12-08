"use client"

import { useState, useEffect } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { contactSchema, type ContactInput } from "@/schemas/contact"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form"
import { toast } from "sonner"
import { Loader2, Save, ArrowLeft, Mail, Phone, Linkedin, Github, Twitter, Eye } from "lucide-react"
import Link from "next/link"
import { ContentPreview } from "@/components/admin/ContentPreview"

interface ContactData {
  id: string
  email: string
  phone: string | null
  linkedin: string | null
  github: string | null
  twitter: string | null
}

async function fetchContact(): Promise<ContactData | null> {
  const res = await fetch("/api/admin/contact")
  if (!res.ok) throw new Error("Failed to fetch contact")
  return res.json()
}

async function updateContact(data: ContactInput): Promise<ContactData> {
  const res = await fetch("/api/admin/contact", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error("Failed to update contact")
  return res.json()
}

export default function ContactPage() {
  const [previewOpen, setPreviewOpen] = useState(false)
  const queryClient = useQueryClient()

  const { data: contact, isLoading } = useQuery({
    queryKey: ["contact"],
    queryFn: fetchContact,
  })

  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      email: "",
      phone: "",
      linkedin: "",
      github: "",
      twitter: "",
    },
  })

  useEffect(() => {
    if (contact) {
      form.reset({
        email: contact.email,
        phone: contact.phone || "",
        linkedin: contact.linkedin || "",
        github: contact.github || "",
        twitter: contact.twitter || "",
      })
    }
  }, [contact, form])

  const mutation = useMutation({
    mutationFn: updateContact,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contact"] })
      toast.success("Contact information updated successfully!")
    },
    onError: () => {
      toast.error("Failed to update contact information")
    },
  })

  const onSubmit = (data: ContactInput) => {
    mutation.mutate(data)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  const watchedValues = form.watch()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin">
            <Button variant="ghost" size="icon" className="min-h-[44px] min-w-[44px]">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Contact Information</h1>
            <p className="text-muted-foreground">Update your contact details and social links</p>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => setPreviewOpen(true)}
          className="min-h-[44px]"
        >
          <Eye className="w-4 h-4 mr-2" />
          Preview
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Primary Contact</CardTitle>
            <CardDescription>
              Your main contact information displayed on the portfolio.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Email Address
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="your@email.com"
                          className="min-h-[44px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        Phone Number (Optional)
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          placeholder="+84 123 456 789"
                          className="min-h-[44px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="pt-4">
                  <Button type="submit" disabled={mutation.isPending} className="w-full min-h-[44px]">
                    {mutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Social Links</CardTitle>
            <CardDescription>
              Connect your social media profiles.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="linkedin"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Linkedin className="w-4 h-4" />
                        LinkedIn (Optional)
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="https://linkedin.com/in/yourprofile"
                          className="min-h-[44px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>Full URL to your LinkedIn profile</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="github"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Github className="w-4 h-4" />
                        GitHub (Optional)
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="https://github.com/yourusername"
                          className="min-h-[44px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>Full URL to your GitHub profile</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="twitter"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Twitter className="w-4 h-4" />
                        Twitter/X (Optional)
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="https://twitter.com/yourusername"
                          className="min-h-[44px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>Full URL to your Twitter profile</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="pt-4">
                  <Button type="submit" disabled={mutation.isPending} className="w-full min-h-[44px]">
                    {mutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <ContentPreview
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        title="Contact Section"
      >
        <div className="py-12 px-4 bg-muted/30">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Contact Me</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8 rounded-full"></div>
            <div className="space-y-4">
              {watchedValues.email && (
                <div className="flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5 text-primary" />
                  <span>{watchedValues.email}</span>
                </div>
              )}
              {watchedValues.phone && (
                <div className="flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5 text-primary" />
                  <span>{watchedValues.phone}</span>
                </div>
              )}
              <div className="flex items-center justify-center gap-4 pt-4">
                {watchedValues.linkedin && (
                  <Button variant="outline" size="icon">
                    <Linkedin className="w-5 h-5" />
                  </Button>
                )}
                {watchedValues.github && (
                  <Button variant="outline" size="icon">
                    <Github className="w-5 h-5" />
                  </Button>
                )}
                {watchedValues.twitter && (
                  <Button variant="outline" size="icon">
                    <Twitter className="w-5 h-5" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </ContentPreview>
    </div>
  )
}
