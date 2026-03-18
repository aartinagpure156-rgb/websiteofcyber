import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Globe, Activity } from 'lucide-react';
import { ThreatAlert } from '../types';

const MOCK_LOCATIONS = ['London, UK', 'New York, US', 'Tokyo, JP', 'Berlin, DE', 'Singapore, SG', 'Sydney, AU'];
const TYPES: ThreatAlert['type'][] = ['MALWARE', 'DDOS', 'PHISHING', 'INTRUSION'];
const SEVERITIES: ThreatAlert['severity'][] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

export default function ThreatAlertSystem() {
  const [alerts, setAlerts] = useState<ThreatAlert[]>([]);

  useEffect(() => {
    const generateAlert = () => {
      const newAlert: ThreatAlert = {
        id: Math.random().toString(36).substr(2, 9),
        type: TYPES[Math.floor(Math.random() * TYPES.length)],
        severity: SEVERITIES[Math.floor(Math.random() * SEVERITIES.length)],
        location: MOCK_LOCATIONS[Math.floor(Math.random() * MOCK_LOCATIONS.length)],
        timestamp: new Date().toLocaleTimeString(),
        status: 'DETECTED',
      };
      setAlerts(prev => [newAlert, ...prev].slice(0, 5));
    };

    const interval = setInterval(generateAlert, 3000);
    generateAlert();
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-mono text-cyber-blue flex items-center gap-2">
          <Activity size={14} className="animate-pulse" />
          LIVE_THREAT_FEED
        </h3>
        <span className="text-[10px] font-mono text-slate-500">v2.4.0_SECURE</span>
      </div>
      
      <AnimatePresence mode="popLayout">
        {alerts.map((alert) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="glass p-3 rounded-lg flex items-center gap-4 group hover:border-cyber-blue/30 transition-colors"
          >
            <div className={`p-2 rounded bg-opacity-20 ${
              alert.severity === 'CRITICAL' ? 'bg-cyber-red text-cyber-red' :
              alert.severity === 'HIGH' ? 'bg-orange-500 text-orange-500' :
              'bg-cyber-blue text-cyber-blue'
            }`}>
              <ShieldAlert size={18} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <p className="text-xs font-mono font-bold truncate">{alert.type}</p>
                <span className="text-[10px] font-mono opacity-50">{alert.timestamp}</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <Globe size={10} className="text-slate-500" />
                <p className="text-[10px] text-slate-400 truncate">{alert.location}</p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono border ${
                alert.severity === 'CRITICAL' ? 'border-cyber-red text-cyber-red' :
                'border-slate-700 text-slate-500'
              }`}>
                {alert.severity}
              </span>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
