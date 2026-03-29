'use client';
import { Machine } from '@/lib/types';
import { AttestationBadge } from './AttestationBadge';

export function FleetGrid({ devices }: { devices: Machine[] }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
        Fleet &mdash; {devices.length} Machines
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {devices.map(device => (
          <div key={device.id}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5 hover:border-blue-300 transition-colors cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="font-semibold text-slate-900 dark:text-white text-sm">
                  {device.friendly_name}
                </div>
                <div className="font-mono text-xs text-slate-400 mt-0.5">
                  {device.hardware_fingerprint?.slice(0, 18)}...
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full font-mono
                  ${device.online_status === 'ONLINE'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-slate-100 text-slate-500 border border-slate-200'}`}>
                  {device.online_status === 'ONLINE' ? '● ONLINE' : '○ OFFLINE'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <AttestationBadge strength={device.attestation_strength} method={device.attestation_method} />
              <span className="text-xs text-slate-400 font-mono">{device.os_platform}</span>
              <span className="text-xs text-slate-400 font-mono">v{device.agent_version}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
