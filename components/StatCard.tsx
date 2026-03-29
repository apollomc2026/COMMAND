interface StatCardProps {
  label: string;
  value: number;
  color: 'blue' | 'green' | 'amber' | 'red' | 'purple';
  pulse?: boolean;
}

const colorMap = {
  blue:   'text-blue-600',
  green:  'text-emerald-600',
  amber:  'text-amber-600',
  red:    'text-red-600',
  purple: 'text-purple-600',
};

export function StatCard({ label, value, color, pulse }: StatCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5">
      <div className={`text-4xl font-mono font-semibold tracking-tight ${colorMap[color]}`}>
        {value}
      </div>
      <div className="flex items-center gap-1.5 mt-1">
        {pulse && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />}
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">{label}</div>
      </div>
    </div>
  );
}
