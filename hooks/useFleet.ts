'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import type { Machine, FleetStats } from '@/lib/types';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export function useFleet() {
  const [devices, setDevices] = useState<Machine[]>([]);
  const [stats, setStats] = useState<FleetStats>({ total: 0, online: 0, incidents: 0, blocked: 0, tpmVerified: 0 });
  const [loading, setLoading] = useState(true);

  const computeStats = (d: Machine[]): FleetStats => ({
    total:       d.length,
    online:      d.filter(m => m.online_status === 'ONLINE').length,
    incidents:   0,
    blocked:     0,
    tpmVerified: d.filter(m => m.attestation_strength === 'hardware').length,
  });

  useEffect(() => {
    const fetchDevices = async () => {
      const { data } = await supabase
        .from('devices')
        .select('*')
        .order('last_heartbeat', { ascending: false });
      const d = (data || []) as Machine[];
      setDevices(d);
      setStats(computeStats(d));
      setLoading(false);
    };

    fetchDevices();

    // Real-time subscription
    const channel = supabase
      .channel('fleet-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'devices' }, () => {
        fetchDevices();
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  return { devices, stats, loading };
}
