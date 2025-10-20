import { google } from "googleapis"

const sheets = google.sheets("v4")

export async function POST(request: Request) {
  try {
    const {
      username,
      email,
      fileName,
      overallScore,
      codeQuality,
      performance,
      maintainability,
      overview,
      suggestionsCount,
      timestamp,
    } = await request.json()

    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n")
    const clientEmail = process.env.GOOGLE_CLIENT_EMAIL
    const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID

    if (!privateKey || !clientEmail || !spreadsheetId) {
      return Response.json(
        { error: "Google Sheets configuration is missing. Please set up environment variables." },
        { status: 400 },
      )
    }

    // Log the service account email for sharing the spreadsheet
    console.log('Please share your Google Sheet with this service account email:', clientEmail)

    // Create a new JWT client with the service account credentials
    const auth = new google.auth.JWT({
      email: clientEmail,
      key: privateKey,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    // Authorize the client
    await auth.authorize();

    const response = await sheets.spreadsheets.values.append({
      auth,
      spreadsheetId,
      range: "Sheet1!A:H",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [
          [
            new Date(timestamp).toLocaleString(),
            username,
            email,
            fileName,
            overallScore,
            codeQuality,
            performance,
            maintainability,
          ],
        ],
      },
    })

    return Response.json({ success: true, data: response.data })
  } catch (error) {
    console.error("Sheet save error:", error)
    return Response.json({ error: "Failed to save to Google Sheet: " + (error as Error).message }, { status: 500 })
  }
}
