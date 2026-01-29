import { GoogleGenAI } from "@google/genai";
import { ScriptInputs, GeneratedScript } from "../types";
import { SYSTEM_PROMPT_TEMPLATE } from "../constants";

// Helper to convert File to Base64
export const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the Data-URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeCharacterImage = async (file: File): Promise<string> => {
  if (!process.env.API_KEY) throw new Error("API Key is missing");
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const base64Data = await fileToGenerativePart(file);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', // Optimized for speed/cost on simple vision tasks
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: file.type,
              data: base64Data
            }
          },
          {
            text: "Analyze this character. Provide a concise (25-40 words) visual description optimized for an AI image generator prompt (like Midjourney). Focus on: physical traits (age, hair, face), distinctive clothing, and key accessories. Do not mention the background or pose. Output the description ONLY."
          }
        ]
      }
    });
    
    return response.text?.trim() || "Failed to analyze image.";
  } catch (error) {
    console.error("Analysis Error:", error);
    throw new Error("Could not analyze character image.");
  }
};

export const generateScript = async (inputs: ScriptInputs): Promise<GeneratedScript> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Format cast members for the prompt
  const castContext = inputs.cast_members.length > 0 
    ? `\n**CAST & CHARACTERS (MUST BE USED IN IMAGE PROMPTS):**\n${inputs.cast_members.map(c => `- Name: ${c.name}\n  Visual Description: ${c.visual_description}`).join('\n')}\n\n**INSTRUCTION:** When a character from the cast list appears in a chapter, you MUST append their exact 'Visual Description' to the image prompt.`
    : "";

  // Construct the specific user prompt based on inputs
  const userMessage = JSON.stringify({
    inputs: {
      topic: inputs.topic,
      target_audience: inputs.target_audience,
      platform: inputs.platform,
      video_length: inputs.video_length,
      tone: inputs.tone,
      niche_preset_id: inputs.niche_preset_id,
      visuals: {
        image_model_adapter: inputs.visual_model,
        style_preset: "cinematic_realistic", 
        aspect_ratio: inputs.platform === 'youtube_shorts' ? '9:16' : '16:9',
        character_consistency_level: inputs.character_consistency
      },
      series: {
        enabled: inputs.series_enabled,
        series_title: inputs.series_title || "",
        episode_number: inputs.episode_number || 1,
        total_episodes: inputs.total_episodes || 10,
        recap_style: inputs.recap_style || "none"
      }
    }
  });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage + castContext, // Append the cast context to the JSON string (it's a hack but works for the prompt context) or just append outside. 
      // Actually, cleaner to put it in config system instruction or append to prompt string.
      // Let's modify system instruction dynamically or just append to content.
      config: {
        systemInstruction: SYSTEM_PROMPT_TEMPLATE + castContext,
        responseMimeType: "application/json",
        temperature: 0.7, 
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    // Parse JSON
    const data = JSON.parse(text) as GeneratedScript;
    return data;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};