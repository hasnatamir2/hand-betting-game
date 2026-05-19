import type { BetDirection, Hand, RoundOutcome, Tile } from "./types";
import { createHand } from "./hand";
import { isHonorTile } from "./tiles";

export function resolveOutcome(
    bet: BetDirection,
    currentHand: Hand,
    nextHand: Hand,
): RoundOutcome {
    if (nextHand.total === currentHand.total) {
        return "push";
    }

    if (bet === "higher") {
        return nextHand.total > currentHand.total ? "win" : "loss";
    }

    return nextHand.total < currentHand.total ? "win" : "loss";
}

export function scaleHonorTiles(tiles: Tile[], amount: number): Tile[] {
    return tiles.map((tile) => {
        if (!isHonorTile(tile)) {
            return tile;
        }

        return {
            ...tile,
            value: tile.value + amount,
        };
    });
}

export function applyOutcomeTileScaling(
    outcome: RoundOutcome,
    nextHand: Hand,
): Hand {
    if (outcome === "push") {
        return nextHand;
    }

    return createHand(
        scaleHonorTiles(nextHand.tiles, outcome === "win" ? 1 : -1),
    );
}
