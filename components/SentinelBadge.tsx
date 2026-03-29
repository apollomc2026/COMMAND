'use client';

interface SentinelBadgeProps {
  mode: 'sentinel' | 'audit';
}

export function SentinelBadge({ mode }: SentinelBadgeProps) {
  if (mode === 'sentinel') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        SENTINEL
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-950 dark:text-blue-400 dark:border-blue-800">
      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
      AUDIT
    </span>
  );
}
