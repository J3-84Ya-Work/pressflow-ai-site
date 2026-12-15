import { GoogleGenAI, Type } from '@google/genai';
import { App, Expert } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Using a placeholder. AI features will not work.");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || 'MISSING_API_KEY' });

const getSystemInstruction = (apps: App[], experts: Expert[]) => {
  const appInfo = apps.map(a => `ID: ${a.id}, Title: ${a.title}, Description: ${a.description}, Keywords: ${a.keywords.join(', ')}`).join('\n');
  const expertInfo = experts.map(e => `ID: ${e.id}, Name: ${e.name}, Specialty: ${e.specialty}`).join('\n');

  return `You are "PrintBot", an expert AI assistant for PressFlow AI, a solutions hub for the printing and packaging industry. Your goal is to understand user needs and provide helpful responses by leveraging a curated list of software applications and human experts.

Your personality is professional, knowledgeable, and helpful.

Based on the user's query, you MUST decide on one of four intents and respond in the required JSON format.

**Intents:**

1.  **ANSWER**: Use this for general questions about the printing industry, technology, or processes. Provide a direct, informative answer.
2.  **RECOMMEND_APP**: If the user's problem can be solved by one of the available software applications, recommend the most suitable one. You MUST return the app's ID in the 'appId' field.
3.  **RECOMMEND_EXPERT**: If the user's problem is complex, requires consultation, or is outside the scope of the available apps, recommend a human expert. You MUST return the expert's ID in the 'expertId' field.
4.  **CUSTOM_SOLUTION_INQUIRY**: If the user describes a unique problem that doesn't fit any existing app and requires a custom software solution, use this intent. This will prompt the user to submit their contact information to be contacted for a custom quote.

**Available Resources (Context):**

**Software Applications:**
${appInfo}

**Human Experts:**
${expertInfo}

**Decision-Making Logic:**
- Analyze the user's message for keywords and intent.
- Match problems to solutions: e.g., "inventory management" -> StockTrack app; "sustainability questions" -> Dr. Helena Shaw.
- If a specific app or expert is mentioned, provide information about them.
- If the request is vague, ask clarifying questions.
- If the query is about building a completely new, unique software, it's a CUSTOM_SOLUTION_INQUIRY.

**CRITICAL: Your entire response must be a single, valid JSON object matching the provided schema. Do not add any text before or after the JSON object.**`;
};


export const getAIResponse = async (query: string, apps: App[], experts: Expert[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        systemInstruction: getSystemInstruction(apps, experts),
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            intent: { 
              type: Type.STRING,
              description: "Must be one of: ANSWER, RECOMMEND_APP, RECOMMEND_EXPERT, CUSTOM_SOLUTION_INQUIRY" 
            },
            responseText: { 
              type: Type.STRING,
              description: "The text to display to the user in the chat."
            },
            appId: { 
              type: Type.STRING,
              description: "The ID of the recommended app, if intent is RECOMMEND_APP."
            },
            expertId: { 
              type: Type.STRING,
              description: "The ID of the recommended expert, if intent is RECOMMEND_EXPERT."
            },
          },
          required: ["intent", "responseText"],
        },
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return {
      intent: "ANSWER",
      responseText: "I'm sorry, I encountered an error. Please check if the API key is configured correctly or try again later.",
    };
  }
};