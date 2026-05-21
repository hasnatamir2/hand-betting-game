import type { Hand, Tile } from "./types";

export function calculateHandTotal(tiles: Tile[]): number {
  return tiles.reduce((total, tile) => total + tile.value, 0);
}

export function createHand(tiles: Tile[]): Hand {
  return {
    tiles,
    total: calculateHandTotal(tiles),
  };
}
