"use client"

import { Sparkles } from "lucide-react"

export default function Header() {
  return (
    <header className="relative border-b border-border/50 bg-gradient-to-b from-card via-card to-background backdrop-blur-sm">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-20 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 py-8 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg">
              <Sparkles className="text-white" size={24} />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold gradient-text">CodeRefine</h1>
            <p className="text-sm text-muted-foreground">AI-Powered Code Reviews</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground/80 font-medium">Privacy-First • No Data Storage</p>
        </div>
      </div>
    </header>
  )
}
