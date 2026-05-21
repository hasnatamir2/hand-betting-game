import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent } from "react";
import type { GameState } from "../../game/types";
import { useLeaderboardStore } from "../../stores/leaderboard-store";

type GameOverDialogProps = {
  game: GameState;
  onPlayAgain: () => void;
  onReturn: () => void;
};

export function GameOverDialog({
  game,
  onPlayAgain,
  onReturn,
}: GameOverDialogProps) {
  const saveScore = useLeaderboardStore((state) => state.saveScore);
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (saved) {
      return;
    }

    saveScore({
      name,
      score: game.score,
      streak: game.streak,
    });
    setSaved(true);
  }

  return (
    <AnimatePresence>
      {game.status === "gameOver" ? (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 grid place-items-center bg-black/70 px-4 py-6 backdrop-blur-sm"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
        >
          <motion.section
            animate={{ scale: 1, y: 0 }}
            className="w-full max-w-md rounded-md border border-amber-200/30 bg-[#092319] p-6 text-white shadow-2xl shadow-black"
            initial={{ scale: 0.96, y: 18 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-200/75">
              Game over
            </p>
            <h2 className="mt-2 text-4xl font-black tracking-normal">
              {game.score} points
            </h2>
            <p className="mt-3 text-sm leading-6 text-emerald-50/70">
              {game.gameOverReason ?? "The table is closed."}
            </p>

            <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
              <label className="block text-sm font-semibold text-emerald-50/75">
                Leaderboard name
                <input
                  className="mt-2 h-12 w-full rounded border border-white/15 bg-black/25 px-3 text-base text-white outline-none transition placeholder:text-emerald-50/35 focus:border-amber-200"
                  disabled={saved}
                  maxLength={18}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Player"
                  value={name}
                />
              </label>
              <button
                className="h-12 w-full rounded-md bg-amber-300 font-black text-emerald-950 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={saved}
                type="submit"
              >
                {saved ? "Score Saved" : "Save Score"}
              </button>
            </form>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                className="h-11 rounded-md border border-white/15 bg-white/10 font-bold text-white transition hover:bg-white/15"
                onClick={onPlayAgain}
                type="button"
              >
                Play Again
              </button>
              <button
                className="h-11 rounded-md border border-white/15 bg-white/10 font-bold text-white transition hover:bg-white/15"
                onClick={onReturn}
                type="button"
              >
                Return
              </button>
            </div>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
