
import { GoogleGenAI, Type } from "@google/genai";
import { MemoData } from "../types";

export const optimizeMemoContent = async (currentData: MemoData): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    I am creating a professional airline memo for Malaysia Airlines. 
    Current Subject: ${currentData.subject}
    Current Intro: ${currentData.introText}
    
    Please provide an improved, professional, and clear version of the subject line and intro text. 
    Maintain a formal, authoritative yet respectful tone suitable for airline cabin crew communication.
    
    Return the result in JSON format with "subject" and "intro" keys.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING },
            intro: { type: Type.STRING }
          },
          required: ["subject", "intro"]
        }
      }
    });

    return response.text;
  } catch (error) {
    console.error("AI Optimization failed", error);
    throw error;
  }
};
