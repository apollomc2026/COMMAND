'use client';
import Link from 'next/link';
import { Machine } from '@/lib/types';
import { AttestationBadge } from './AttestationBadge';
import { timeAgo } from '@/lib/utils';

export function MachineCard({ device }: { device: Machine }) {
  return (
    <Link href={`/dashboard/machines/${device.id}`}>
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5 hover:border-blue-300 dark:hover:border-blue-600 transition-colors cursor-pointer">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="font-semibold text-slate-900 dark:text-white text-sm">
              {device.friendly_name}
            </div>
            <div className="font-mono text-xs text-slate-400 mt-0.5">
              {device.hardware_fingerprint?.slice(0, 18)}...
            </div>
          </div>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full font-mono
            ${device.online_status === 'ONLINE'
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              : 'bg-slate-100 text-slate-500 border border-slate-200'}`}>
            {device.online_status === 'ONLINE' ? '● ONLINE' : '○ OFFLINE'}
          </span>
        </div>
        <div className="flex items-center gap-2 flex-wrap mb-3">
          <AttestationBadge strength={device.attestation_strength} method={device.attestation_method} />
          <span className="text-xs text-slate-400 font-mono">{device.os_platform}</span>
          <span className="text-xs text-slate-400 font-mono">v{device.agent_version}</span>
        </div>
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Last seen: {timeAgo(device.last_heartbeat)}</span>
          <span>{device.mcp_configured ? 'MCP ✓' : 'MCP ✗'}</span>
        </div>
      </div>
    </Link>
  );
}
