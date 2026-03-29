import { supabaseAdmin } from '@/lib/supabase';
import { AttestationBadge } from '@/components/AttestationBadge';
import { IncidentFeed } from '@/components/IncidentFeed';

export const dynamic = 'force-dynamic';

export default async function MachineDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [deviceRes, incidentsRes] = await Promise.all([
    supabaseAdmin.from('devices').select('*').eq('id', id).single(),
    supabaseAdmin.from('audit_log')
      .select('*')
      .eq('device_id', id)
      .order('ts', { ascending: false })
      .limit(50),
  ]);

  const device    = deviceRes.data;
  const incidents = incidentsRes.data || [];

  if (!device) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Machine Not Found</h1>
        <p className="text-sm text-slate-500 mt-1">Device ID: {id}</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{device.friendly_name}</h1>
          <p className="font-mono text-xs text-slate-400 mt-1">{device.hardware_fingerprint}</p>
        </div>
        <span className={`text-xs font-bold px-3 py-1 rounded-full font-mono
          ${device.online_status === 'ONLINE'
            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            : 'bg-slate-100 text-slate-500 border border-slate-200'}`}>
          {device.online_status === 'ONLINE' ? '● ONLINE' : '○ OFFLINE'}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <DetailCard label="Attestation">
          <AttestationBadge strength={device.attestation_strength} method={device.attestation_method} />
        </DetailCard>
        <DetailCard label="OS Platform">
          <span className="font-mono text-sm text-slate-700 dark:text-slate-300">{device.os_platform}</span>
        </DetailCard>
        <DetailCard label="Agent Version">
          <span className="font-mono text-sm text-slate-700 dark:text-slate-300">v{device.agent_version}</span>
        </DetailCard>
        <DetailCard label="MCP Configured">
          <span className={`text-sm font-bold ${device.mcp_configured ? 'text-emerald-600' : 'text-slate-400'}`}>
            {device.mcp_configured ? 'Yes' : 'No'}
          </span>
        </DetailCard>
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
          Machine Incidents ({incidents.length})
        </h2>
        <IncidentFeed incidents={incidents} devices={[device]} />
      </div>
    </div>
  );
}

function DetailCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{label}</div>
      {children}
    </div>
  );
}
