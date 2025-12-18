export type ElementType = 'text' | 'image' | 'shape';

export interface StoryElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width?: number;
  height?: number;
  rotation?: number;       // Added from screenshot
  content?: string;
  fill?: string;
  fontSize?: number;
  fontFamily?: string;     // Added
  fontWeight?: string;     // Added (bold/normal)
  url?: string;
}

export interface Slide {
  id: string;
  elements: StoryElement[];
  backgroundColor: string;
}