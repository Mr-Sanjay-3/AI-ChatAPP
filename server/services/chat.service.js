import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const ChatService = async (prompt) => {
  return ai.interactions.create(
    {
      model: "gemini-3.5-flash-lite",
      input: prompt,
      stream: true,
      generation_config: {
        thinking_level: "minimal",
      },
    },
    { timeout_ms: 30000 }
  );
};

export default ChatService;
