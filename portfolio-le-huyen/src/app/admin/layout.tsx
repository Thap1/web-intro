import { SessionProvider } from "next-auth/react"
import { AdminSidebar } from "@/components/admin/AdminSidebar"
import { QueryProvider } from "@/lib/query-provider"
import { Toaster } from "@/components/ui/sonner"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SessionProvider>
      <QueryProvider>
        <div className="flex min-h-screen bg-background">
          <AdminSidebar />
          <main className="flex-1 md:ml-0 mt-16 md:mt-0">
            <div className="container mx-auto p-6">{children}</div>
          </main>
        </div>
        <Toaster position="top-right" richColors />
      </QueryProvider>
    </SessionProvider>
  )
}
