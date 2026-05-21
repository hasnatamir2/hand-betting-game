import type { RandomSource } from "../lib/random";
import { defaultRandom } from "../lib/random";
import type { Tile } from "./types";

export function shuffleDeck(
  tiles: Tile[],
  random: RandomSource = defaultRandom,
): Tile[] {
  const shuffled = [...tiles];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    const current = shuffled[index];
    const replacement = shuffled[swapIndex];

    if (current && replacement) {
      shuffled[index] = replacement;
      shuffled[swapIndex] = current;
    }
  }

  return shuffled;
}

export function drawTiles(
  drawPile: Tile[],
  count: number,
): { drawnTiles: Tile[]; remainingPile: Tile[] } {
  return {
    drawnTiles: drawPile.slice(0, count),
    remainingPile: drawPile.slice(count),
  };
}
