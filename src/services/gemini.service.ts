import { Injectable, signal } from '@angular/core';
import { GoogleGenAI, Type, Schema } from '@google/genai';
import { CharacterConcept, PlotOutline, VisualStyle, CharacterIntel, ComicBookScript } from '../models/marvel-concept.model';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private ai: GoogleGenAI;
  initializationError = signal<string | null>(null);

  constructor() {
    try {
      const apiKey = process.env['API_KEY'];
      if (!apiKey) {
        throw new Error('API_KEY environment variable is missing.');
      }
      this.ai = new GoogleGenAI({ apiKey });
    } catch (error: any) {
      this.initializationError.set(error.message);
      // We re-throw or handle in components, but signal allows UI to show fatal error
      console.error('Gemini Service Init Error:', error);
      throw error;
    }
  }

  async generateCharacterConcept(prompt: string): Promise<Omit<CharacterConcept, 'type'>> {
    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        backstory: { type: Type.STRING },
        powers: { type: Type.ARRAY, items: { type: Type.STRING } },
        weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
        visualDescription: { type: Type.STRING }
      },
      required: ['name', 'backstory', 'powers', 'weaknesses', 'visualDescription']
    };

    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Create a new Marvel character concept based on this idea: "${prompt}". Provide a name, backstory, list of powers, weaknesses, and a detailed visual description for an artist.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: schema,
        systemInstruction: 'You are a Marvel Comics editor and writer. Create unique, compelling characters that fit within the Marvel Universe tone.'
      }
    });

    const text = response.text;
    if (!text) throw new Error('No content generated');
    return JSON.parse(text);
  }

  async generatePlotOutline(hero: string, villain: string, theme: string): Promise<Omit<PlotOutline, 'type'>> {
    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        outlines: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              plotPoints: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['title', 'plotPoints']
          }
        }
      },
      required: ['outlines']
    };

    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate 3 distinct episode plot outlines for a Marvel animated series featuring ${hero} vs ${villain} with the theme of ${theme}.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: schema
      }
    });

    const text = response.text;
    if (!text) throw new Error('No content generated');
    return JSON.parse(text);
  }

  async generateVisualStyle(prompt: string): Promise<Omit<VisualStyle, 'type'>> {
    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        styles: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              styleName: { type: Type.STRING },
              aesthetic: { type: Type.STRING },
              characterDesign: { type: Type.STRING },
              colorPalette: { type: Type.STRING },
              backgroundStyle: { type: Type.STRING }
            },
            required: ['styleName', 'aesthetic', 'characterDesign', 'colorPalette', 'backgroundStyle']
          }
        }
      },
      required: ['styles']
    };

    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Propose 2 different visual styles for a Marvel project described as: "${prompt}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: schema
      }
    });

    const text = response.text;
    if (!text) throw new Error('No content generated');
    return JSON.parse(text);
  }

  async generateCharacterIntel(characterName: string): Promise<Omit<CharacterIntel, 'type'>> {
    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        characterName: { type: Type.STRING },
        aliases: { type: Type.ARRAY, items: { type: Type.STRING } },
        baseOfOperations: { type: Type.STRING },
        abilities: { type: Type.ARRAY, items: { type: Type.STRING } },
        psychologicalProfile: { type: Type.STRING },
        weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ['characterName', 'aliases', 'baseOfOperations', 'abilities', 'psychologicalProfile', 'weaknesses']
    };

    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a SHIELD intelligence file briefing for: ${characterName}.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: schema
      }
    });

    const text = response.text;
    if (!text) throw new Error('No content generated');
    return JSON.parse(text);
  }

  async generateComicBookScript(prompt: string): Promise<Omit<ComicBookScript, 'type'>> {
    // We want a manageable size for the demo: Cover + 2 Pages + Back Cover
    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        synopsis: { type: Type.STRING },
        coverPrompt: { type: Type.STRING },
        backCoverPrompt: { type: Type.STRING },
        pages: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              pageNumber: { type: Type.INTEGER },
              title: { type: Type.STRING, description: "Title of this chapter or scene" },
              layoutType: { type: Type.STRING, enum: ["grid-2x2", "grid-3x3", "splash", "dynamic"] },
              panels: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    panelNumber: { type: Type.INTEGER },
                    description: { type: Type.STRING },
                    dialogue: { type: Type.STRING }
                  },
                  required: ["panelNumber", "description", "dialogue"]
                }
              }
            },
            required: ["pageNumber", "layoutType", "panels"]
          }
        }
      },
      required: ["title", "synopsis", "coverPrompt", "backCoverPrompt", "pages"]
    };

    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Create a script for a short Marvel comic book (Cover, 3 story pages, Back Cover) based on this idea: "${prompt}".
      Ensure the output includes detailed visual descriptions for an AI image generator for each panel.
      The pages should form a coherent short story.
      Page 1, 2, 3 are the story. Cover and Back are separate.
      Limit story pages to 3-4 panels max for clarity.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: schema
      }
    });

    const text = response.text;
    if (!text) throw new Error('No content generated');
    return JSON.parse(text);
  }

  async generateConceptArt(prompt: string): Promise<string[]> {
    const response = await this.ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `Marvel comic book style concept art: ${prompt}`,
      config: {
        numberOfImages: 1,
        aspectRatio: '16:9',
        outputMimeType: 'image/jpeg'
      }
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
      throw new Error('No images generated');
    }

    return response.generatedImages.map(img => {
      // imageBytes is base64 string
      return `data:image/jpeg;base64,${img.image.imageBytes}`;
    });
  }

  async generateComicPanelImage(description: string, isCover: boolean = false): Promise<string> {
    const prompt = isCover 
      ? `Marvel comic book cover art, high quality, masterpiece, title space at top, ${description}`
      : `Marvel comic book panel art, ${description}`;
    
    const aspectRatio = isCover ? '3:4' : '16:9'; // Covers are portrait, panels usually landscape/wide in our grid

    const response = await this.ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        aspectRatio: aspectRatio,
        outputMimeType: 'image/jpeg'
      }
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
      throw new Error('No images generated');
    }
    return `data:image/jpeg;base64,${response.generatedImages[0].image.imageBytes}`;
  }

  async generateComicStrip(prompt: string, panels: number, style: string): Promise<string[]> {
    const panelImages: string[] = [];

    for (let i = 1; i <= panels; i++) {
      const panelPrompt = `Comic book panel ${i} of ${panels}, style: ${style}. Story context: ${prompt}. Make it a complete scene within a panel border.`;
      
      const response = await this.ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: panelPrompt,
        config: {
          numberOfImages: 1,
          aspectRatio: '1:1',
          outputMimeType: 'image/jpeg'
        }
      });
      
      if (response.generatedImages && response.generatedImages.length > 0) {
        panelImages.push(`data:image/jpeg;base64,${response.generatedImages[0].image.imageBytes}`);
      }
    }
    
    return panelImages;
  }

  async generateVideoShot(prompt: string, mimeType: string, statusCallback: (msg: string) => void): Promise<Blob> {
    statusCallback('Initializing Veo connection...');
    
    let operation;
    try {
      operation = await this.ai.models.generateVideos({
        model: 'veo-2.0-generate-001',
        prompt: `Cinematic movie shot, high production value, marvel movie style. ${prompt}`,
        config: {
          numberOfVideos: 1,
          outputMimeType: mimeType
        } as any // Cast as any if the type definition is strict and doesn't yet include outputMimeType for video config
      });
    } catch (e: any) {
      console.error('Video Init Error:', e);
      const msg = e.message || JSON.stringify(e);
      throw new Error(`Failed to initiate video generation. The service might be busy or the request invalid. Details: ${msg}`);
    }

    statusCallback('Transmitting render data...');

    try {
      // Polling loop
      while (!operation.done) {
        // Wait 10 seconds before polling again
        await new Promise(resolve => setTimeout(resolve, 10000));
        
        operation = await this.ai.operations.getVideosOperation({ operation: operation });
        statusCallback('Rendering physics & lighting (this takes time)...');
      }
    } catch (e: any) {
       console.error('Video Polling Error:', e);
       throw new Error(`Lost connection to rendering engine while checking status: ${e.message}`);
    }

    // Check for explicit API error in the operation result
    if (operation.error) {
      const code = operation.error.code || 'UNKNOWN';
      const msg = operation.error.message || 'Unknown error from video service.';
      throw new Error(`Video Generation Failed [Code: ${code}]: ${msg}`);
    }

    const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!videoUri) {
      console.error('Video Operation Result:', operation);
      throw new Error('The video generation completed, but no video URI was provided. This often happens if the content safety filters blocked the output. Please try a less violent or controversial prompt.');
    }

    statusCallback('Downloading secure video stream...');
    
    try {
      // IMPORTANT: Append API Key to download the video content
      const apiKey = process.env['API_KEY'];
      const downloadUrl = `${videoUri}&key=${apiKey}`;
      
      const response = await fetch(downloadUrl);
      if (!response.ok) {
        let errText = response.statusText;
        try {
          const text = await response.text();
          if (text) errText = text;
        } catch {}
        throw new Error(`Failed to download video [Status ${response.status}]: ${errText}`);
      }

      return await response.blob();
    } catch (e: any) {
      console.error('Video Download Error:', e);
      throw new Error(`Video download failed: ${e.message}`);
    }
  }
}
