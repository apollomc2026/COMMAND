'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import type { Machine } from '@/lib/types';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export function useMachines() {
  const [machines, setMachines] = useState<Machine[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from('devices')
        .select('*')
        .order('last_heartbeat', { ascending: false });
      setMachines((data || []) as Machine[]);
      setLoading(false);
    };

    fetch();

    const channel = supabase
      .channel('machines-list')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'devices' }, () => {
        fetch();
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  return { machines, loading };
}
