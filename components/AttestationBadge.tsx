'use client';

interface AttestationBadgeProps {
  strength: 'hardware' | 'software' | 'mac';
  method: string;
}

const strengthConfig = {
  hardware: {
    label: 'TPM',
    bg: 'bg-emerald-50 dark:bg-emerald-950',
    text: 'text-emerald-700 dark:text-emerald-400',
    border: 'border-emerald-200 dark:border-emerald-800',
  },
  software: {
    label: 'SW',
    bg: 'bg-blue-50 dark:bg-blue-950',
    text: 'text-blue-700 dark:text-blue-400',
    border: 'border-blue-200 dark:border-blue-800',
  },
  mac: {
    label: 'MAC',
    bg: 'bg-amber-50 dark:bg-amber-950',
    text: 'text-amber-700 dark:text-amber-400',
    border: 'border-amber-200 dark:border-amber-800',
  },
};

export function AttestationBadge({ strength, method }: AttestationBadgeProps) {
  const config = strengthConfig[strength] || strengthConfig.mac;
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-mono font-bold px-2 py-0.5 rounded-full border ${config.bg} ${config.text} ${config.border}`}
      title={method}
    >
      {config.label}
    </span>
  );
}
