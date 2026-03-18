export interface ThreatAlert {
  id: string;
  type: 'MALWARE' | 'DDOS' | 'PHISHING' | 'INTRUSION';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  location: string;
  timestamp: string;
  status: 'DETECTED' | 'MITIGATED' | 'ANALYZING';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}
