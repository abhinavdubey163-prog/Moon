import { GoogleGenAI, Type } from "@google/genai";
import { MOCK_RESTAURANTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function searchRestaurants(query: string) {
  const restaurantContext = MOCK_RESTAURANTS.map(r => ({
    id: r.id,
    name: r.name,
    description: r.description,
    categories: r.menu.flatMap(m => m.category),
    menuItems: r.menu.map(m => m.name),
  }));

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Given the query "${query}", return a list of restaurant IDs that are relevant.
Here is the restaurant data: ${JSON.stringify(restaurantContext)}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          restaurantIds: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of restaurant IDs.",
          },
        },
      },
    },
  });

  const data = JSON.parse(response.text || '{"restaurantIds": []}');
  return data.restaurantIds as string[];
}
