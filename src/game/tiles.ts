import { DEFAULT_GAME_CONFIG } from "./config";
import type { Suit, Tile } from "./types";

const SUITS: Suit[] = ["bamboo", "character", "dot"];
const WINDS = ["East", "South", "West", "North"] as const;
const DRAGONS = ["Red", "Green", "White"] as const;
const COPIES_PER_TILE = 4;

type CreateDeckOptions = {
  deckId?: string;
  honorStartValue?: number;
};

export function createMahjongDeck(options: CreateDeckOptions = {}): Tile[] {
  const deckId = options.deckId ?? "deck-1";
  const honorStartValue =
    options.honorStartValue ?? DEFAULT_GAME_CONFIG.honorStartValue;
  const tiles: Tile[] = [];

  for (const suit of SUITS) {
    for (let rank = 1; rank <= 9; rank += 1) {
      for (let copy = 1; copy <= COPIES_PER_TILE; copy += 1) {
        tiles.push({
          id: `${deckId}-${suit}-${rank}-${copy}`,
          kind: "number",
          suit,
          rank,
          label: String(rank),
          value: rank,
        });
      }
    }
  }

  for (const wind of WINDS) {
    for (let copy = 1; copy <= COPIES_PER_TILE; copy += 1) {
      tiles.push({
        id: `${deckId}-wind-${wind.toLowerCase()}-${copy}`,
        kind: "wind",
        label: wind,
        value: honorStartValue,
      });
    }
  }

  for (const dragon of DRAGONS) {
    for (let copy = 1; copy <= COPIES_PER_TILE; copy += 1) {
      tiles.push({
        id: `${deckId}-dragon-${dragon.toLowerCase()}-${copy}`,
        kind: "dragon",
        label: dragon,
        value: honorStartValue,
      });
    }
  }

  return tiles;
}

export function isHonorTile(tile: Tile): boolean {
  return tile.kind === "wind" || tile.kind === "dragon";
}
