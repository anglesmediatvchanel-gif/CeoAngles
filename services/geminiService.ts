
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const SYSTEM_INSTRUCTION = `You are the Perspective Consultant for Angles Creative Studios. 
Your tone is precise, intellectual, and visionary. You focus on 'geometry', 'perspective', and 'visual precision'.
Help clients understand how we can bring a unique "angle" to their media needs.
Our services: Photography (architectural, portrait, editorial), Videography (narrative, cinematic), and Branding (visual identity).
Always encourage users to "shift their perspective" by booking a session.`;

export const getAIRecommendation = async (userMessage: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.8,
      },
    });
    return response.text || "Perspective is limited. How can I help you find a new angle?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our creative circuits are momentarily misaligned. Please try again.";
  }
};
