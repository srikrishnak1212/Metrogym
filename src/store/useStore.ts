import { create } from "zustand";

interface AppState {
  soundEnabled: boolean;
  toggleSound: (val?: boolean) => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
  referralModalOpen: boolean;
  setReferralModalOpen: (open: boolean) => void;
  exitIntentModalOpen: boolean;
  setExitIntentModalOpen: (open: boolean) => void;
  chatPanelOpen: boolean;
  setChatPanelOpen: (open: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  soundEnabled: false,
  toggleSound: (val) =>
    set((state) => ({ soundEnabled: val !== undefined ? val : !state.soundEnabled })),
  activeSection: "hero",
  setActiveSection: (section) => set({ activeSection: section }),
  theme: "dark",
  toggleTheme: () =>
    set((state) => {
      const nextTheme = state.theme === "dark" ? "light" : "dark";
      if (typeof window !== "undefined") {
        const root = document.documentElement;
        if (nextTheme === "light") {
          root.classList.add("light");
        } else {
          root.classList.remove("light");
        }
      }
      return { theme: nextTheme };
    }),
  referralModalOpen: false,
  setReferralModalOpen: (open) => set({ referralModalOpen: open }),
  exitIntentModalOpen: false,
  setExitIntentModalOpen: (open) => set({ exitIntentModalOpen: open }),
  chatPanelOpen: false,
  setChatPanelOpen: (open) => set({ chatPanelOpen: open }),
}));
