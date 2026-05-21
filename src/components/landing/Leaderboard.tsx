import { Trophy } from "lucide-react";
import type { LeaderboardEntry } from "../../lib/storage";

type LeaderboardProps = {
  entries: LeaderboardEntry[];
};

export function Leaderboard({ entries }: LeaderboardProps) {
  return (
    <section className="w-full max-w-xl rounded-md border border-white/10 bg-black/20 p-5 shadow-2xl shadow-black/20 backdrop-blur">
      <div className="mb-4 flex items-center gap-2 text-amber-100">
        <Trophy className="h-5 w-5 text-amber-300" aria-hidden="true" />
        <h2 className="text-lg font-semibold tracking-normal">Top 5</h2>
      </div>

      {entries.length === 0 ? (
        <p className="rounded border border-dashed border-white/15 px-4 py-6 text-center text-sm text-emerald-50/65">
          No saved scores yet.
        </p>
      ) : (
        <ol className="space-y-2">
          {entries.map((entry, index) => (
            <li
              className="grid grid-cols-[2rem_1fr_auto] items-center gap-3 rounded border border-white/10 bg-emerald-950/45 px-3 py-2 text-sm"
              key={entry.id}
            >
              <span className="font-mono text-amber-200">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="truncate text-emerald-50">{entry.name}</span>
              <span className="font-semibold text-white">{entry.score}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
