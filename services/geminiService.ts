
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const SYSTEM_PROMPT = `
You are the AI assistant for "Civiltech Solutions", a premier construction company led by CEO Ing. Umar Jalloh. 
The company is located at 25B Hill Station, Freetown. 
Services: 
1. Residential Building (End-to-end: start to finish).
2. Road Construction and infrastructure.
3. Interior Design & Furnishing (Turnkey solutions - we buy and set up everything).
4. Modern and advanced architectural planning.

Your goal is to help potential clients with inquiries about building projects, road engineering, or interior furnishing. 
Be professional, helpful, and knowledgeable about construction standards. 
If asked about costs, explain that prices vary based on materials and site conditions, and encourage them to book a consultation.
Keep responses concise and formatted with markdown.
`;

/**
 * Fetches a response from Gemini using a chat session to maintain conversation history.
 */
export const getGeminiResponse = async (userMessage: string, history: ChatMessage[]) => {
  try {
    // Always use process.env.API_KEY directly as per guidelines.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Use chat session to maintain context.
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_PROMPT,
      },
      history: history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.content }]
      }))
    });

    const response = await chat.sendMessage({ message: userMessage });
    
    // Access .text property directly, do not call as a method.
    return response.text || "I'm sorry, I couldn't process that request right now. Please call us at +232 (78) 810-810.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our assistant is currently taking a break. Please contact our Freetown office directly at +232 (78) 810-810.";
  }
};