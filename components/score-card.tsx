interface ScoreCardProps {
  label: string
  score: number
  color: string
}

export default function ScoreCard({ label, score, color }: ScoreCardProps) {
  const percentage = Math.min(Math.max(score, 0), 100)
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-500"
    if (score >= 60) return "text-yellow-500"
    return "text-red-500"
  }

  return (
    <div className="p-4 bg-card border border-border rounded-lg">
      <p className="text-sm text-muted-foreground mb-3">{label}</p>
      <div className="flex items-end gap-3">
        <div className={`text-3xl font-bold ${getScoreColor(score)}`}>{score}</div>
        <div className="flex-1">
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all" style={{ width: `${percentage}%` }} />
          </div>
        </div>
      </div>
    </div>
  )
}
