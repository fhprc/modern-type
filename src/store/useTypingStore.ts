import { create } from 'zustand';

type TestStatus = 'idle' | 'typing' | 'finished';

interface TypingState {
  targetText: string;
  typedText: string;
  status: TestStatus;
  startTime: number | null;
  endTime: number | null;
  errors: number;
  
  // Actions
  setTargetText: (text: string) => void;
  insertChar: (char: string) => void;
  deleteChar: () => void;
  startTest: () => void;
  endTest: () => void;
  resetTest: () => void;
}

export const useTypingStore = create<TypingState>((set, get) => ({
  targetText: "the quick brown fox jumps over the lazy dog", // Default test text
  typedText: "",
  status: 'idle',
  startTime: null,
  endTime: null,
  errors: 0,

  setTargetText: (text) => set({ targetText: text }),
  
  insertChar: (char) => set((state) => {
    if (state.status === 'finished') return state;
    if (state.status === 'idle') {
      return { typedText: char, status: 'typing', startTime: Date.now() };
    }
    
    const newTyped = state.typedText + char;
    const isError = state.targetText[newTyped.length - 1] !== char;
    
    return { 
      typedText: newTyped, 
      errors: state.errors + (isError ? 1 : 0) 
    };
  }),

  deleteChar: () => set((state) => {
    if (state.status !== 'typing' || state.typedText.length === 0) return state;
    return { typedText: state.typedText.slice(0, -1) };
  }),

  startTest: () => set({ status: 'typing', startTime: Date.now() }),
  
  endTest: () => set({ status: 'finished', endTime: Date.now() }),
  
  resetTest: () => set({ 
    typedText: "", 
    status: 'idle', 
    startTime: null, 
    endTime: null, 
    errors: 0 
  }),
}));