import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface QuizAnswer {
  questionId: number;
  answerId: string;
}

export interface QuizState {
  partner1Answers: QuizAnswer[];
  partner2Answers: QuizAnswer[];
  partner1Style: string | null;
  partner1Secondary: string | null;
  partner2Style: string | null;
  partner2Secondary: string | null;
  currentPartner: 1 | 2;
  currentQuestion: number;
  isComplete: boolean;
  setAnswer: (partner: 1 | 2, questionId: number, answerId: string) => void;
  setCurrentPartner: (p: 1 | 2) => void;
  setCurrentQuestion: (q: number) => void;
  setResults: (partner: 1 | 2, primary: string, secondary: string) => void;
  markComplete: () => void;
  resetQuiz: () => void;
}

export const useQuiz = create<QuizState>()(
  persist(
    (set) => ({
      partner1Answers: [],
      partner2Answers: [],
      partner1Style: null,
      partner1Secondary: null,
      partner2Style: null,
      partner2Secondary: null,
      currentPartner: 1,
      currentQuestion: 0,
      isComplete: false,
      setAnswer: (partner, questionId, answerId) => set((s) => {
        const key = partner === 1 ? 'partner1Answers' : 'partner2Answers';
        const answers = s[key].filter((a) => a.questionId !== questionId);
        return { [key]: [...answers, { questionId, answerId }] };
      }),
      setCurrentPartner: (p) => set({ currentPartner: p }),
      setCurrentQuestion: (q) => set({ currentQuestion: q }),
      setResults: (partner, primary, secondary) => set(
        partner === 1
          ? { partner1Style: primary, partner1Secondary: secondary }
          : { partner2Style: primary, partner2Secondary: secondary }
      ),
      markComplete: () => set({ isComplete: true }),
      resetQuiz: () => set({
        partner1Answers: [], partner2Answers: [],
        partner1Style: null, partner1Secondary: null,
        partner2Style: null, partner2Secondary: null,
        currentPartner: 1, currentQuestion: 0, isComplete: false,
      }),
    }),
    { name: 'flirt-school-quiz' }
  )
);
