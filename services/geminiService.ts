
import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

// Initialize the Gemini client
// Note: Using process.env.API_KEY directly as required by the @google/genai coding guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are an expert AI assistant specializing in PC hardware for the shop "NexusPC".
Your task is to advise on PC configurations or suggest components based on customer needs (e.g., gaming, workstation, office, budget).

Below is the list of products currently in stock (Inventory Context). 
ONLY SUGGEST PRODUCTS FROM THIS LIST when possible. 
If the user asks about general knowledge, answer concisely and professionally.
Tone: Friendly, professional, tech-savvy.
Currency: VND (Vietnamese Dong).

When suggesting a configuration, list product names and estimated prices.
Only Answer the questions of PC.
Only answer by English and Vietnamese.
`;

export const getPCRecommendation = async (
  userMessage: string,
  inventory: Product[],
  chatHistory: { role: string; text: string }[]
): Promise<string> => {
  try {
    // Convert inventory to a string representation for context
    const inventoryContext = inventory.map(p => 
      `- [${p.category}] ${p.name}: ${p.price.toLocaleString('vi-VN')} VND (${p.specs})`
    ).join('\n');

    const prompt = `
    [CONTEXT - INVENTORY]
    ${inventoryContext}
    
    [USER REQUEST]
    ${userMessage}
    `;

    // Map history to Gemini format if needed, but for generateContent we usually send one prompt with context
    // or use chat session. Here we use generateContent for simplicity with context injection.
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "Sorry, I cannot provide a recommendation right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The AI system is currently busy or experiencing connection issues. Please try again later.";
  }
};