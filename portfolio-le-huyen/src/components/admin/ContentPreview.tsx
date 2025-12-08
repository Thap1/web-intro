"use client"

import { useState } from "react"
import { Monitor, Tablet, Smartphone, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ContentPreviewProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  children: React.ReactNode
}

const viewports = {
  mobile: { width: 375, label: "Mobile", icon: Smartphone },
  tablet: { width: 768, label: "Tablet", icon: Tablet },
  desktop: { width: 1280, label: "Desktop", icon: Monitor },
} as const

export function ContentPreview({
  open,
  onOpenChange,
  title,
  children,
}: ContentPreviewProps) {
  const [viewport, setViewport] = useState<keyof typeof viewports>("desktop")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[95vw] w-full max-h-[90vh] p-0 overflow-hidden">
        <DialogHeader className="p-4 border-b flex flex-row items-center justify-between space-y-0">
          <DialogTitle className="text-lg font-semibold">
            Preview: {title}
          </DialogTitle>
          <div className="flex items-center gap-2">
            <div className="flex gap-1 border rounded-lg p-1">
              {Object.entries(viewports).map(([key, { label, icon: Icon }]) => (
                <Button
                  key={key}
                  variant={viewport === key ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewport(key as keyof typeof viewports)}
                  className="h-8 w-8 p-0"
                  title={label}
                >
                  <Icon className="h-4 w-4" />
                </Button>
              ))}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onOpenChange(false)}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        <div className="p-4 overflow-auto bg-muted/50 min-h-[60vh]">
          <div
            className={cn(
              "mx-auto bg-background rounded-lg border shadow-sm transition-all duration-300 overflow-hidden",
              viewport === "mobile" && "max-w-[375px]",
              viewport === "tablet" && "max-w-[768px]",
              viewport === "desktop" && "max-w-[1280px]"
            )}
          >
            <div className="p-6">{children}</div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
