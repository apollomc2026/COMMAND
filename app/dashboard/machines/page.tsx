import { supabaseAdmin } from '@/lib/supabase';
import { MachineCard }   from '@/components/MachineCard';
import type { Machine }  from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function MachinesPage() {
  const { data: devices } = await supabaseAdmin
    .from('devices')
    .select('*')
    .order('last_heartbeat', { ascending: false });

  const machines = (devices || []) as unknown as Machine[];
  const online   = machines.filter(d => d.online_status === 'ONLINE').length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">All Machines</h1>
          <p className="text-sm text-slate-500 mt-1">
            {machines.length} registered &mdash; {online} online
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {machines.map(device => (
          <MachineCard key={device.id} device={device} />
        ))}
      </div>

      {machines.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          <p className="text-lg font-semibold mb-1">No machines registered</p>
          <p className="text-sm">Install the HABI agent to start monitoring your fleet.</p>
        </div>
      )}
    </div>
  );
}
