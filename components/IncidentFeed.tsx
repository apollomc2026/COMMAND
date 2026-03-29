'use client';
import { useState } from 'react';
import { Incident, Machine } from '@/lib/types';
import { IncidentDetail } from './IncidentDetail';
import { timeAgo } from '@/lib/utils';

interface IncidentFeedProps {
  incidents: Incident[];
  devices: Machine[];
}

export function IncidentFeed({ incidents, devices }: IncidentFeedProps) {
  const [selected, setSelected] = useState<Incident | null>(null);
  const [tierFilter, setTierFilter] = useState<string>('all');

  const deviceMap = new Map(devices.map(d => [d.id, d]));

  const filtered = tierFilter === 'all'
    ? incidents
    : incidents.filter(i => {
        if (tierFilter === 'T1') return i.event_type === 'SENTINEL_INCIDENT_T1';
        if (tierFilter === 'T2') return i.event_type === 'SENTINEL_INCIDENT_T2';
        if (tierFilter === 'blocked') return !i.allowed;
        return true;
      });

  return (
    <>
      <div className="flex items-center gap-2 mb-4">
        {['all', 'T1', 'T2', 'blocked'].map(f => (
          <button
            key={f}
            onClick={() => setTierFilter(f)}
            className={`text-xs font-mono font-bold px-3 py-1.5 rounded-lg border transition-colors
              ${tierFilter === f
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'}`}
          >
            {f === 'all' ? 'ALL' : f === 'T1' ? 'TIER 1' : f === 'T2' ? 'TIER 2' : 'BLOCKED'}
          </button>
        ))}
        <span className="text-xs text-slate-400 ml-2">{filtered.length} incidents</span>
      </div>

      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700">
              <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Time</th>
              <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Tier</th>
              <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Machine</th>
              <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Operation</th>
              <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Geo</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(incident => {
              const device = deviceMap.get(incident.device_id);
              const isTier1 = incident.event_type === 'SENTINEL_INCIDENT_T1';
              const isTier2 = incident.event_type === 'SENTINEL_INCIDENT_T2';

              return (
                <tr
                  key={incident.id}
                  onClick={() => setSelected(incident)}
                  className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">
                    {timeAgo(incident.ts)}
                  </td>
                  <td className="px-4 py-3">
                    {isTier1 && (
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200 animate-pulse">
                        CRITICAL
                      </span>
                    )}
                    {isTier2 && (
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                        WARNING
                      </span>
                    )}
                    {!isTier1 && !isTier2 && (
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                        EVENT
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {device?.friendly_name || incident.device_id?.slice(0, 12)}
                  </td>
                  <td className="px-4 py-3 text-xs font-mono text-slate-600 dark:text-slate-400 max-w-xs truncate">
                    {incident.operation}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full
                      ${incident.allowed
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-red-50 text-red-700 border border-red-200'}`}>
                      {incident.allowed ? 'ALLOWED' : 'BLOCKED'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {incident.geo_country || '--'}
                    {incident.geo_city ? `, ${incident.geo_city}` : ''}
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-sm text-slate-400">
                  No incidents match the current filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <IncidentDetail incident={selected} device={deviceMap.get(selected.device_id)} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
