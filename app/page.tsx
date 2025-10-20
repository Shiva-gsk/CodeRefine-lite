"use client"

import { useState } from "react"
import Header from "@/components/header"
import FileUpload from "@/components/file-upload"
import CodeEditor from "@/components/code-editor"
import ReviewResults from "@/components/review-results"
import ApiKeyInput from "@/components/api-key-input"
import UserInfoForm from "@/components/user-info-form"

export default function Home() {
  const [uploadedCode, setUploadedCode] = useState<string>("")
  const [fileName, setFileName] = useState<string>("")
  const [apiKey, setApiKey] = useState<string>("")
  const [username, setUsername] = useState<string>("")
  const [email, setEmail] = useState<string>("")
  const [review, setReview] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [showApiKeyInput, setShowApiKeyInput] = useState(true)
  const [userInfoSubmitted, setUserInfoSubmitted] = useState(false)

  const handleFileUpload = (code: string, name: string) => {
    setUploadedCode(code)
    setFileName(name)
  }

  const handleCodeChange = (code: string) => {
    setUploadedCode(code)
  }

  const handleUserInfoSubmit = (name: string, userEmail: string) => {
    setUsername(name)
    setEmail(userEmail)
    setUserInfoSubmitted(true)
  }

  const handleReview = async () => {
    if (!uploadedCode.trim()) {
      alert("Please upload or paste code first")
      return
    }

    if (!apiKey.trim()) {
      alert("Please enter your Gemini API key")
      return
    }

    if (!username.trim() || !email.trim()) {
      alert("Please enter your username and email")
      return
    }

    setLoading(true)
    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: uploadedCode,
          fileName: fileName,
          apiKey: apiKey,
          username: username,
          email: email,
        }),
      })

      try {
        const cloned = response.clone()
        const reviewJson = await cloned.json()

        // Map review response to the shape expected by /api/save-to-sheet
        const payload = {
          username,
          email,
          fileName,
          overallScore:
            reviewJson.overallScore ?? reviewJson.overall_score ?? reviewJson.score ?? null,
          codeQuality:
            reviewJson.codeQuality ??
            reviewJson.code_quality ??
            reviewJson.metrics?.codeQuality ??
            null,
          performance:
            reviewJson.performance ??
            reviewJson.metrics?.performance ??
            null,
          maintainability:
            reviewJson.maintainability ??
            reviewJson.metrics?.maintainability ??
            null,
          overview: reviewJson.overview ?? reviewJson.summary ?? reviewJson.text ?? null,
          suggestionsCount:
            reviewJson.suggestionsCount ??
            reviewJson.suggestions_count ??
            (Array.isArray(reviewJson.suggestions) ? reviewJson.suggestions.length : null),
          timestamp: reviewJson.timestamp ?? new Date().toISOString(),
          status: response.ok ? "success" : "error",
          code: uploadedCode,
        }

        await fetch("/api/save-to-sheet", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      } catch (err) {
        console.error("Failed to save to sheet:", err)
      }

      const data = await response.json()
      if (response.ok) {
        setReview(data)
      } else {
        alert(data.error || "Failed to generate review")
      }
    } catch (error) {
      alert("Error generating review: " + (error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {showApiKeyInput && (
          <ApiKeyInput apiKey={apiKey} onApiKeyChange={setApiKey} onClose={() => setShowApiKeyInput(false)} />
        )}

        {!userInfoSubmitted && <UserInfoForm onSubmit={handleUserInfoSubmit} />}

        {userInfoSubmitted && (
          <>
            <div className="mb-6 p-4 bg-secondary/10 border border-secondary/20 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Logged in as: <span className="font-semibold text-foreground">{username}</span> ({email})
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-foreground">Upload Code</h2>
                <FileUpload onFileUpload={handleFileUpload} />
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-foreground">Edit Code</h2>
                <CodeEditor code={uploadedCode} onChange={handleCodeChange} fileName={fileName} />
              </div>
            </div>

            <div className="flex justify-center mb-8">
              <button
                onClick={handleReview}
                disabled={loading}
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity duration-200"
              >
                {loading ? "Analyzing Code..." : "Get AI Review"}
              </button>
            </div>

            {review && (
              <ReviewResults
                review={review}
                code={uploadedCode}
                fileName={fileName}
                username={username}
                email={email}
              />
            )}
          </>
        )}
      </main>
    </div>
  )
}
