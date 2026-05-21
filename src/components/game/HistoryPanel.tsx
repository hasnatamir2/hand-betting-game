import clsx from "clsx";
import type { RoundResult } from "../../game/types";

type HistoryPanelProps = {
  history: RoundResult[];
};

export function HistoryPanel({ history }: HistoryPanelProps) {
  return (
    <section className="rounded-md border border-white/10 bg-black/20 p-4 shadow-xl shadow-black/20">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-white">History</h2>
        <span className="font-mono text-sm text-emerald-50/55">
          {history.length} rounds
        </span>
      </div>

      {history.length === 0 ? (
        <p className="rounded border border-dashed border-white/15 p-4 text-sm text-emerald-50/60">
          Make a bet to reveal the next hand.
        </p>
      ) : (
        <div className="max-h-[24rem] space-y-3 overflow-y-auto pr-1">
          {history.map((round) => (
            <article
              className="rounded border border-white/10 bg-emerald-950/40 p-3"
              key={round.id}
            >
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-emerald-50/50">
                  Round {round.round}
                </span>
                <span
                  className={clsx(
                    "rounded px-2 py-1 text-xs font-black uppercase tracking-wider",
                    round.outcome === "win" &&
                      "bg-emerald-300 text-emerald-950",
                    round.outcome === "loss" && "bg-red-300 text-red-950",
                    round.outcome === "push" && "bg-amber-200 text-amber-950",
                  )}
                >
                  {round.outcome}
                </span>
              </div>
              <div className="mb-2 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center">
                <HandTotal label="Was" value={round.previousTotal} />
                <span className="text-emerald-50/45">to</span>
                <HandTotal label="Next" value={round.nextTotal} />
              </div>
              <div className="flex items-center justify-between gap-3 text-xs text-emerald-50/55">
                <span>Bet {round.bet}</span>
                <span>
                  Score {round.scoreDelta > 0 ? "+" : ""}
                  {round.scoreDelta}
                </span>
                <span>Streak {round.streakAfter}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

type HandTotalProps = {
  label: string;
  value: number;
};

function HandTotal({ label, value }: HandTotalProps) {
  return (
    <div className="rounded bg-black/20 px-2 py-2">
      <span className="block text-xs text-emerald-50/50">{label}</span>
      <span className="font-mono text-2xl font-bold text-white">{value}</span>
    </div>
  );
}
