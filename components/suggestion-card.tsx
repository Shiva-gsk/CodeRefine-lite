interface SuggestionCardProps {
  title: string
  description: string
  severity: "high" | "medium" | "low"
}

export default function SuggestionCard({ title, description, severity }: SuggestionCardProps) {
  const severityColors = {
    high: "bg-destructive/10 text-destructive border-destructive/30",
    medium: "bg-yellow-500/10 text-yellow-600 border-yellow-500/30",
    low: "bg-blue-500/10 text-blue-600 border-blue-500/30",
  }

  return (
    <div className="p-3 bg-background rounded border border-border">
      <div className="flex items-start justify-between gap-3 mb-2">
        <p className="font-semibold text-foreground">{title}</p>
        <span className={`px-2 py-1 text-xs font-semibold rounded border ${severityColors[severity]}`}>
          {severity.charAt(0).toUpperCase() + severity.slice(1)}
        </span>
      </div>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
