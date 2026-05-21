import { create } from "zustand";
import {
  createLocalStorageLeaderboardRepository,
  type LeaderboardEntry,
  type NewLeaderboardEntry,
} from "../lib/storage";

const leaderboardRepository = createLocalStorageLeaderboardRepository(
  typeof window === "undefined" ? undefined : window.localStorage,
);

type LeaderboardStore = {
  entries: LeaderboardEntry[];
  loadLeaderboard: () => void;
  saveScore: (entry: NewLeaderboardEntry) => void;
};

export const useLeaderboardStore = create<LeaderboardStore>((set) => ({
  entries: leaderboardRepository.load(),
  loadLeaderboard: () => {
    set({ entries: leaderboardRepository.load() });
  },
  saveScore: (entry) => {
    set({ entries: leaderboardRepository.add(entry) });
  },
}));
