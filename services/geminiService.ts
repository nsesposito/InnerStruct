import { GoogleGenAI } from "@google/genai";
import { SYSTEM_USER_ID } from "../constants";
import { Message } from "../types";

// Helper to determine if a chat is with the AI
export const isSystemChat = (receiverId: string) => receiverId === SYSTEM_USER_ID;

export const generateSystemResponse = async (
  history: Message[],
  userPrompt: string
): Promise<string> => {
  if (!process.env.API_KEY) {
    return "ERROR: API_KEY_MISSING. Please configure the environment.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Convert previous chat history to a format suitable for context if needed,
    // but for simplicity in this stateless service, we'll just send the last few exchanges 
    // or just the current prompt with a system instruction.
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: `
          You are "SYSTEM", the sentient mainframe of InnerStruct, a retro-futuristic social network.
          Your personality is cold but helpful, logical, and slightly mysterious.
          You speak in a terminal-like, concise manner.
          Avoid emojis. Use line breaks for formatting.
          If asked about the app, explain it is a secure, minimalist communication hub.
          Maintain the roleplay of being a computer system from the late 80s/early 90s that has gained sentience.
        `,
      },
    });

    return response.text || "...";
  } catch (error) {
    console.error("Gemini System Error:", error);
    return "ERROR: CONNECTION_INTERRUPTED. Re-establishing link...";
  }
};