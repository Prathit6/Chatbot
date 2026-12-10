import { GoogleGenAI } from "@google/genai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "POST only" });
  }

  const { message } = req.body || {};
  if (!message) return res.status(400).json({ error: "message required" });

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      contents: message,
    });
    res.status(200).json({ reply: response.text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI failed" });
  }
}
