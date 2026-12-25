// Sample dummy data for the cybersecurity dashboard

export interface Alert {
  id: string;
  timestamp: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  type: string;
  source_ip: string;
  destination_ip: string;
  protocol: string;
  message: string;
  status: 'new' | 'investigating' | 'resolved';
}

export interface SuspiciousIP {
  ip: string;
  country: string;
  threat_level: 'critical' | 'high' | 'medium' | 'low';
  attack_count: number;
  last_seen: string;
  status: 'blocked' | 'monitoring' | 'whitelisted';
}

export interface SnortLog {
  id: string;
  timestamp: string;
  sid: string;
  priority: number;
  classification: string;
  source: string;
  destination: string;
  protocol: string;
}

export interface TrafficData {
  time: string;
  incoming: number;
  outgoing: number;
  threats: number;
}

export interface PacketData {
  id: string;
  timestamp: string;
  source_ip: string;
  destination_ip: string;
  protocol: string;
  length: number;
  info: string;
  flags: string[];
}

export const alerts: Alert[] = [
  {
    id: 'ALT-001',
    timestamp: '2024-01-15 14:32:45',
    severity: 'critical',
    type: 'SQL Injection',
    source_ip: '192.168.1.105',
    destination_ip: '10.0.0.50',
    protocol: 'TCP',
    message: 'Potential SQL injection attempt detected in HTTP POST request',
    status: 'new'
  },
  {
    id: 'ALT-002',
    timestamp: '2024-01-15 14:30:12',
    severity: 'high',
    type: 'Port Scan',
    source_ip: '45.33.32.156',
    destination_ip: '10.0.0.1',
    protocol: 'TCP',
    message: 'Sequential port scanning activity detected from external IP',
    status: 'investigating'
  },
  {
    id: 'ALT-003',
    timestamp: '2024-01-15 14:28:33',
    severity: 'medium',
    type: 'Brute Force',
    source_ip: '203.0.113.50',
    destination_ip: '10.0.0.22',
    protocol: 'SSH',
    message: 'Multiple failed SSH login attempts detected',
    status: 'investigating'
  },
  {
    id: 'ALT-004',
    timestamp: '2024-01-15 14:25:18',
    severity: 'critical',
    type: 'Malware C2',
    source_ip: '10.0.0.45',
    destination_ip: '185.220.101.34',
    protocol: 'HTTPS',
    message: 'Outbound connection to known malware C2 server detected',
    status: 'new'
  },
  {
    id: 'ALT-005',
    timestamp: '2024-01-15 14:22:05',
    severity: 'low',
    type: 'Policy Violation',
    source_ip: '10.0.0.78',
    destination_ip: '8.8.8.8',
    protocol: 'DNS',
    message: 'DNS query to unauthorized external DNS server',
    status: 'resolved'
  },
  {
    id: 'ALT-006',
    timestamp: '2024-01-15 14:18:42',
    severity: 'high',
    type: 'DDoS Attack',
    source_ip: 'Multiple',
    destination_ip: '10.0.0.100',
    protocol: 'UDP',
    message: 'Volumetric DDoS attack targeting web server',
    status: 'investigating'
  },
  {
    id: 'ALT-007',
    timestamp: '2024-01-15 14:15:30',
    severity: 'medium',
    type: 'XSS Attempt',
    source_ip: '172.16.0.55',
    destination_ip: '10.0.0.50',
    protocol: 'HTTP',
    message: 'Cross-site scripting attempt in form submission',
    status: 'resolved'
  },
  {
    id: 'ALT-008',
    timestamp: '2024-01-15 14:12:15',
    severity: 'critical',
    type: 'Data Exfiltration',
    source_ip: '10.0.0.33',
    destination_ip: '91.121.87.18',
    protocol: 'FTP',
    message: 'Large data transfer to suspicious external server',
    status: 'new'
  }
];

export const suspiciousIPs: SuspiciousIP[] = [
  { ip: '45.33.32.156', country: 'Russia', threat_level: 'critical', attack_count: 847, last_seen: '2 min ago', status: 'blocked' },
  { ip: '185.220.101.34', country: 'China', threat_level: 'critical', attack_count: 1203, last_seen: '5 min ago', status: 'blocked' },
  { ip: '203.0.113.50', country: 'North Korea', threat_level: 'high', attack_count: 456, last_seen: '8 min ago', status: 'blocked' },
  { ip: '91.121.87.18', country: 'Iran', threat_level: 'high', attack_count: 289, last_seen: '12 min ago', status: 'monitoring' },
  { ip: '198.51.100.23', country: 'Ukraine', threat_level: 'medium', attack_count: 134, last_seen: '18 min ago', status: 'monitoring' },
  { ip: '172.217.14.206', country: 'USA', threat_level: 'low', attack_count: 12, last_seen: '1 hour ago', status: 'whitelisted' },
];

