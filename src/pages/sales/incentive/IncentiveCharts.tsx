// ─── Donut Chart for Config Split ─────────────────────────────────────────────
export const DonutChart = ({ data }: { data: { label: string; value: number; color: string }[] }) => {
  const total = data.reduce((s, d) => s + d.value, 0);
  let offset = 0;
  const r = 54;
  const circ = 2 * Math.PI * r;
  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
        {data.map((d, i) => {
          const pct = d.value / total;
          const dash = pct * circ;
          const gap = circ - dash;
          const rot = (offset / total) * 360;
          offset += d.value;
          return (
            <circle
              key={i}
              cx="70"
              cy="70"
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth="20"
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={- (rot * circ / 360)}
            />
          );
        })}
      </svg>
    </div>
  );
};

// ─── Horizontal Bar Component ────────────────────────────────────────────────
export const HBar = ({ label, value, max, color }: { label: string; value: number; max: number; color: string }) => (
  <div className="flex items-center gap-3 text-[11px]">
    <span className="w-16 text-gray-500 font-medium text-right shrink-0">{label}</span>
    <div className="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden">
      <div
        className="h-2.5 rounded-full transition-all duration-500"
        style={{ width: `${(value / max) * 100}%`, background: color }}
      />
    </div>
    <span className="w-5 text-gray-700 font-bold text-right shrink-0">{value}</span>
  </div>
);
