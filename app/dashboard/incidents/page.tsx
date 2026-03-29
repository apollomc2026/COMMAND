import { supabaseAdmin } from '@/lib/supabase';
import { IncidentFeed }  from '@/components/IncidentFeed';

export const dynamic = 'force-dynamic';

export default async function IncidentsPage() {
  const [incidentsRes, devicesRes] = await Promise.all([
    supabaseAdmin.from('audit_log')
      .select('*')
      .in('event_type', ['SENTINEL_INCIDENT_T1', 'SENTINEL_INCIDENT_T2', 'ACTION_REJECTED', 'ACTION_ALLOWED'])
      .order('ts', { ascending: false })
      .limit(200),
    supabaseAdmin.from('devices').select('*'),
  ]);

  const incidents = incidentsRes.data || [];
  const devices   = devicesRes.data   || [];

  const tier1Count = incidents.filter((i: Record<string, unknown>) => i.event_type === 'SENTINEL_INCIDENT_T1').length;
  const tier2Count = incidents.filter((i: Record<string, unknown>) => i.event_type === 'SENTINEL_INCIDENT_T2').length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Incident Center</h1>
          <p className="text-sm text-slate-500 mt-1">Global incident feed across all machines</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs font-mono">
            <span className="text-red-600 font-bold">{tier1Count} CRITICAL</span>
            <span className="text-slate-300 mx-2">|</span>
            <span className="text-amber-600 font-bold">{tier2Count} WARNING</span>
          </div>
        </div>
      </div>

      <IncidentFeed incidents={incidents} devices={devices} />
    </div>
  );
}
