export enum AppTab {
  Character = 'character',
  Plot = 'plot',
  Style = 'style',
  Intel = 'intel',
  ConceptArt = 'concept-art',
  ComicStrip = 'comic-strip',
  VideoShot = 'video-shot',
  FullComic = 'full-comic'
}

export interface Preset {
  id: string;
  name: string;
  tab: AppTab;
  data: any;
  isSystem: boolean;
  timestamp?: number;
}

export interface CharacterConcept {
  type: 'character';
  name: string;
  backstory: string;
  powers: string[];
  weaknesses: string[];
  visualDescription: string;
}

export interface PlotOutline {
  type: 'plot';
  outlines: {
    title: string;
    plotPoints: string[];
  }[];
}

export interface VisualStyle {
  type: 'style';
  styles: {
    styleName: string;
    aesthetic: string;
    characterDesign: string;
    colorPalette: string;
    backgroundStyle: string;
  }[];
}

export interface CharacterIntel {
  type: 'intel';
  characterName: string;
  aliases: string[];
  baseOfOperations: string;
  abilities: string[];
  psychologicalProfile: string;
  weaknesses: string[];
}

export interface VideoShot {
  type: 'video';
}

// --- Full Comic Book Models ---

export interface ComicPanel {
  panelNumber: number;
  description: string;
  dialogue: string; // "Character: Line"
  imageUrl?: string;
  isGenerating?: boolean;
}

export interface ComicPage {
  pageNumber: number; // 0 for cover, -1 for back
  title?: string; // For index
  layoutType: 'grid-2x2' | 'grid-3x3' | 'splash' | 'dynamic';
  panels: ComicPanel[];
}

export interface ComicBookScript {
  type: 'full-comic';
  title: string;
  synopsis: string;
  coverPrompt: string;
  backCoverPrompt: string;
  pages: ComicPage[];
}

export type GeneratedConcept = CharacterConcept | PlotOutline | VisualStyle | CharacterIntel | VideoShot | ComicBookScript;
