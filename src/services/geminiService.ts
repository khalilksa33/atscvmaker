/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { Suggestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getSkillSuggestions = async (jobTitle: string, industry: string): Promise<Suggestion[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest 15-20 ATS-friendly skills and keywords for a ${jobTitle} position in the ${industry} industry. 
      Focus on high-impact keywords that recruiters and ATS systems look for.
      Categorize them if possible (e.g., Hard Skills, Soft Skills, Tools).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "The skill or keyword" },
              category: { type: Type.STRING, description: "The category of the skill" },
            },
            required: ["name", "category"],
          },
        },
      },
    });

    const suggestions = JSON.parse(response.text.trim()) as { name: string; category: string }[];
    return suggestions.map((s, index) => ({
      id: `suggestion-${index}-${Date.now()}`,
      name: s.name,
      category: s.category,
    }));
  } catch (error) {
    console.error("Error fetching skill suggestions:", error);
    return [];
  }
};
