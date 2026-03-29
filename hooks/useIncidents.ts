'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import type { Incident } from '@/lib/types';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export function useIncidents(limit = 100) {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIncidents = async () => {
      const { data } = await supabase
        .from('audit_log')
        .select('*')
        .in('event_type', ['SENTINEL_INCIDENT_T1', 'SENTINEL_INCIDENT_T2', 'ACTION_REJECTED'])
        .order('ts', { ascending: false })
        .limit(limit);
      setIncidents((data || []) as Incident[]);
      setLoading(false);
    };

    fetchIncidents();

    // Real-time subscription for new incidents
    const channel = supabase
      .channel('incident-feed')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'audit_log' }, (payload) => {
        const evt = payload.new as Incident;
        if (['SENTINEL_INCIDENT_T1', 'SENTINEL_INCIDENT_T2', 'ACTION_REJECTED'].includes(evt.event_type)) {
          setIncidents(prev => [evt, ...prev].slice(0, limit));
        }
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [limit]);

  return { incidents, loading };
}
