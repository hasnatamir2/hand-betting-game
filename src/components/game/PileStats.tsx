import { Archive, Layers3, RefreshCw } from "lucide-react";
import type { ReactElement } from "react";

type PileStatsProps = {
  drawPileCount: number;
  discardPileCount: number;
  reshuffleCount: number;
};

export function PileStats({
  drawPileCount,
  discardPileCount,
  reshuffleCount,
}: PileStatsProps) {
  return (
    <div className="grid grid-cols-3 gap-2 text-sm">
      <Stat icon={<Layers3 />} label="Draw" value={drawPileCount} />
      <Stat icon={<Archive />} label="Discard" value={discardPileCount} />
      <Stat icon={<RefreshCw />} label="Reshuffle" value={reshuffleCount} />
    </div>
  );
}

type StatProps = {
  icon: ReactElement;
  label: string;
  value: number;
};

function Stat({ icon, label, value }: StatProps) {
  return (
    <div className="rounded border border-white/10 bg-black/20 px-3 py-2">
      <div className="mb-1 flex items-center gap-1.5 text-emerald-50/55">
        {icon}
        <span>{label}</span>
      </div>
      <div className="font-mono text-xl font-bold text-white">{value}</div>
    </div>
  );
}
