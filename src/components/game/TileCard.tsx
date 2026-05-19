import clsx from "clsx";
import { motion } from "motion/react";
import type { Tile } from "../../game/types";

type TileCardProps = {
    tile: Tile;
    compact?: boolean;
};

export function TileCard({ tile, compact = false }: TileCardProps) {
    return (
        <motion.div
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            className={clsx(
                "relative isolate flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-md border border-stone-300 bg-[#f8f0dc] text-emerald-950 shadow-[0_8px_0_#c6b894,0_18px_32px_rgba(0,0,0,0.3)] [container-type:inline-size]",
                compact ? "h-16 p-2" : "h-32 p-3 sm:h-40",
            )}
            initial={{ opacity: 0, rotateX: -18, y: 16 }}
            layout
            transition={{ duration: 0.24, ease: "easeOut" }}
        >
            <div
                className={clsx(
                    "absolute inset-x-2 top-2 h-1 rounded-full",
                    getAccentClass(tile),
                )}
            />
            <div className='relative pt-3'>
                <span
                    className={clsx(
                        "block whitespace-nowrap pr-8 font-black leading-none",
                        compact && "text-xl",
                        !compact &&
                            tile.label.length > 2 &&
                            "text-[clamp(1.15rem,20cqw,2.75rem)]",
                        !compact &&
                            tile.label.length <= 2 &&
                            "text-[clamp(2.5rem,42cqw,4rem)]",
                        getTextClass(tile),
                    )}
                >
                    {tile.label}
                </span>
                <span className='absolute right-0 top-0 rounded bg-stone-900/10 px-1.5 py-0.5 font-mono text-xs text-stone-700'>
                    {tile.value}
                </span>
            </div>
            <div className='flex items-end justify-between gap-2 text-[0.65rem] font-bold uppercase tracking-widest text-stone-500'>
                <span className='min-w-0 truncate'>{getFamilyLabel(tile)}</span>
                {!compact && tile.rank ? (
                    <span className='hidden shrink-0 sm:block'>
                        rank {tile.rank}
                    </span>
                ) : null}
            </div>
        </motion.div>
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

function getAccentClass(tile: Tile): string {
    if (tile.suit === "bamboo") {
        return "bg-emerald-600";
    }

    if (tile.suit === "character") {
        return "bg-red-600";
    }

    if (tile.suit === "dot") {
        return "bg-sky-600";
    }

    if (tile.kind === "dragon") {
        return "bg-amber-500";
    }

    return "bg-violet-500";
}

function getTextClass(tile: Tile): string {
    if (tile.suit === "bamboo") {
        return "text-emerald-700";
    }

    if (tile.suit === "character") {
        return "text-red-700";
    }

    if (tile.suit === "dot") {
        return "text-sky-700";
    }

    if (tile.kind === "dragon") {
        return "text-amber-700";
    }

    return "text-violet-700";
}
