import { GoogleGenAI, Type } from "@google/genai";
import { AgentStep } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const planAgentExecution = async (url: string, instruction: string): Promise<AgentStep[]> => {
  try {
    const prompt = `
      You are an autonomous browser automation agent for an educational platform called WizWit.
      The user is currently on the App.
      Target URL: ${url}
      User Request: ${instruction}

      Break down this request into a logical sequence of browser automation steps.
      Common steps include: Navigating to the URL, logging in (simulate), finding the specific assignment/resource, generating content (if they asked to solve/write something), and submitting/uploading.

      Return a JSON array of steps.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              description: { type: Type.STRING },
              actionType: { type: Type.STRING, enum: ['NAVIGATE', 'CLICK', 'TYPE', 'SOLVE_AI', 'UPLOAD', 'WAIT'] },
              details: { type: Type.STRING }
            },
            required: ['id', 'description', 'actionType']
          }
        }
      }
    });

    if (response.text) {
      const steps = JSON.parse(response.text) as any[];
      return steps.map(s => ({ ...s, status: 'PENDING' }));
    }
    return [];
  } catch (error) {
    console.error("Gemini Planning Error:", error);
    // Fallback steps if API fails or mock needed
    return [
      { id: '1', description: `Navigate to ${url}`, actionType: 'NAVIGATE', status: 'PENDING' },
      { id: '2', description: 'Analyze page content', actionType: 'WAIT', status: 'PENDING' },
      { id: '3', description: 'Execute user instruction', actionType: 'SOLVE_AI', status: 'PENDING' }
    ];
  }
};

export const generateAssignmentContent = async (topic: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a brief, academic-quality response or completion for the following educational task: ${topic}. Keep it under 100 words for the demo.`,
    });
    return response.text || "Content generation failed.";
  } catch (e) {
    return "Error generating content.";
  }
};