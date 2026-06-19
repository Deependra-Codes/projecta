import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type MoodId = 'giggly' | 'soft' | 'flirty' | 'overthinking' | 'low-battery' | 'need-space';
export type SupportId = 'compliment' | 'quiet-company' | 'memes' | 'date-plan' | 'space' | 'voice-note';

export interface MoodEntry {
  id: string;
  createdAt: string;
  partner: 'partner1' | 'partner2';
  partnerLabel: string;
  mood: MoodId;
  energy: number;
  closeness: number;
  supportNeed: SupportId;
  note: string;
}

interface MoodTrackerState {
  entries: MoodEntry[];
  addEntry: (entry: Omit<MoodEntry, 'id' | 'createdAt'>) => void;
  removeEntry: (id: string) => void;
  resetMoodHistory: () => void;
}

export const MOOD_OPTIONS = [
  { id: 'giggly', emoji: '😄', label: 'Giggly', labelHi: 'Hasmukh', vibe: { en: 'light, playful, ready for banter', hi: 'light, playful, thoda banter-ready' } },
  { id: 'soft', emoji: '🥺', label: 'Soft', labelHi: 'Soft', vibe: { en: 'needs warmth and sweetness', hi: 'thoda warmth aur sweetness chahiye' } },
  { id: 'flirty', emoji: '😏', label: 'Flirty', labelHi: 'Flirty', vibe: { en: 'bold enough for a smooth message', hi: 'smooth message ke liye ready' } },
  { id: 'overthinking', emoji: '🫠', label: 'Overthinking', labelHi: 'Overthinking', vibe: { en: 'needs reassurance, not detective work', hi: 'reassurance chahiye, interrogation nahi' } },
  { id: 'low-battery', emoji: '😴', label: 'Low battery', labelHi: 'Low battery', vibe: { en: 'tired, but still cute', hi: 'thaki hui energy, but still cute' } },
  { id: 'need-space', emoji: '🌿', label: 'Need space', labelHi: 'Need space', vibe: { en: 'care is welcome, crowding is not', hi: 'care welcome hai, crowding nahi' } },
] as const;

export const SUPPORT_OPTIONS = [
  {
    id: 'compliment',
    label: { en: 'Specific compliment', hi: 'Specific compliment' },
    tip: {
      en: 'Lead with one precise compliment. Not "nice pic," something that proves you were paying attention.',
      hi: 'Ek specific compliment do. "Nice pic" nahi, kuch aisa jo prove kare ki tum dhyan de rahe the.',
    },
  },
  {
    id: 'quiet-company',
    label: { en: 'Quiet company', hi: 'Quiet company' },
    tip: {
      en: 'Stay present without forcing conversation. Soft company can be more romantic than a TED Talk.',
      hi: 'Saath raho bina force kiye. Soft company kabhi kabhi TED Talk se zyada romantic hoti hai.',
    },
  },
  {
    id: 'memes',
    label: { en: 'Memes and silliness', hi: 'Memes aur silliness' },
    tip: {
      en: 'Deploy one quality meme and one human sentence. Reels are support, not the whole relationship.',
      hi: 'Ek quality meme aur ek proper sentence bhejo. Reels support hain, poora relationship plan nahi.',
    },
  },
  {
    id: 'date-plan',
    label: { en: 'Tiny date plan', hi: 'Tiny date plan' },
    tip: {
      en: 'Offer a simple plan with low pressure: chai walk, call, dessert run, five-minute balcony date.',
      hi: 'Low-pressure plan do: chai walk, call, dessert run, ya five-minute balcony date.',
    },
  },
  {
    id: 'space',
    label: { en: 'A little space', hi: 'Thodi space' },
    tip: {
      en: 'Respect the pause. A loving "I am here when you want me" beats ten follow-up texts.',
      hi: 'Pause ko respect karo. Loving "jab chaho main hoon" das follow-up texts se better hai.',
    },
  },
  {
    id: 'voice-note',
    label: { en: 'Short voice note', hi: 'Short voice note' },
    tip: {
      en: 'Send a short, calm voice note. Warm tone often lands better than perfect wording.',
      hi: 'Short aur calm voice note bhejo. Warm tone kabhi kabhi perfect wording se better hoti hai.',
    },
  },
] as const;

export const useMoodTracker = create<MoodTrackerState>()(
  persist(
    (set) => ({
      entries: [],
      addEntry: (entry) =>
        set((state) => ({
          entries: [
            {
              ...entry,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString(),
            },
            ...state.entries,
          ].slice(0, 24),
        })),
      removeEntry: (id) =>
        set((state) => ({
          entries: state.entries.filter((entry) => entry.id !== id),
        })),
      resetMoodHistory: () => set({ entries: [] }),
    }),
    { name: 'flirt-school-feelings' },
  ),
);
