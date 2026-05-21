import { describe, expect, it } from "vitest";
import { createGameConfig } from "./config";
import { drawHand, placeBet } from "./engine";
import { calculateHandTotal, createHand } from "./hand";
import { createMahjongDeck } from "./tiles";
import type { GameState, Suit, Tile } from "./types";

describe("Mahjong hand betting engine", () => {
  it("creates a 136 tile Mahjong deck", () => {
    expect(createMahjongDeck()).toHaveLength(136);
  });

  it("uses face value for number tiles", () => {
    const numberTiles = createMahjongDeck().filter(
      (tile) => tile.kind === "number",
    );

    expect(numberTiles.every((tile) => tile.value === tile.rank)).toBe(true);
  });

  it("starts wind and dragon tiles at value 5", () => {
    const honorTiles = createMahjongDeck().filter(
      (tile) => tile.kind === "wind" || tile.kind === "dragon",
    );

    expect(honorTiles.every((tile) => tile.value === 5)).toBe(true);
  });

  it("calculates hand totals", () => {
    expect(calculateHandTotal(numberTiles([1, 2, 3, 4, 5]))).toBe(15);
  });

  it("resolves a higher bet correctly", () => {
    const state = createPlayingState({
      currentTiles: numberTiles([2, 2, 2, 2, 2]),
      drawPile: numberTiles([3, 3, 3, 3, 3]),
    });

    const nextState = placeBet(state, "higher");

    expect(nextState.score).toBe(10);
    expect(nextState.streak).toBe(1);
    expect(nextState.history[0]?.outcome).toBe("win");
  });

  it("resolves a lower bet correctly", () => {
    const state = createPlayingState({
      currentTiles: numberTiles([5, 5, 5, 5, 5]),
      drawPile: numberTiles([1, 1, 1, 1, 1]),
    });

    const nextState = placeBet(state, "lower");

    expect(nextState.score).toBe(10);
    expect(nextState.streak).toBe(1);
    expect(nextState.history[0]?.outcome).toBe("win");
  });

  it("treats a tie as a push without changing score or tile values", () => {
    const honorTile = honor("tie-wind", 5);
    const state = createPlayingState({
      currentTiles: numberTiles([5, 5, 5, 5, 5]),
      drawPile: [honorTile, ...numberTiles([5, 5, 5, 5])],
      score: 20,
      streak: 2,
    });

    const nextState = placeBet(state, "higher");

    expect(nextState.score).toBe(20);
    expect(nextState.streak).toBe(2);
    expect(nextState.history[0]?.outcome).toBe("push");
    expect(nextState.currentHand?.tiles[0]?.value).toBe(5);
  });

  it("increases honor tile values in a winning hand", () => {
    const state = createPlayingState({
      currentTiles: numberTiles([1, 1, 1, 1, 1]),
      drawPile: [honor("winning-wind", 5), ...numberTiles([1, 1, 1, 1])],
    });

    const nextState = placeBet(state, "higher");

    expect(nextState.currentHand?.tiles[0]?.value).toBe(6);
    expect(nextState.currentHand?.total).toBe(10);
  });

  it("decreases honor tile values in a losing hand", () => {
    const state = createPlayingState({
      currentTiles: numberTiles([5, 5, 5, 5, 5]),
      drawPile: [honor("losing-wind", 5), ...numberTiles([1, 1, 1, 1])],
      streak: 3,
    });

    const nextState = placeBet(state, "higher");

    expect(nextState.streak).toBe(0);
    expect(nextState.currentHand?.tiles[0]?.value).toBe(4);
    expect(nextState.currentHand?.total).toBe(8);
  });

  it("ends the game when a tile reaches 0", () => {
    const state = createPlayingState({
      currentTiles: numberTiles([5, 5, 5, 5, 5]),
      drawPile: [
        honor("zero-dragon", 1, "dragon"),
        ...numberTiles([1, 1, 1, 1]),
      ],
    });

    const nextState = placeBet(state, "higher");

    expect(nextState.status).toBe("gameOver");
    expect(nextState.gameOverReason).toContain("0");
  });

  it("ends the game when a tile reaches 10", () => {
    const state = createPlayingState({
      currentTiles: numberTiles([1, 1, 1, 1, 1]),
      drawPile: [
        honor("ten-dragon", 9, "dragon"),
        ...numberTiles([1, 1, 1, 1]),
      ],
    });

    const nextState = placeBet(state, "higher");

    expect(nextState.status).toBe("gameOver");
    expect(nextState.gameOverReason).toContain("10");
  });

  it("updates the draw pile count after a round", () => {
    const state = createPlayingState({
      currentTiles: numberTiles([1, 1, 1, 1, 1]),
      drawPile: [
        ...numberTiles([2, 2, 2, 2, 2]),
        ...numberTiles([3, 3, 3, 3, 3]),
      ],
    });

    const nextState = placeBet(state, "higher");

    expect(nextState.drawPile).toHaveLength(5);
  });

  it("updates the discard pile count after a round", () => {
    const state = createPlayingState({
      currentTiles: numberTiles([1, 1, 1, 1, 1]),
      drawPile: numberTiles([2, 2, 2, 2, 2]),
    });

    const nextState = placeBet(state, "higher");

    expect(nextState.discardPile).toHaveLength(5);
  });

  it("reshuffles a fresh deck plus discard pile when it cannot draw a full hand", () => {
    const state = createPlayingState({
      currentTiles: numberTiles([1, 1, 1, 1, 1]),
      drawPile: [],
      discardPile: numberTiles([2, 2, 2, 2, 2]),
    });

    const result = drawHand(state, () => 0.5);

    expect(result.hand).not.toBeNull();
    expect(result.state.reshuffleCount).toBe(1);
    expect(result.state.discardPile).toHaveLength(0);
    expect(
      result.state.drawPile.length + (result.hand?.tiles.length ?? 0),
    ).toBe(141);
  });

  it("ends the game on the third draw-pile exhaustion", () => {
    const state = createPlayingState({
      currentTiles: numberTiles([1, 1, 1, 1, 1]),
      drawPile: [],
      reshuffleCount: 2,
    });

    const result = drawHand(state);

    expect(result.hand).toBeNull();
    expect(result.state.status).toBe("gameOver");
    expect(result.state.reshuffleCount).toBe(3);
  });
});

type CreatePlayingStateOptions = {
  currentTiles: Tile[];
  drawPile: Tile[];
  discardPile?: Tile[];
  score?: number;
  streak?: number;
  reshuffleCount?: number;
};

function createPlayingState({
  currentTiles,
  drawPile,
  discardPile = [],
  score = 0,
  streak = 0,
  reshuffleCount = 0,
}: CreatePlayingStateOptions): GameState {
  return {
    status: "playing",
    config: createGameConfig(),
    score,
    streak,
    currentHand: createHand(currentTiles),
    drawPile,
    discardPile,
    history: [],
    reshuffleCount,
  };
}

function numberTiles(values: number[], suit: Suit = "bamboo"): Tile[] {
  return values.map((value, index) => ({
    id: `${suit}-${value}-${index}`,
    kind: "number",
    label: String(value),
    suit,
    rank: value,
    value,
  }));
}

function honor(
  id: string,
  value: number,
  kind: "wind" | "dragon" = "wind",
): Tile {
  return {
    id,
    kind,
    label: kind === "wind" ? "East" : "Red",
    value,
  };
}
