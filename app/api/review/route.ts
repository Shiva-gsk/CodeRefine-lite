import { GoogleGenerativeAI } from "@google/generative-ai"

export async function POST(request: Request) {
  try {
    const { code, fileName, apiKey } = await request.json()

    if (!code || !apiKey) {
      return Response.json({ error: "Code and API key are required" }, { status: 400 })
    }

    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

    const prompt = `You are an expert code reviewer. Analyze the following code and provide a comprehensive review in JSON format.

Code (${fileName}):
\`\`\`
${code}
\`\`\`

Provide your review as a JSON object with the following structure:
{
  "overallScore": <number 0-100>,
  "codeQuality": <number 0-100>,
  "performance": <number 0-100>,
  "maintainability": <number 0-100>,
  "overview": "<detailed overview of the code>",
  "suggestions": [
    {
      "title": "<suggestion title>",
      "description": "<detailed description>",
      "severity": "high|medium|low"
    }
  ],
  "refactoringTips": [
    {
      "title": "<tip title>",
      "tip": "<detailed refactoring suggestion>"
    }
  ]
}

Ensure the response is valid JSON only, with no additional text.`

    const result = await model.generateContent(prompt)
    const responseText = result.response.text()

    // Parse JSON from response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      return Response.json({ error: "Failed to parse review response" }, { status: 500 })
    }

    const review = JSON.parse(jsonMatch[0])

    return Response.json(review)
  } catch (error) {
    console.error("Review error:", error)
    return Response.json({ error: "Failed to generate review: " + (error as Error).message }, { status: 500 })
  }
}