export const snortLogs: SnortLog[] = [
  { id: 'SNT-001', timestamp: '14:32:45', sid: '1:2100498', priority: 1, classification: 'Attempted Administrator Privilege Gain', source: '192.168.1.105:45234', destination: '10.0.0.50:443', protocol: 'TCP' },
  { id: 'SNT-002', timestamp: '14:30:12', sid: '1:469', priority: 2, classification: 'Detection of a Network Scan', source: '45.33.32.156:0', destination: '10.0.0.1:*', protocol: 'TCP' },
  { id: 'SNT-003', timestamp: '14:28:33', sid: '1:2001219', priority: 2, classification: 'Attempted User Privilege Gain', source: '203.0.113.50:52341', destination: '10.0.0.22:22', protocol: 'TCP' },
  { id: 'SNT-004', timestamp: '14:25:18', sid: '1:2404000', priority: 1, classification: 'A Network Trojan was Detected', source: '10.0.0.45:49152', destination: '185.220.101.34:443', protocol: 'TCP' },
  { id: 'SNT-005', timestamp: '14:22:05', sid: '1:254', priority: 3, classification: 'Potentially Bad Traffic', source: '10.0.0.78:53241', destination: '8.8.8.8:53', protocol: 'UDP' },
  { id: 'SNT-006', timestamp: '14:18:42', sid: '1:2100369', priority: 1, classification: 'Attempted Denial of Service', source: 'Multiple', destination: '10.0.0.100:80', protocol: 'UDP' },
  { id: 'SNT-007', timestamp: '14:15:30', sid: '1:2009714', priority: 2, classification: 'Web Application Attack', source: '172.16.0.55:45123', destination: '10.0.0.50:80', protocol: 'TCP' },
  { id: 'SNT-008', timestamp: '14:12:15', sid: '1:2100366', priority: 1, classification: 'Potentially Bad Traffic', source: '10.0.0.33:21345', destination: '91.121.87.18:21', protocol: 'TCP' },
];

export const trafficData: TrafficData[] = [
  { time: '14:00', incoming: 1250, outgoing: 890, threats: 2 },
  { time: '14:05', incoming: 1450, outgoing: 920, threats: 5 },
  { time: '14:10', incoming: 1380, outgoing: 1050, threats: 3 },
  { time: '14:15', incoming: 1820, outgoing: 1200, threats: 8 },
  { time: '14:20', incoming: 2100, outgoing: 1150, threats: 12 },
  { time: '14:25', incoming: 2450, outgoing: 1380, threats: 15 },
  { time: '14:30', incoming: 2800, outgoing: 1420, threats: 18 },
  { time: '14:35', incoming: 2650, outgoing: 1550, threats: 14 },
];

export const packetData: PacketData[] = [
  { id: 'PKT-001', timestamp: '14:32:45.123', source_ip: '192.168.1.105', destination_ip: '10.0.0.50', protocol: 'TCP', length: 1420, info: 'HTTP POST /api/login', flags: ['SYN', 'ACK'] },
  { id: 'PKT-002', timestamp: '14:32:45.125', source_ip: '10.0.0.50', destination_ip: '192.168.1.105', protocol: 'TCP', length: 64, info: 'ACK', flags: ['ACK'] },
  { id: 'PKT-003', timestamp: '14:32:45.130', source_ip: '45.33.32.156', destination_ip: '10.0.0.1', protocol: 'TCP', length: 60, info: 'SYN to port 22', flags: ['SYN'] },
  { id: 'PKT-004', timestamp: '14:32:45.135', source_ip: '45.33.32.156', destination_ip: '10.0.0.1', protocol: 'TCP', length: 60, info: 'SYN to port 23', flags: ['SYN'] },
  { id: 'PKT-005', timestamp: '14:32:45.140', source_ip: '10.0.0.45', destination_ip: '185.220.101.34', protocol: 'HTTPS', length: 2048, info: 'TLS Application Data', flags: ['PSH', 'ACK'] },
  { id: 'PKT-006', timestamp: '14:32:45.145', source_ip: '203.0.113.50', destination_ip: '10.0.0.22', protocol: 'SSH', length: 128, info: 'SSH-2.0 Protocol', flags: ['PSH'] },
  { id: 'PKT-007', timestamp: '14:32:45.150', source_ip: '10.0.0.78', destination_ip: '8.8.8.8', protocol: 'DNS', length: 72, info: 'Standard query A example.com', flags: [] },
  { id: 'PKT-008', timestamp: '14:32:45.155', source_ip: '172.16.0.55', destination_ip: '10.0.0.50', protocol: 'HTTP', length: 856, info: 'GET /search?q=<script>', flags: ['PSH', 'ACK'] },
];

export const systemStatus = {
  snort: { status: 'running', uptime: '15 days 4 hours', rules: 32456, alerts_today: 127 },
  wireshark: { status: 'capturing', interface: 'eth0', packets_captured: 1847293, capture_rate: '2.4 Gbps' },
  firewall: { status: 'active', rules_applied: 847, blocked_today: 2341 },
  ids: { status: 'monitoring', sensors: 12, coverage: '98.5%' }
};

export const recentActivity = [
  { time: '14:32:45', action: 'Alert Generated', details: 'SQL Injection attempt blocked', type: 'alert' },
  { time: '14:30:12', action: 'IP Blocked', details: '45.33.32.156 added to blocklist', type: 'block' },
  { time: '14:28:33', action: 'Rule Updated', details: 'Snort rule 1:2001219 modified', type: 'config' },
  { time: '14:25:18', action: 'Threat Detected', details: 'Malware C2 communication identified', type: 'threat' },
  { time: '14:22:05', action: 'Policy Violation', details: 'Unauthorized DNS query logged', type: 'warning' },
  { time: '14:18:42', action: 'DDoS Mitigation', details: 'Rate limiting enabled on 10.0.0.100', type: 'defense' },
];

export const dashboardStats = {
  totalPackets: 1847293,
  attacksDetected: 127,
  threatsBlocked: 2341,
  activeConnections: 1456
};
