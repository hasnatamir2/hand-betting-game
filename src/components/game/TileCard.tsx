import clsx from "clsx";
import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import type { Tile } from "../../game/types";

type TileCardProps = {
  tile: Tile;
  compact?: boolean;
};

type TilePalette = {
  ink: string;
  deep: string;
  muted: string;
  wash: string;
  glow: string;
};

type TileStyle = CSSProperties & {
  [key: `--${string}`]: string;
};

const PIP_POSITIONS: Record<number, number[]> = {
  1: [5],
  2: [1, 9],
  3: [1, 5, 9],
  4: [1, 3, 7, 9],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
  7: [1, 3, 4, 5, 6, 7, 9],
  8: [1, 2, 3, 4, 6, 7, 8, 9],
  9: [1, 2, 3, 4, 5, 6, 7, 8, 9],
};

export function TileCard({ tile, compact = false }: TileCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={
        reduceMotion
          ? { opacity: 1 }
          : { opacity: 1, rotateX: 0, rotateZ: 0, scale: 1, y: 0 }
      }
      aria-label={getAccessibleLabel(tile)}
      className={clsx(
        "tile-card relative isolate aspect-[3/4] overflow-hidden [container-type:inline-size]",
        compact ? "h-16 tile-card--compact" : "h-[min(8rem,20vw)] sm:h-40",
      )}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, rotateX: -18, rotateZ: -2, scale: 0.96, y: 18 }
      }
      layout={!reduceMotion}
      role="img"
      style={getTileStyle(tile)}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              rotateX: compact ? 0 : 4,
              rotateY: compact ? 0 : -5,
              scale: compact ? 1.015 : 1.035,
              y: compact ? -2 : -6,
            }
      }
      whileTap={reduceMotion ? undefined : { scale: 0.985, y: 0 }}
    >
      <div className="tile-card__shine" aria-hidden="true" />
      <div className="tile-card__face">
        <div className="tile-card__header">
          <span className="tile-card__family">{getFamilyLabel(tile)}</span>
          <span className="tile-card__value">{tile.value}</span>
        </div>

        <div className="tile-card__art" aria-hidden="true">
          {renderTileArt(tile, compact)}
        </div>

        <div className="tile-card__footer">
          <span className="tile-card__name">{getTileName(tile)}</span>
          {!compact && tile.rank ? (
            <span className="tile-card__rank">rank {tile.rank}</span>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}

function renderTileArt(tile: Tile, compact: boolean): ReactNode {
  if (tile.kind === "number" && tile.rank) {
    if (tile.suit === "dot") {
      return renderPipGrid(tile.rank, "tile-card__dot");
    }

    if (tile.suit === "bamboo") {
      return renderPipGrid(tile.rank, "tile-card__bamboo");
    }

    return (
      <div className="tile-card__character">
        <span className="tile-card__character-rank">{tile.rank}</span>
        {!compact ? <span className="tile-card__stamp">wan</span> : null}
      </div>
    );
  }

  return (
    <div
      className={clsx(
        "tile-card__seal",
        tile.kind === "wind" && "tile-card__seal--wind",
      )}
    >
      <span className="tile-card__seal-label">{tile.label}</span>
      {!compact ? (
        <span className="tile-card__seal-kind">{tile.kind}</span>
      ) : null}
    </div>
  );
}

function renderPipGrid(rank: number, markClassName: string): ReactNode {
  const activePositions = new Set(PIP_POSITIONS[rank] ?? [5]);

  return (
    <div className="tile-card__pip-grid">
      {Array.from({ length: 9 }, (_, index) => {
        const position = index + 1;
        const isActive = activePositions.has(position);

        return (
          <span
            className={clsx(
              "tile-card__pip-cell",
              isActive ? markClassName : "tile-card__pip-cell--empty",
            )}
            key={position}
          />
        );
      })}
    </div>
  );
}

function getFamilyLabel(tile: Tile): string {
  if (tile.kind === "number") {
    if (tile.suit === "bamboo") {
      return "bam";
    }

    if (tile.suit === "character") {
      return "char";
    }

    if (tile.suit === "dot") {
      return "dot";
    }

    return "num";
  }

  return tile.kind;
}

function getTileName(tile: Tile): string {
  if (tile.kind === "number") {
    return `${tile.rank} ${getFamilyLabel(tile)}`;
  }

  return tile.label;
}

function getAccessibleLabel(tile: Tile): string {
  return `${getTileName(tile)} tile, value ${tile.value}`;
}

function getTileStyle(tile: Tile): TileStyle {
  const palette = getTilePalette(tile);

  return {
    "--tile-deep": palette.deep,
    "--tile-glow": palette.glow,
    "--tile-ink": palette.ink,
    "--tile-muted": palette.muted,
    "--tile-wash": palette.wash,
  };
}

function getTilePalette(tile: Tile): TilePalette {
  if (tile.suit === "bamboo") {
    return {
      ink: "oklch(42% 0.16 154)",
      deep: "oklch(28% 0.1 154)",
      muted: "oklch(46% 0.07 143)",
      wash: "oklch(91% 0.08 145)",
      glow: "oklch(71% 0.16 151 / 0.28)",
    };
  }

  if (tile.suit === "character") {
    return {
      ink: "oklch(44% 0.19 27)",
      deep: "oklch(30% 0.12 27)",
      muted: "oklch(48% 0.08 27)",
      wash: "oklch(92% 0.07 31)",
      glow: "oklch(68% 0.18 31 / 0.26)",
    };
  }

  if (tile.suit === "dot") {
    return {
      ink: "oklch(43% 0.14 244)",
      deep: "oklch(28% 0.1 244)",
      muted: "oklch(48% 0.07 244)",
      wash: "oklch(92% 0.06 238)",
      glow: "oklch(70% 0.14 244 / 0.28)",
    };
  }

  if (tile.kind === "dragon") {
    if (tile.label === "Red") {
      return {
        ink: "oklch(43% 0.2 24)",
        deep: "oklch(28% 0.13 24)",
        muted: "oklch(49% 0.09 24)",
        wash: "oklch(92% 0.07 29)",
        glow: "oklch(68% 0.2 29 / 0.28)",
      };
    }

    if (tile.label === "Green") {
      return {
        ink: "oklch(41% 0.15 153)",
        deep: "oklch(28% 0.1 153)",
        muted: "oklch(47% 0.08 153)",
        wash: "oklch(91% 0.08 149)",
        glow: "oklch(70% 0.16 151 / 0.28)",
      };
    }

    return {
      ink: "oklch(39% 0.05 252)",
      deep: "oklch(27% 0.04 252)",
      muted: "oklch(48% 0.035 252)",
      wash: "oklch(91% 0.025 252)",
      glow: "oklch(76% 0.06 252 / 0.24)",
    };
  }

  return {
    ink: "oklch(43% 0.15 292)",
    deep: "oklch(29% 0.11 292)",
    muted: "oklch(49% 0.07 292)",
    wash: "oklch(92% 0.06 292)",
    glow: "oklch(72% 0.15 292 / 0.26)",
  };
}
