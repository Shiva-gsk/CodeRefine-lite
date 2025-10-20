"use client"

import { useState } from "react"
import { Download, ChevronDown, ChevronUp, Share2 } from "lucide-react"
import ScoreCard from "./score-card"
import SuggestionCard from "./suggestion-card"

interface ReviewResultsProps {
  review: any
  code: string
  fileName: string
  username?: string
  email?: string
}

export default function ReviewResults({ review, code, fileName, username, email }: ReviewResultsProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    overview: true,
    suggestions: true,
    refactoring: true,
  })
  const [savingToSheet, setSavingToSheet] = useState(false)

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const downloadResults = () => {
    const content = JSON.stringify(
      {
        fileName,
        username,
        email,
        timestamp: new Date().toISOString(),
        review,
      },
      null,
      2,
    )

    const blob = new Blob([content], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `review-${fileName}-${Date.now()}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const saveToGoogleSheet = async () => {
    setSavingToSheet(true)
    try {
      const response = await fetch("/api/save-to-sheet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          email,
          fileName,
          overallScore: review.overallScore,
          codeQuality: review.codeQuality,
          performance: review.performance,
          maintainability: review.maintainability,
          overview: review.overview,
          suggestionsCount: review.suggestions?.length || 0,
          timestamp: new Date().toISOString(),
        }),
      })

      const data = await response.json()
      if (response.ok) {
        alert("Review saved to Google Sheet successfully!")
      } else {
        alert(data.error || "Failed to save to Google Sheet")
      }
    } catch (error) {
      alert("Error saving to Google Sheet: " + (error as Error).message)
    } finally {
      setSavingToSheet(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Code Review Results</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Reviewed by {username} • {new Date().toLocaleDateString()}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={downloadResults}
            className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition-opacity"
          >
            <Download size={18} />
            Download
          </button>
          <button
            onClick={saveToGoogleSheet}
            disabled={savingToSheet}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            <Share2 size={18} />
            {savingToSheet ? "Saving..." : "Save to Sheet"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <ScoreCard label="Overall Score" score={review.overallScore} color="primary" />
        <ScoreCard label="Code Quality" score={review.codeQuality} color="chart-1" />
        <ScoreCard label="Performance" score={review.performance} color="chart-2" />
        <ScoreCard label="Maintainability" score={review.maintainability} color="chart-3" />
      </div>

      <div className="space-y-4">
        <div className="border border-border rounded-lg overflow-hidden bg-card">
          <button
            onClick={() => toggleSection("overview")}
            className="w-full px-6 py-4 flex items-center justify-between bg-secondary/20 hover:bg-secondary/30 transition-colors"
          >
            <h3 className="font-semibold text-foreground">Overview</h3>
            {expandedSections.overview ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
          {expandedSections.overview && (
            <div className="px-6 py-4 border-t border-border">
              <p className="text-foreground whitespace-pre-wrap">{review.overview}</p>
            </div>
          )}
        </div>

        <div className="border border-border rounded-lg overflow-hidden bg-card">
          <button
            onClick={() => toggleSection("suggestions")}
            className="w-full px-6 py-4 flex items-center justify-between bg-secondary/20 hover:bg-secondary/30 transition-colors"
          >
            <h3 className="font-semibold text-foreground">Suggestions ({review.suggestions?.length || 0})</h3>
            {expandedSections.suggestions ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
          {expandedSections.suggestions && (
            <div className="px-6 py-4 border-t border-border space-y-3">
              {review.suggestions && review.suggestions.length > 0 ? (
                review.suggestions.map((suggestion: any, idx: number) => (
                  <SuggestionCard
                    key={idx}
                    title={suggestion.title}
                    description={suggestion.description}
                    severity={suggestion.severity}
                  />
                ))
              ) : (
                <p className="text-muted-foreground">No suggestions</p>
              )}
            </div>
          )}
        </div>

        <div className="border border-border rounded-lg overflow-hidden bg-card">
          <button
            onClick={() => toggleSection("refactoring")}
            className="w-full px-6 py-4 flex items-center justify-between bg-secondary/20 hover:bg-secondary/30 transition-colors"
          >
            <h3 className="font-semibold text-foreground">Refactoring Tips ({review.refactoringTips?.length || 0})</h3>
            {expandedSections.refactoring ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
          {expandedSections.refactoring && (
            <div className="px-6 py-4 border-t border-border space-y-3">
              {review.refactoringTips && review.refactoringTips.length > 0 ? (
                review.refactoringTips.map((tip: any, idx: number) => (
                  <div key={idx} className="p-3 bg-background rounded border border-border">
                    <p className="font-semibold text-foreground mb-1">{tip.title}</p>
                    <p className="text-sm text-muted-foreground">{tip.tip}</p>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground">No refactoring tips</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
