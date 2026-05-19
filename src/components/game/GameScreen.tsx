import { LogOut } from 'lucide-react'
import { BetControls } from './BetControls'
import { GameOverDialog } from './GameOverDialog'
import { HandDisplay } from './HandDisplay'
import { HistoryPanel } from './HistoryPanel'
import { PileStats } from './PileStats'
import { useGameStore } from '../../stores/game-store'

export function GameScreen() {
  const game = useGameStore((state) => state.game)
  const lastRound = useGameStore((state) => state.lastRound)
  const placeBet = useGameStore((state) => state.placeBet)
  const startGame = useGameStore((state) => state.startGame)
  const returnToLanding = useGameStore((state) => state.returnToLanding)

  return (
    <main className="min-h-svh bg-[radial-gradient(circle_at_50%_25%,rgba(21,128,61,0.72),#052e16_48%,#020617_100%)] px-4 py-4 text-white md:px-6">
      <div className="mx-auto flex min-h-[calc(100svh-2rem)] max-w-7xl flex-col gap-4">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-white/10 bg-black/20 px-4 py-3 shadow-xl shadow-black/20">
          <button
            className="inline-flex h-10 items-center gap-2 rounded border border-white/15 bg-white/10 px-3 text-sm font-bold text-white transition hover:bg-white/15"
            onClick={returnToLanding}
            type="button"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Exit
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <Metric label="Score" value={game.score} />
            <Metric label="Streak" value={game.streak} />
            <Metric label="Total" value={game.currentHand?.total ?? 0} />
          </div>
        </header>

        <div className="grid flex-1 gap-4 xl:grid-cols-[1fr_22rem]">
          <section className="flex flex-col justify-center gap-7 rounded-md border border-white/10 bg-[linear-gradient(120deg,rgba(4,120,87,0.32),rgba(6,78,59,0.7))] p-4 shadow-2xl shadow-black/25 md:p-8">
            <HandDisplay
              hand={game.currentHand}
              outcome={lastRound?.outcome}
            />
            <BetControls
              disabled={game.status !== 'playing'}
              onBet={placeBet}
            />
          </section>

          <aside className="grid content-start gap-4">
            <PileStats
              discardPileCount={game.discardPile.length}
              drawPileCount={game.drawPile.length}
              reshuffleCount={game.reshuffleCount}
            />
            <HistoryPanel history={game.history} />
          </aside>
        </div>
      </div>

      <GameOverDialog
        game={game}
        onPlayAgain={startGame}
        onReturn={returnToLanding}
      />
    </main>
  )
}

type MetricProps = {
  label: string
  value: number
}

function Metric({ label, value }: MetricProps) {
  return (
    <div className="rounded border border-white/10 bg-black/20 px-3 py-2 text-right">
      <span className="block text-xs uppercase tracking-widest text-emerald-50/50">
        {label}
      </span>
      <span className="font-mono text-xl font-black text-white">{value}</span>
    </div>
  )
}
