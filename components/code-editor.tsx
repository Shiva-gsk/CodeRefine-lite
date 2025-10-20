"use client"

interface CodeEditorProps {
  code: string
  onChange: (code: string) => void
  fileName: string
}

export default function CodeEditor({ code, onChange, fileName }: CodeEditorProps) {
  return (
    <div className="border border-border rounded-lg overflow-hidden bg-card">
      {fileName && (
        <div className="px-4 py-2 bg-secondary/20 border-b border-border text-sm text-muted-foreground font-mono">
          {fileName}
        </div>
      )}
      <textarea
        value={code}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste your code here or upload a file..."
        className="w-full h-96 p-4 bg-background text-foreground font-mono text-sm resize-none focus:outline-none"
      />
    </div>
  )
}
