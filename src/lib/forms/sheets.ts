import { JWT } from "google-auth-library";

const SCOPE = "https://www.googleapis.com/auth/spreadsheets";

/**
 * Appends one row to a tab of the client's Google Sheet. RAW input keeps
 * values as plain text, so a submitted "=FORMULA" is never evaluated.
 */
export async function appendRow(tab: "Enquiries" | "Subscribers", values: string[]): Promise<void> {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  // Hosting dashboards often store the key with literal "\n" sequences.
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!email || !key || !sheetId) throw new Error("Google Sheets is not configured");

  const { token } = await new JWT({ email, key, scopes: [SCOPE] }).getAccessToken();
  const range = encodeURIComponent(`${tab}!A1`);
  const response = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ values: [values] }),
    },
  );
  if (!response.ok) {
    throw new Error(`Google Sheets append failed: ${response.status} ${await response.text()}`);
  }
}
