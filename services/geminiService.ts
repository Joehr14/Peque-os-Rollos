import { GoogleGenAI, Type } from "@google/genai";
import { AgeGroup, LessonContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getSystemInstruction = (ageGroup: AgeGroup) => {
  const baseInstruction = `You are a helpful educational assistant for a Bible study application designed for Jehovah's Witnesses. 
  Source all concepts, morals, and summaries from standard biblical understanding as presented in resources like jw.org, but do not copy text directly. 
  Be theologically accurate, respectful, and strictly non-political.
  IMPORTANT: All generated content MUST be in Latin American Spanish (Español Latino).
  `;

  switch (ageGroup) {
    case AgeGroup.Toddler:
      return `${baseInstruction} Target audience: 2-4 years old (Toddlers). Use extremely simple Spanish vocabulary, short phrases, and repetition. Focus on sensory details (what they see, hear, touch) and God's love. Avoid complex abstract concepts. Tone: Very gentle, loving, soothing, and repetitive.`;
    case AgeGroup.Young:
      return `${baseInstruction} Target audience: 5-7 years old. Use very simple Spanish vocabulary, short sentences, and focus on basic concepts like love, obedience, and kindness. Tone: Warm, gentle, enthusiastic.`;
    case AgeGroup.Middle:
      return `${baseInstruction} Target audience: 8-11 years old. Use moderate Spanish vocabulary. Focus on cause and effect, character qualities, and historical context. Tone: Encouraging, narrative-driven.`;
    case AgeGroup.Teen:
      return `${baseInstruction} Target audience: 12-15 years old. Use mature Spanish language. Focus on practical application, overcoming peer pressure, and deeper doctrine. Tone: Respectful, conversational, logical.`;
    default:
      return baseInstruction;
  }
};

export const generateLesson = async (topic: string, ageGroup: AgeGroup): Promise<LessonContent> => {
  const schema = {
    type: Type.OBJECT,
    properties: {
      topic: { type: Type.STRING },
      ageGroup: { type: Type.STRING },
      storyTitle: { type: Type.STRING },
      storyText: { 
        type: Type.STRING, 
        description: ageGroup === AgeGroup.Toddler 
          ? "A very short, simple story for toddlers (approx 50-80 words). Repetitive and sensory." 
          : "The main Bible story summary suitable for the age group in Spanish. Approx 150-300 words."
      },
      scriptureReference: { type: Type.STRING, description: "e.g., 'Génesis 6:1-22'" },
      memoryVerse: { type: Type.STRING, description: "A key verse (or part of a verse for toddlers) from the NWT Bible text (Spanish)." },
      memoryVerseReference: { type: Type.STRING, description: "e.g., 'Génesis 6:22'" },
      discussionPoints: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "3 simple questions/prompts for parent-child discussion in Spanish."
      },
      quiz: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctIndex: { type: Type.INTEGER },
            explanation: { type: Type.STRING }
          },
          required: ["question", "options", "correctIndex", "explanation"]
        }
      },
      coloringPrompt: { type: Type.STRING, description: "A descriptive prompt in Spanish describing a scene from the story that a child could draw or color in a blank box." },
      coloringQuestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "2 simple review questions in Spanish to be placed on a printed worksheet." },
      craftIdea: { type: Type.STRING, description: "A simple hands-on activity using household items, described in Spanish." }
    },
    required: ["topic", "storyTitle", "storyText", "quiz", "coloringPrompt", "coloringQuestions", "memoryVerse", "memoryVerseReference", "craftIdea", "discussionPoints"]
  };

  try {
    // 1. Generate Text Content
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Crea una lección de estudio bíblico sobre: ${topic}. Asegúrate de que todo el texto esté en Español Latino.`,
      config: {
        systemInstruction: getSystemInstruction(ageGroup),
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.7,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    const data = JSON.parse(text);

    // 2. Generate Illustration (Felt Style)
    let illustrationUrl: string | undefined = undefined;
    
    try {
      // Create a prompt that specifically asks for the "felt" style as requested
      const imagePrompt = `Una ilustración estilo tablero de fieltro (felt board style) para una historia bíblica infantil sobre: ${data.topic}. 
      Escena: ${data.coloringPrompt}. 
      Estilo visual: Personajes y objetos hechos de tela de fieltro con texturas visibles, bordes cosidos, colores vivos y amigables, sobre un fondo de tela simple. 
      Sin texto en la imagen. Arte manual, infantil, suave y educativo.`;

      const imageResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: imagePrompt }] },
        config: {
          imageConfig: {
            aspectRatio: "16:9",
          }
        }
      });

      for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          illustrationUrl = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }
    } catch (imgError) {
      console.warn("Could not generate illustration:", imgError);
      // We proceed without the image if generation fails
    }

    return { ...data, ageGroup, illustrationUrl };
  } catch (error) {
    console.error("Error generating lesson:", error);
    throw error;
  }
};