import { create } from "zustand";
import { createGame, placeBet, startNewGame } from "../game/engine";
import type { BetDirection, GameState, RoundResult } from "../game/types";

type GameStore = {
  game: GameState;
  lastRound: RoundResult | null;
  startGame: () => void;
  placeBet: (bet: BetDirection) => void;
  returnToLanding: () => void;
};

export const useGameStore = create<GameStore>((set, get) => ({
  game: createGame(),
  lastRound: null,
  startGame: () => {
    set({
      game: startNewGame(),
      lastRound: null,
    });
  },
  placeBet: (bet) => {
    const nextGame = placeBet(get().game, bet);
    set({
      game: nextGame,
      lastRound: nextGame.history[0] ?? get().lastRound,
    });
  },
  returnToLanding: () => {
    set({
      game: {
        ...get().game,
        status: "idle",
        currentHand: null,
        gameOverReason: undefined,
      },
      lastRound: null,
    });
  },
}));
