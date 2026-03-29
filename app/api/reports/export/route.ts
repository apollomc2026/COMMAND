import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import Papa from 'papaparse';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type   = searchParams.get('type') || 'incidents';
  const format = searchParams.get('format') || 'csv';
  const start  = searchParams.get('start');
  const end    = searchParams.get('end');

  let query = supabaseAdmin.from('audit_log').select('*');

  // Filter by report type
  if (type === 'soc2') {
    // All events for SOC 2
    query = query.order('ts', { ascending: false });
  } else if (type === 'hipaa') {
    // Access-related events
    query = query
      .in('event_type', ['ACTION_ALLOWED', 'ACTION_REJECTED', 'SENTINEL_INCIDENT_T1', 'SENTINEL_INCIDENT_T2'])
      .order('ts', { ascending: false });
  } else if (type === 'fedramp') {
    // Attestation + incidents
    query = query
      .in('event_type', ['SENTINEL_INCIDENT_T1', 'SENTINEL_INCIDENT_T2', 'ATTESTATION_CHECK'])
      .order('ts', { ascending: false });
  } else {
    // Incidents only
    query = query
      .in('event_type', ['SENTINEL_INCIDENT_T1', 'SENTINEL_INCIDENT_T2', 'ACTION_REJECTED'])
      .order('ts', { ascending: false });
  }

  // Date range filter
  if (start) query = query.gte('ts', start);
  if (end)   query = query.lte('ts', end);

  query = query.limit(5000);

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const rows = data || [];

  if (format === 'csv') {
    const csv = Papa.unparse(rows.map((r: Record<string, unknown>) => ({
      id:           r.id,
      timestamp:    r.ts,
      event_type:   r.event_type,
      device_id:    r.device_id,
      owner_id:     r.owner_id,
      hardware_id:  r.hardware_id,
      operation:    r.operation,
      allowed:      r.allowed,
      geo_country:  r.geo_country,
      geo_city:     r.geo_city,
      network_ip:   r.network_ip,
    })));

    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="habi-${type}-report.csv"`,
      },
    });
  }

  // For PDF — return JSON that the client can format with jsPDF
  return NextResponse.json({
    reportType: type,
    generatedAt: new Date().toISOString(),
    totalRecords: rows.length,
    records: rows.slice(0, 1000),
  });
}
