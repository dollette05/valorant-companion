import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavType = "agents" | "weapons" | "maps";

type Favorites = {
  agents: Record<string, true>;
  weapons: Record<string, true>;
  maps: Record<string, true>;
};

type AppState = {
  favorites: Favorites;
  weaponCompare: string[];
  toggleFavorite: (type: FavType, id: string) => void;
  addCompareWeapon: (id: string) => void;
  clearCompare: () => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      favorites: { agents: {}, weapons: {}, maps: {} }, // <- ini yang mencegah crash
      weaponCompare: [],

      toggleFavorite: (type, id) => {
        set((state) => {
          const bucket = state.favorites[type];
          const nextBucket = { ...bucket };
          if (nextBucket[id]) delete nextBucket[id];
          else nextBucket[id] = true;

          return {
            favorites: {
              ...state.favorites,
              [type]: nextBucket,
            },
          };
        });
      },

      addCompareWeapon: (id) => {
        set((state) => {
          const existing = state.weaponCompare;
          if (existing.includes(id)) {
            return { weaponCompare: existing.filter((x) => x !== id) };
          }
          const next = [...existing, id];
          if (next.length > 2) next.shift();
          return { weaponCompare: next };
        });
      },

      clearCompare: () => set({ weaponCompare: [] }),
    }),
    {
      name: "valorant-companion-store",
      partialize: (state) => ({
        favorites: state.favorites,
        weaponCompare: state.weaponCompare,
      }),
    }
  )
);
