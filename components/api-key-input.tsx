"use client"

import { useState } from "react"
import { X } from "lucide-react"

interface ApiKeyInputProps {
  apiKey: string
  onApiKeyChange: (key: string) => void
  onClose: () => void
}

export default function ApiKeyInput({ apiKey, onApiKeyChange, onClose }: ApiKeyInputProps) {
  const [showKey, setShowKey] = useState(false)

  return (
    <div className="mb-8 p-4 bg-card border border-border rounded-lg">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-foreground mb-1">Gemini API Key</h3>
          <p className="text-sm text-muted-foreground">
            Enter your Google Gemini API key. Your key is never stored and only used for this session.
          </p>
        </div>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
          <X size={20} />
        </button>
      </div>

      <div className="flex gap-2">
        <input
          type={showKey ? "text" : "password"}
          value={apiKey}
          onChange={(e) => onApiKeyChange(e.target.value)}
          placeholder="sk-..."
          className="flex-1 px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          onClick={() => setShowKey(!showKey)}
          className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition-opacity text-sm font-medium"
        >
          {showKey ? "Hide" : "Show"}
        </button>
      </div>

      <p className="text-xs text-muted-foreground mt-2">
        Get your API key from{" "}
        <a
          href="https://makersuite.google.com/app/apikey"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          Google AI Studio
        </a>
      </p>
    </div>
  )
}
