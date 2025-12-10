import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

// Initialize the Gemini Client
// We use the environment variable as per system instructions
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBotResponse = async (
  history: Message[],
  systemInstruction: string,
  userMessage: string
): Promise<string> => {
  try {
    // We select the appropriate model based on task complexity.
    // gemini-2.5-flash is excellent for fast, interactive chat responses.
    const model = 'gemini-2.5-flash';

    // Construct the contents for the API
    // We take the chat history and format it for the Gemini API
    const contents = history.map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.content }],
    }));

    // Add the new user message
    contents.push({
      role: 'user',
      parts: [{ text: userMessage }],
    });

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
        temperature: 0.7, // Balanced creativity
      },
    });

    return response.text || "I apologize, but I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Sorry, I am having trouble connecting to the service right now. Please try again later.";
  }
};