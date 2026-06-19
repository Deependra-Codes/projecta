import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const DEFAULT_SELF_NAME = 'You';
export const DEFAULT_CRUSH_NAME = 'Harsha';
export const DEFAULT_CASE_NAME = 'Case File: No Rizz';

export function getSelfName(name?: string) {
  return name?.trim() || DEFAULT_SELF_NAME;
}

export function getCrushName(name?: string) {
  return name?.trim() || DEFAULT_CRUSH_NAME;
}

function normalizeLegacyCrushName(name?: string) {
  const trimmedName = name?.trim();

  if (!trimmedName) {
    return trimmedName ?? '';
  }

  return trimmedName.toLowerCase() === 'zoe' ? DEFAULT_CRUSH_NAME : trimmedName;
}

export interface CoupleState {
  partner1Name: string;
  partner2Name: string;
  nickname: string;
  partner1Pronouns: string;
  partner2Pronouns: string;
  relationshipStage: string;
  comfortLevel: string;
  isSetupComplete: boolean;
  setPartner1Name: (n: string) => void;
  setPartner2Name: (n: string) => void;
  setNickname: (n: string) => void;
  setPartner1Pronouns: (p: string) => void;
  setPartner2Pronouns: (p: string) => void;
  setRelationshipStage: (s: string) => void;
  setComfortLevel: (c: string) => void;
  completeSetup: () => void;
  resetSetup: () => void;
}

export const useCouple = create<CoupleState>()(
  persist(
    (set) => ({
      partner1Name: DEFAULT_SELF_NAME,
      partner2Name: DEFAULT_CRUSH_NAME,
      nickname: DEFAULT_CASE_NAME,
      partner1Pronouns: 'he/him',
      partner2Pronouns: 'she/her',
      relationshipStage: 'dating',
      comfortLevel: 'playful',
      isSetupComplete: true,
      setPartner1Name: (n) => set({ partner1Name: n }),
      setPartner2Name: (n) => set({ partner2Name: n }),
      setNickname: (n) => set({ nickname: n }),
      setPartner1Pronouns: (p) => set({ partner1Pronouns: p }),
      setPartner2Pronouns: (p) => set({ partner2Pronouns: p }),
      setRelationshipStage: (s) => set({ relationshipStage: s }),
      setComfortLevel: (c) => set({ comfortLevel: c }),
      completeSetup: () => set({ isSetupComplete: true }),
      resetSetup: () => set({
        partner1Name: '', partner2Name: '', nickname: '',
        partner1Pronouns: 'they/them', partner2Pronouns: 'they/them',
        relationshipStage: '', comfortLevel: '', isSetupComplete: false,
      }),
    }),
    {
      name: 'flirt-school-couple',
      version: 2,
      migrate: (persistedState) => {
        const state = persistedState as Partial<CoupleState> | undefined;

        if (!state) {
          return persistedState as CoupleState;
        }

        return {
          ...state,
          partner2Name: normalizeLegacyCrushName(state.partner2Name),
        } as CoupleState;
      },
    }
  )
);
