import { supabaseAdmin } from '@/lib/supabase';
import { FleetGrid }    from '@/components/FleetGrid';
import { StatCard }     from '@/components/StatCard';
import { IncidentFeed } from '@/components/IncidentFeed';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const [devicesRes, incidentsRes] = await Promise.all([
    supabaseAdmin.from('devices').select('*').order('last_heartbeat', { ascending: false }),
    supabaseAdmin.from('audit_log')
      .select('*')
      .in('event_type', ['SENTINEL_INCIDENT_T1', 'SENTINEL_INCIDENT_T2', 'ACTION_REJECTED'])
      .order('ts', { ascending: false })
      .limit(50),
  ]);

  const devices   = devicesRes.data  || [];
  const incidents = incidentsRes.data || [];

  const stats = {
    total:       devices.length,
    online:      devices.filter((d: Record<string, unknown>) => d.online_status === 'ONLINE').length,
    incidents:   incidents.length,
    blocked:     incidents.filter((i: Record<string, unknown>) => !i.allowed).length,
    tpmVerified: devices.filter((d: Record<string, unknown>) => d.attestation_strength === 'hardware').length,
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Command Center</h1>
          <p className="text-sm text-slate-500 mt-1">Hardware-Anchored AI Oversight &mdash; Fleet View</p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider font-mono">SENTINEL</span>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4">
        <StatCard label="Total Machines"  value={stats.total}       color="blue" />
        <StatCard label="Online Now"      value={stats.online}      color="green" pulse />
        <StatCard label="Incidents Today" value={stats.incidents}   color="amber" />
        <StatCard label="Threats Blocked" value={stats.blocked}     color="red" />
        <StatCard label="TPM Verified"    value={stats.tpmVerified} color="purple" />
      </div>

      <FleetGrid devices={devices} />

      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Recent Incidents</h2>
        <IncidentFeed incidents={incidents} devices={devices} />
      </div>
    </div>
  );
}
