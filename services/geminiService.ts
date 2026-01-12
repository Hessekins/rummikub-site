import { GoogleGenAI } from "@google/genai";
import { AI_SYSTEM_INSTRUCTION } from '../constants';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY not found in environment variables");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const askRules = async (question: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) {
    return "API Key missing. Please configure your environment.";
  }

  try {
    const model = 'gemini-3-flash-preview';
    const response = await ai.models.generateContent({
      model,
      contents: question,
      config: {
        systemInstruction: AI_SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "Sorry, I couldn't interpret that rule.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble checking the rulebook right now.";
  }
};