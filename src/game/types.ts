import type { GameConfig } from "./config";

export type TileKind = "number" | "wind" | "dragon";
export type Suit = "bamboo" | "character" | "dot";
export type BetDirection = "higher" | "lower";
export type GameStatus = "idle" | "playing" | "gameOver";
export type RoundOutcome = "win" | "loss" | "push";

export type Tile = {
  id: string;
  kind: TileKind;
  label: string;
  value: number;
  suit?: Suit;
  rank?: number;
};

export type Hand = {
  tiles: Tile[];
  total: number;
};

export type RoundResult = {
  id: string;
  round: number;
  bet: BetDirection;
  previousHand: Hand;
  nextHand: Hand;
  previousTotal: number;
  nextTotal: number;
  outcome: RoundOutcome;
  scoreDelta: number;
  streakAfter: number;
  reshuffleCount: number;
};

export type GameState = {
  status: GameStatus;
  config: GameConfig;
  score: number;
  streak: number;
  currentHand: Hand | null;
  drawPile: Tile[];
  discardPile: Tile[];
  history: RoundResult[];
  reshuffleCount: number;
  gameOverReason?: string;
};
