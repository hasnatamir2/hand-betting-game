export type GameConfig = {
  handSize: number;
  scorePerWin: number;
  honorStartValue: number;
  minTileValue: number;
  maxTileValue: number;
  maxReshuffles: number;
};

export const DEFAULT_GAME_CONFIG: GameConfig = {
  handSize: 5,
  scorePerWin: 10,
  honorStartValue: 5,
  minTileValue: 0,
  maxTileValue: 10,
  maxReshuffles: 3,
};

export function createGameConfig(config?: Partial<GameConfig>): GameConfig {
  return {
    ...DEFAULT_GAME_CONFIG,
    ...config,
  };
}
