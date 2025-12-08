"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Twitter,
  Copy,
  Check,
  MapPin,
} from "lucide-react"

const contactInfo = {
  email: "lehuyen@example.com",
  phone: "+84 123 456 789",
  location: "Ho Chi Minh City, Vietnam",
  linkedin: "https://linkedin.com/in/lehuyen",
  github: "https://github.com/lehuyen",
  twitter: "https://twitter.com/lehuyen",
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      toast.success("Copied to clipboard!")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Failed to copy")
    }
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleCopy}
      className="h-8 w-8"
      title={`Copy ${label}`}
    >
      {copied ? (
        <Check className="h-4 w-4 text-accent" />
      ) : (
        <Copy className="h-4 w-4" />
      )}
    </Button>
  )
}

export function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Get In Touch
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto mb-4 rounded-full"></div>
        <p className="text-center text-muted-foreground mb-12 max-w-md mx-auto">
          Interested in working together? Feel free to reach out through any of
          the channels below.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Contact Details */}
          <Card className="bg-card/50 backdrop-blur">
            <CardContent className="p-6 space-y-6">
              {/* Email */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-foreground hover:text-primary transition-colors"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
                <CopyButton text={contactInfo.email} label="email" />
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <a
                      href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                      className="text-foreground hover:text-primary transition-colors"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>
                <CopyButton text={contactInfo.phone} label="phone" />
              </div>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-foreground">{contactInfo.location}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Social Links */}
          <Card className="bg-card/50 backdrop-blur">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-6">Connect With Me</h3>
              <div className="space-y-4">
                {/* LinkedIn */}
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#0077b5]/10 flex items-center justify-center group-hover:bg-[#0077b5]/20 transition-colors">
                    <Linkedin className="w-5 h-5 text-[#0077b5]" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">LinkedIn</p>
                    <p className="text-sm text-muted-foreground">
                      /in/lehuyen
                    </p>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={contactInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center group-hover:bg-foreground/20 transition-colors">
                    <Github className="w-5 h-5 text-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">GitHub</p>
                    <p className="text-sm text-muted-foreground">@lehuyen</p>
                  </div>
                </a>

                {/* Twitter */}
                <a
                  href={contactInfo.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#1da1f2]/10 flex items-center justify-center group-hover:bg-[#1da1f2]/20 transition-colors">
                    <Twitter className="w-5 h-5 text-[#1da1f2]" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">Twitter</p>
                    <p className="text-sm text-muted-foreground">@lehuyen</p>
                  </div>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
