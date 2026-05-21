import type { Hand, RoundOutcome } from "../../game/types";
import { TileCard } from "./TileCard";

type HandDisplayProps = {
  hand: Hand | null;
  outcome?: RoundOutcome;
};

export function HandDisplay({ hand, outcome }: HandDisplayProps) {
  if (!hand) {
    return null;
  }

  return (
    <section className="mx-auto w-full max-w-5xl">
      <div className="mb-5 flex flex-col gap-2 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-100/70">
          Current hand
        </p>
        <div className="text-6xl font-black leading-none text-white md:text-8xl">
          {hand.total}
        </div>
        {outcome ? (
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-50/70">
            Last result: {outcome}
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-5 gap-2 sm:gap-4">
        {hand.tiles.map((tile) => (
          <TileCard key={`${tile.id}-${tile.value}`} tile={tile} />
        ))}
      </div>
    </section>
  );
}
