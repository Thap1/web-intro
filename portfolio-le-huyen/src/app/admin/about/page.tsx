"use client"

import { useState, useEffect } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { aboutSchema, type AboutInput } from "@/schemas/about"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { toast } from "sonner"
import { Loader2, Save, ArrowLeft, Eye } from "lucide-react"
import Link from "next/link"
import { ContentPreview } from "@/components/admin/ContentPreview"

interface AboutData {
  id: string
  content: string
}

async function fetchAbout(): Promise<AboutData | null> {
  const res = await fetch("/api/admin/about")
  if (!res.ok) throw new Error("Failed to fetch about")
  return res.json()
}

async function updateAbout(data: AboutInput): Promise<AboutData> {
  const res = await fetch("/api/admin/about", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error("Failed to update about")
  return res.json()
}

export default function AboutPage() {
  const [previewOpen, setPreviewOpen] = useState(false)
  const queryClient = useQueryClient()

  const { data: about, isLoading } = useQuery({
    queryKey: ["about"],
    queryFn: fetchAbout,
  })

  const form = useForm<AboutInput>({
    resolver: zodResolver(aboutSchema),
    defaultValues: {
      content: "",
    },
  })

  useEffect(() => {
    if (about?.content) {
      form.reset({ content: about.content })
    }
  }, [about, form])

  const mutation = useMutation({
    mutationFn: updateAbout,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["about"] })
      toast.success("About section updated successfully!")
    },
    onError: () => {
      toast.error("Failed to update about section")
    },
  })

  const onSubmit = (data: AboutInput) => {
    mutation.mutate(data)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold">About Section</h1>
          <p className="text-muted-foreground">Manage your personal introduction</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Personal Introduction</CardTitle>
          <CardDescription>
            Write about yourself, your background, and what drives you as a professional.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>About Content</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Write about yourself..."
                        className="min-h-[300px] resize-y"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex flex-col-reverse sm:flex-row justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setPreviewOpen(true)}
                  className="min-h-[44px]"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button type="submit" disabled={mutation.isPending} className="min-h-[44px]">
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

      <ContentPreview
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        title="About Section"
      >
        <div className="py-12 px-4 bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4">About Me</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8 rounded-full"></div>
            <div className="bg-card/50 backdrop-blur rounded-lg p-6">
              <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
                {form.watch("content") || "No content yet..."}
              </p>
            </div>
          </div>
        </div>
      </ContentPreview>
    </div>
  )
}
