import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe } from '../types';

// Fix: Use process.env.API_KEY to get the API key as required by the coding guidelines.
// This resolves the TypeScript error `Property 'env' does not exist on type 'ImportMeta'`.
const apiKey = process.env.API_KEY;

if (!apiKey) {
  throw new Error("The API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    dishName: {
      type: Type.STRING,
      description: "The name of the dish to be prepared."
    },
    description: {
      type: Type.STRING,
      description: "An elaborate and extreme, appetizing description of the dish."
    },
    prepTime: {
        type: Type.STRING,
        description: "Estimated preparation time, e.g., '15 minutes'."
    },
    cookTime: {
        type: Type.STRING,
        description: "Estimated cooking time, e.g., '30 minutes'."
    },
    servings: {
        type: Type.STRING,
        description: "Number of servings the recipe makes, e.g., '4 - 7 servings'."
    },
    ingredients: {
      type: Type.ARRAY,
      description: "A list of all ingredients required for the recipe.",
      items: {
        type: Type.STRING
      }
    },
    instructions: {
      type: Type.ARRAY,
      description: "Elaborate step-by-step instructions to prepare the dish.",
      items: {
        type: Type.STRING
      }
    },
  },
  required: ["dishName", "description", "prepTime", "cookTime", "servings", "ingredients", "instructions"]
};

export async function getRecipeFromImage(base64Image: string, mimeType: string): Promise<Recipe> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: "Analyze this image of food. Identify the dish and provide a detailed recipe for it. The recipe should include an appetizing description, prep time, cook time, servings, a list of ingredients, and step-by-step instructions. The response must be in JSON format.",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const jsonText = response.text.trim();
    const recipeData = JSON.parse(jsonText);
    
    // Basic validation to ensure the parsed object matches the Recipe interface
    if (
      !recipeData.dishName ||
      !recipeData.description ||
      !Array.isArray(recipeData.ingredients) ||
      !Array.isArray(recipeData.instructions)
    ) {
      throw new Error("AI response is missing required recipe fields.");
    }

    return recipeData as Recipe;

  } catch (error) {
    console.error("Error generating recipe from Gemini API:", error);
    throw new Error("Could not get a recipe from the image. The AI may not have recognized the dish. Please try a clearer image or utilise a different Api Key.");
  }
}
