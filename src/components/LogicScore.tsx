interface LogicScoreProps {
  durability: number; // 1-10
  softness: number;   // 1-10
  printability: number; // 1-10
}

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-gray-400">{label}</span>
        <span className="font-semibold" style={{ color }}>{value}/10</span>
      </div>
      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${value * 10}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export default function LogicScore({ durability, softness, printability }: LogicScoreProps) {
  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Logic Score</h3>
      <div className="space-y-4">
        <ScoreBar label="Durability" value={durability} color="#00D4AA" />
        <ScoreBar label="Softness" value={softness} color="#FF6B35" />
        <ScoreBar label="Printability" value={printability} color="#8B5CF6" />
      </div>
    </div>
  );
}
