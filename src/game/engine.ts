import { createGameConfig } from "./config";
import type { GameConfig } from "./config";
import { drawTiles, shuffleDeck } from "./deck";
import { createHand } from "./hand";
import { applyOutcomeTileScaling, resolveOutcome } from "./scoring";
import { createMahjongDeck } from "./tiles";
import type { BetDirection, GameState, Hand, Tile } from "./types";
import type { RandomSource } from "../lib/random";
import { defaultRandom } from "../lib/random";

type DrawHandResult = {
    state: GameState;
    hand: Hand | null;
};

export function createGame(config?: Partial<GameConfig>): GameState {
    return {
        status: "idle",
        config: createGameConfig(config),
        score: 0,
        streak: 0,
        currentHand: null,
        drawPile: [],
        discardPile: [],
        history: [],
        reshuffleCount: 0,
    };
}

export function startNewGame(
    config?: Partial<GameConfig>,
    random: RandomSource = defaultRandom,
): GameState {
    const resolvedConfig = createGameConfig(config);
    const deck = shuffleDeck(
        createMahjongDeck({
            deckId: "deck-1",
            honorStartValue: resolvedConfig.honorStartValue,
        }),
        random,
    );
    const { drawnTiles, remainingPile } = drawTiles(
        deck,
        resolvedConfig.handSize,
    );

    return {
        status: "playing",
        config: resolvedConfig,
        score: 0,
        streak: 0,
        currentHand: createHand(drawnTiles),
        drawPile: remainingPile,
        discardPile: [],
        history: [],
        reshuffleCount: 0,
    };
}

export function drawHand(
    state: GameState,
    random: RandomSource = defaultRandom,
): DrawHandResult {
    if (state.status !== "playing") {
        return { state, hand: null };
    }

    const preparedState = ensureDrawablePile(state, random);

    if (preparedState.status === "gameOver") {
        return { state: preparedState, hand: null };
    }

    const { drawnTiles, remainingPile } = drawTiles(
        preparedState.drawPile,
        preparedState.config.handSize,
    );

    return {
        state: {
            ...preparedState,
            drawPile: remainingPile,
        },
        hand: createHand(drawnTiles),
    };
}

export function placeBet(
    state: GameState,
    bet: BetDirection,
    random: RandomSource = defaultRandom,
): GameState {
    if (state.status !== "playing" || !state.currentHand) {
        return state;
    }

    const { state: drawnState, hand: rawNextHand } = drawHand(state, random);

    if (drawnState.status === "gameOver" || !rawNextHand) {
        return drawnState;
    }

    const outcome = resolveOutcome(bet, state.currentHand, rawNextHand);
    const nextHand = applyOutcomeTileScaling(outcome, rawNextHand);
    const scoreDelta = outcome === "win" ? drawnState.config.scorePerWin : 0;
    const nextState: GameState = {
        ...drawnState,
        score: drawnState.score + scoreDelta,
        streak:
            outcome === "win"
                ? drawnState.streak + 1
                : outcome === "loss"
                  ? 0
                  : drawnState.streak,
        currentHand: nextHand,
        discardPile: [...drawnState.discardPile, ...state.currentHand.tiles],
        history: [
            {
                id: `round-${state.history.length + 1}`,
                round: state.history.length + 1,
                bet,
                previousHand: state.currentHand,
                nextHand,
                previousTotal: state.currentHand.total,
                nextTotal: nextHand.total,
                outcome,
                scoreDelta,
                streakAfter:
                    outcome === "win"
                        ? drawnState.streak + 1
                        : outcome === "loss"
                          ? 0
                          : drawnState.streak,
                reshuffleCount: drawnState.reshuffleCount,
            },
            ...drawnState.history,
        ],
    };

    return checkGameOver(nextState);
}

export function checkGameOver(state: GameState): GameState {
    if (state.status === "gameOver") {
        return state;
    }

    const terminalTile = getAllTiles(state).find(
        (tile) =>
            tile.value <= state.config.minTileValue ||
            tile.value >= state.config.maxTileValue,
    );

    if (!terminalTile) {
        return state;
    }

    return {
        ...state,
        status: "gameOver",
        gameOverReason: `${terminalTile.label} reached value ${terminalTile.value}.`,
    };
}

function ensureDrawablePile(state: GameState, random: RandomSource): GameState {
    if (state.drawPile.length >= state.config.handSize) {
        return state;
    }

    const reshuffleCount = state.reshuffleCount + 1;

    if (reshuffleCount >= state.config.maxReshuffles) {
        return {
            ...state,
            status: "gameOver",
            reshuffleCount,
            gameOverReason: "The draw pile was exhausted for the third time.",
        };
    }

    const freshDeck = createMahjongDeck({
        deckId: `deck-${reshuffleCount + 1}`,
        honorStartValue: state.config.honorStartValue,
    });

    return {
        ...state,
        drawPile: shuffleDeck([...freshDeck, ...state.discardPile], random),
        discardPile: [],
        reshuffleCount,
    };
}

function getAllTiles(state: GameState): Tile[] {
    return [
        ...(state.currentHand?.tiles ?? []),
        ...state.drawPile,
        ...state.discardPile,
    ];
}
