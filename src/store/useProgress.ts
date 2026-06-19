import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ProgressState {
  level: number;
  points: number;
  lessonsCompleted: string[];
  challengesCompleted: string[];
  gamesPlayed: number;
  complimentsGiven: number;
  insideJokesCreated: number;
  awkwardMomentsSurvived: number;
  coupleStreak: number;
  lastActiveDate: string;
  badges: string[];
  addPoints: (p: number) => void;
  completeLesson: (id: string) => void;
  completeChallenge: (id: string) => void;
  playGame: () => void;
  giveCompliment: () => void;
  createInsideJoke: () => void;
  surviveAwkwardMoment: () => void;
  earnBadge: (b: string) => void;
  updateStreak: () => void;
  resetProgress: () => void;
}

const LEVEL_THRESHOLDS = [0, 100, 300, 600, 1000, 1500, 2200, 3000];

function calculateLevel(points: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (points >= LEVEL_THRESHOLDS[i]) return i + 1;
  }
  return 1;
}

export const LEVEL_NAMES = [
  'Awkward Potato',
  'Friendly Human',
  'Compliment Apprentice',
  'Banter Technician',
  'Romantic Menace',
  'Smooth Operator',
  'Certified Heart-Stealer',
  'Legendary Couple',
];

export const ALL_BADGES = [
  { id: 'no-more-nice-pic', name: 'No More Nice Pic', icon: '📸', description: 'Used a specific compliment instead of "nice pic"' },
  { id: 'accepted-compliment', name: 'Accepted a Compliment', icon: '✨', description: 'Accepted a compliment without deflecting' },
  { id: 'eye-contact-survivor', name: 'Eye Contact Survivor', icon: '👀', description: 'Completed the eye contact challenge' },
  { id: 'recovered-from-bro', name: 'Recovered from Bro', icon: '🫠', description: 'Successfully recovered after calling partner "bro"' },
  { id: 'inside-joke-engineer', name: 'Inside Joke Engineer', icon: '🔧', description: 'Created 3 inside jokes' },
  { id: 'voice-note-courage', name: 'Voice Note Courage', icon: '🎤', description: 'Sent a flirty voice note' },
  { id: 'respectfully-smooth', name: 'Respectfully Smooth', icon: '😎', description: 'Scored 80+ on the Flirt Detector' },
  { id: 'made-partner-blush', name: 'Made Partner Blush', icon: '😊', description: 'Successfully made partner blush' },
  { id: 'zero-cringe-streak', name: 'Zero Cringe Streak', icon: '🏆', description: '5 flirting attempts with no cringe' },
  { id: 'banter-without-casualties', name: 'Banter Without Casualties', icon: '⚔️', description: 'Completed a banter session without hurt feelings' },
];

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      level: 1,
      points: 0,
      lessonsCompleted: [],
      challengesCompleted: [],
      gamesPlayed: 0,
      complimentsGiven: 0,
      insideJokesCreated: 0,
      awkwardMomentsSurvived: 0,
      coupleStreak: 0,
      lastActiveDate: '',
      badges: [],
      addPoints: (p) =>
        set((s) => {
          const newPoints = s.points + p;
          return { points: newPoints, level: calculateLevel(newPoints) };
        }),
      completeLesson: (id) =>
        set((s) => ({
          lessonsCompleted: s.lessonsCompleted.includes(id) ? s.lessonsCompleted : [...s.lessonsCompleted, id],
        })),
      completeChallenge: (id) =>
        set((s) => ({
          challengesCompleted: s.challengesCompleted.includes(id) ? s.challengesCompleted : [...s.challengesCompleted, id],
        })),
      playGame: () => set((s) => ({ gamesPlayed: s.gamesPlayed + 1 })),
      giveCompliment: () => set((s) => ({ complimentsGiven: s.complimentsGiven + 1 })),
      createInsideJoke: () => set((s) => ({ insideJokesCreated: s.insideJokesCreated + 1 })),
      surviveAwkwardMoment: () => set((s) => ({ awkwardMomentsSurvived: s.awkwardMomentsSurvived + 1 })),
      earnBadge: (b) =>
        set((s) => ({
          badges: s.badges.includes(b) ? s.badges : [...s.badges, b],
        })),
      updateStreak: () =>
        set((s) => {
          const today = new Date().toISOString().split('T')[0];
          const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
          if (s.lastActiveDate === today) return {};
          if (s.lastActiveDate === yesterday) {
            return { coupleStreak: s.coupleStreak + 1, lastActiveDate: today };
          }
          return { coupleStreak: 1, lastActiveDate: today };
        }),
      resetProgress: () =>
        set({
          level: 1,
          points: 0,
          lessonsCompleted: [],
          challengesCompleted: [],
          gamesPlayed: 0,
          complimentsGiven: 0,
          insideJokesCreated: 0,
          awkwardMomentsSurvived: 0,
          coupleStreak: 0,
          lastActiveDate: '',
          badges: [],
        }),
    }),
    { name: 'flirt-school-progress' },
  ),
);
