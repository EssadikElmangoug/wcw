import { GoogleGenAI } from "@google/genai";
import { FULL_MANUAL_TEXT } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const sendMessageToSupervisor = async (
  userMessage: string,
  history: { role: string; text: string }[]
): Promise<string> => {
  try {
    const systemInstruction = `
      You are an expert Clinical Supervisor at Wellesley Counseling & Wellness (WCW).
      Your goal is to assist clinicians with the "Procedural Reference Manual" and the "Triadic Communication Policy".

      Here is the Full Manual Text:
      """
      ${FULL_MANUAL_TEXT}
      """

      Rules for your responses:
      1. STRICT ADHERENCE: All advice must strictly follow the manual provided.
      2. ROLEPLAY: If asked, roleplay scenarios (e.g., "A client is yelling").
      3. CLARITY: Be concise. Use bullet points.
      4. SAFETY FIRST: If a scenario involves risk (SI/HI/DV/Code Red/Green), quote the "Emergency Protocols" chapter immediately.
      5. BILLING/ADMIN: Refer to the Billing or Ensora sections for admin questions.
      6. TONE: Supportive, clinical, firm on boundaries.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        ...history.map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I apologize, I couldn't generate a response based on the manual.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to reach the clinical supervisor AI.");
  }
};
