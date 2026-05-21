import { Play } from 'lucide-react'
import { useEffect } from 'react'
import { useLeaderboardStore } from '../../stores/leaderboard-store'
import { Leaderboard } from './Leaderboard'

type LandingPageProps = {
  onStart: () => void
}

export function LandingPage({ onStart }: LandingPageProps) {
  const entries = useLeaderboardStore((state) => state.entries)
  const loadLeaderboard = useLeaderboardStore((state) => state.loadLeaderboard)

  useEffect(() => {
    loadLeaderboard()
  }, [loadLeaderboard])

  return (
    <main className="min-h-svh overflow-hidden bg-[radial-gradient(circle_at_50%_20%,rgba(22,101,52,0.72),rgba(5,46,22,0.96)_44%,#030712_100%)] text-white">
      <div className="mx-auto grid min-h-svh max-w-6xl items-center gap-10 px-5 py-8 md:grid-cols-[1fr_24rem] md:px-8">
        <section className="max-w-3xl">
          <div className="mb-6 inline-flex rounded-full border border-amber-200/30 bg-amber-100/10 px-2 py-1 text-xs text-amber-100">
            Mahjong table game
          </div>
          <h1 className="max-w-3xl text-4xl font-black tracking-normal text-balance text-white md:text-5xl">
            Hand Betting Game
          </h1>
          <p className="mt-5 max-w-2xl text-md leading-8 text-emerald-50/75">
            Read the current five-tile hand, bet higher or lower, and manage
            the pressure as honor tiles climb toward ten or fall toward zero.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              className="cursor-pointer inline-flex h-14 items-center justify-center gap-2 rounded-md bg-amber-300 px-6 text-base font-bold text-emerald-950 shadow-xl shadow-black/25 transition hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
              onClick={onStart}
              type="button"
            >
              <Play className="h-5 w-5" aria-hidden="true" />
              New Game
            </button>
            <p className="text-sm text-emerald-50/60">
              Correct bets score 10. Ties push. Third pile exhaustion ends the
              table.
            </p>
          </div>

          <div className="mt-10 grid gap-3 text-sm text-emerald-50/72 sm:grid-cols-3">
            <div className="rounded border border-white/10 bg-black/15 p-4">
              <span className="block font-semibold text-amber-100">
                1. Read
              </span>
              Compare the current hand total against the table tempo.
            </div>
            <div className="rounded border border-white/10 bg-black/15 p-4">
              <span className="block font-semibold text-amber-100">
                2. Bet
              </span>
              Choose whether the next five tiles land higher or lower.
            </div>
            <div className="rounded border border-white/10 bg-black/15 p-4">
              <span className="block font-semibold text-amber-100">
                3. Scale
              </span>
              Winning raises honors by one; losing drops them by one.
            </div>
          </div>
        </section>

        <aside className="flex justify-center md:justify-end">
          <Leaderboard entries={entries} />
        </aside>
      </div>
    </main>
  )
}
