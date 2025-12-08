import { SessionProvider } from "next-auth/react"
import { AdminSidebar } from "@/components/admin/AdminSidebar"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SessionProvider>
      <div className="flex min-h-screen bg-background">
        <AdminSidebar />
        <main className="flex-1 md:ml-0 mt-16 md:mt-0">
          <div className="container mx-auto p-6">{children}</div>
        </main>
      </div>
    </SessionProvider>
  )
}
