'use client';
import { Incident, Machine } from '@/lib/types';

interface IncidentDetailProps {
  incident: Incident;
  device?: Machine;
  onClose: () => void;
}

export function IncidentDetail({ incident, device, onClose }: IncidentDetailProps) {
  const isTier1 = incident.event_type === 'SENTINEL_INCIDENT_T1';
  const metadata = incident.metadata || {};

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full
                ${isTier1
                  ? 'bg-red-50 text-red-700 border border-red-200'
                  : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                {isTier1 ? 'TIER 1 — CRITICAL' : incident.event_type === 'SENTINEL_INCIDENT_T2' ? 'TIER 2 — WARNING' : 'EVENT'}
              </span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full
                ${incident.allowed
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-red-50 text-red-700 border border-red-200'}`}>
                {incident.allowed ? 'ALLOWED' : 'BLOCKED'}
              </span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Incident #{incident.id}
            </h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl font-bold">
            &times;
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Timestamp" value={new Date(incident.ts).toLocaleString()} />
            <Field label="Machine" value={device?.friendly_name || incident.device_id} />
            <Field label="Hardware ID" value={incident.hardware_id?.slice(0, 24) + '...'} mono />
            <Field label="HW Signature" value={incident.hw_signature?.slice(0, 24) + '...'} mono />
            <Field label="Location" value={
              incident.geo_country
                ? `${incident.geo_city || ''} ${incident.geo_country}`
                : 'Unknown'
            } />
            <Field label="Network IP" value={incident.network_ip || 'N/A'} mono />
          </div>

          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Operation</div>
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 font-mono text-sm text-slate-700 dark:text-slate-300">
              {incident.operation}
            </div>
          </div>

          {incident.incident_pattern && (
            <div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Matched Pattern</div>
              <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg p-3 font-mono text-sm text-red-700 dark:text-red-300">
                {incident.incident_pattern}
              </div>
            </div>
          )}

          {incident.rejection_reason && (
            <div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Rejection Reason</div>
              <div className="text-sm text-slate-700 dark:text-slate-300">{incident.rejection_reason}</div>
            </div>
          )}

          {Object.keys(metadata).length > 0 && (
            <div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Metadata</div>
              <pre className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 font-mono text-xs text-slate-600 dark:text-slate-400 overflow-x-auto">
                {JSON.stringify(metadata, null, 2)}
              </pre>
            </div>
          )}

          {incident.context_window != null && (
            <div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Context Window (5-min buffer)</div>
              <pre className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 font-mono text-xs text-slate-600 dark:text-slate-400 overflow-x-auto max-h-48">
                {JSON.stringify(incident.context_window, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">{label}</div>
      <div className={`text-sm text-slate-700 dark:text-slate-300 ${mono ? 'font-mono' : ''}`}>{value}</div>
    </div>
  );
}
