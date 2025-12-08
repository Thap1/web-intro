"use client"

import { useState } from "react"
import Image from "next/image"
import { X, Loader2, Upload, ImageIcon } from "lucide-react"
import { UploadDropzone } from "@/lib/uploadthing"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

interface ImageUploadProps {
  value?: string
  onChange: (url: string | undefined) => void
  endpoint: "profileImage" | "projectImage"
  className?: string
}

async function deleteImage(url: string) {
  const res = await fetch("/api/uploadthing/delete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  })
  if (!res.ok) throw new Error("Failed to delete")
}

export function ImageUpload({
  value,
  onChange,
  endpoint,
  className,
}: ImageUploadProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [previousUrl, setPreviousUrl] = useState<string>()

  async function handleRemove() {
    if (!value) return

    setIsDeleting(true)
    try {
      await deleteImage(value)
      onChange(undefined)
      toast.success("Image removed")
    } catch {
      toast.error("Failed to remove image")
    } finally {
      setIsDeleting(false)
    }
  }

  async function handleUploadComplete(url: string) {
    // Delete old image if replacing
    if (previousUrl) {
      try {
        await deleteImage(previousUrl)
      } catch {
        console.error("Failed to delete old image")
      }
    }

    onChange(url)
    setPreviousUrl(url)
    toast.success("Image uploaded successfully")
  }

  if (value) {
    return (
      <div className={cn("relative", className)}>
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted">
          <Image
            src={value}
            alt="Uploaded image"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <Button
          type="button"
          variant="destructive"
          size="icon"
          className="absolute -top-2 -right-2 h-8 w-8 rounded-full shadow-lg"
          onClick={handleRemove}
          disabled={isDeleting}
        >
          {isDeleting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <X className="h-4 w-4" />
          )}
        </Button>
        <div className="absolute bottom-2 left-2 px-2 py-1 bg-background/80 backdrop-blur rounded text-xs text-muted-foreground">
          Click × to remove
        </div>
      </div>
    )
  }

  return (
    <UploadDropzone
      endpoint={endpoint}
      onClientUploadComplete={(res) => {
        if (res?.[0]?.url) handleUploadComplete(res[0].url)
      }}
      onUploadError={(error) => {
        toast.error(`Upload failed: ${error.message}`)
      }}
      className={cn("ut-label:text-muted-foreground ut-button:bg-primary", className)}
      appearance={{
        container: cn(
          "border-2 border-dashed rounded-lg p-8 cursor-pointer",
          "hover:border-primary/50 transition-colors",
          "bg-muted/30"
        ),
        uploadIcon: "text-muted-foreground w-10 h-10",
        label: "text-muted-foreground text-sm",
        allowedContent: "text-xs text-muted-foreground/70",
        button: "ut-ready:bg-primary ut-uploading:bg-primary/50 min-h-[44px]",
      }}
      content={{
        uploadIcon: () => (
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <ImageIcon className="w-6 h-6 text-primary" />
            </div>
          </div>
        ),
        label: () => (
          <div className="flex flex-col items-center gap-1 mt-4">
            <span className="font-medium text-foreground">Drop image here or click to upload</span>
            <span className="text-xs text-muted-foreground">JPG, PNG, WebP up to 4MB</span>
          </div>
        ),
      }}
    />
  )
}
