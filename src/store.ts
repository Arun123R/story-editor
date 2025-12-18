// src/store.ts
import { create } from 'zustand';
import type { Slide, StoryElement } from './types';

interface EditorState {
  slides: Slide[];
  activeSlideIndex: number;
  selectedElementId: string | null;
  
  selectElement: (id: string | null) => void;
  updateElement: (id: string, newAttrs: Partial<StoryElement>) => void;
  addElement: (element: StoryElement) => void;
  removeElement: (id: string) => void;
  
  addSlide: () => void;
  removeSlide: (id: string) => void;
  changeSlide: (index: number) => void;
}

export const useStore = create<EditorState>((set) => ({
  slides: [{
    id: 'slide-1',
    backgroundColor: '#ffffff',
    elements: [
      { id: 'el-1', type: 'text', x: 50, y: 50, content: 'Slide 1 Title', fontSize: 24, fill: '#000000', fontFamily: 'Inter' }
    ]
  }],
  activeSlideIndex: 0,
  selectedElementId: null,

  selectElement: (id) => set({ selectedElementId: id }),

  updateElement: (id, newAttrs) => set((state) => {
    const slides = [...state.slides];
    const slide = slides[state.activeSlideIndex];
    const elIndex = slide.elements.findIndex((e) => e.id === id);
    if (elIndex > -1) {
      slide.elements[elIndex] = { ...slide.elements[elIndex], ...newAttrs };
    }
    return { slides };
  }),

  addElement: (element) => set((state) => {
    const slides = [...state.slides];
    slides[state.activeSlideIndex].elements.push(element);
    return { slides };
  }),

  removeElement: (id) => set((state) => {
    const slides = [...state.slides];
    const slide = slides[state.activeSlideIndex];
    slide.elements = slide.elements.filter((el) => el.id !== id);
    return { slides, selectedElementId: null };
  }),

  // --- THE IMPORTANT PART ---
  addSlide: () => set((state) => {
    const newSlide: Slide = {
      id: `slide-${Date.now()}`,
      backgroundColor: '#ffffff',
      elements: []
    };
    return {
      slides: [...state.slides, newSlide],
      activeSlideIndex: state.slides.length, // Switches to the NEW slide
      selectedElementId: null
    };
  }),

  removeSlide: (id) => set((state) => {
    if (state.slides.length <= 1) return state;
    const newSlides = state.slides.filter((s) => s.id !== id);
    let newIndex = state.activeSlideIndex;
    if (newIndex >= newSlides.length) newIndex = newSlides.length - 1;
    return { slides: newSlides, activeSlideIndex: newIndex, selectedElementId: null };
  }),

  changeSlide: (index) => set({ activeSlideIndex: index, selectedElementId: null })
}));