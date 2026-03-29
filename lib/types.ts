export interface Machine {
  id:                   string;
  friendly_name:        string;
  hardware_fingerprint: string;
  attestation_method:   string;
  attestation_strength: 'hardware' | 'software' | 'mac';
  online_status:        'ONLINE' | 'OFFLINE';
  last_heartbeat:       string;
  owner_id:             string;
  os_platform:          string;
  agent_version:        string;
  mcp_configured:       boolean;
}

export interface Incident {
  id:               number;
  ts:               string;
  device_id:        string;
  owner_id:         string;
  event_type:       string;
  operation:        string;
  allowed:          boolean;
  hardware_id:      string;
  hw_signature:     string;
  geo_country:      string | null;
  geo_city:         string | null;
  network_ip:       string | null;
  incident_tier:    string | null;
  incident_pattern: string | null;
  context_window:   unknown;
  metadata:         Record<string, unknown>;
  rejection_reason: string | null;
}

export interface FleetStats {
  total:    number;
  online:   number;
  incidents: number;
  blocked:  number;
  tpmVerified: number;
}
