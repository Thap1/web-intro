import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-foreground">
          Portfolio Lê Huyền
        </h1>
        <p className="mt-4 text-muted-foreground">
          Senior Tester | Automation & Manual Testing
        </p>
      </div>

      <div className="flex gap-4">
        <Button>Primary Button</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
      </div>

      <div className="flex gap-2">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Destructive</Badge>
      </div>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-primary">Theme Test Card</CardTitle>
          <CardDescription>Testing dark theme configuration</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Background: <code className="font-mono text-accent">#0f172a</code> (slate-900)
          </p>
          <p className="text-sm text-muted-foreground">
            Primary: <code className="font-mono text-primary">#06b6d4</code> (cyan-500)
          </p>
          <p className="text-sm text-muted-foreground">
            Accent: <code className="font-mono text-accent">#10b981</code> (emerald-500)
          </p>
        </CardContent>
      </Card>

      <p className="text-sm text-muted-foreground">
        Font: <span className="font-sans">Inter (sans)</span> |{" "}
        <span className="font-mono">JetBrains Mono (mono)</span>
      </p>
    </main>
  )
}
