import { ArrowDown, ArrowUp } from "lucide-react";
import type { BetDirection } from "../../game/types";

type BetControlsProps = {
  disabled: boolean;
  onBet: (bet: BetDirection) => void;
};

export function BetControls({ disabled, onBet }: BetControlsProps) {
  return (
    <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-3">
      <button
        className="inline-flex h-14 items-center justify-center gap-2 rounded-md bg-emerald-300 text-base font-black text-emerald-950 shadow-xl shadow-black/25 transition hover:bg-emerald-200 disabled:cursor-not-allowed disabled:opacity-45"
        disabled={disabled}
        onClick={() => onBet("higher")}
        type="button"
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
        Bet Higher
      </button>
      <button
        className="inline-flex h-14 items-center justify-center gap-2 rounded-md bg-red-300 text-base font-black text-red-950 shadow-xl shadow-black/25 transition hover:bg-red-200 disabled:cursor-not-allowed disabled:opacity-45"
        disabled={disabled}
        onClick={() => onBet("lower")}
        type="button"
      >
        <ArrowDown className="h-5 w-5" aria-hidden="true" />
        Bet Lower
      </button>
    </div>
  );
}
