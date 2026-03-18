import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Globe, Activity, Terminal, ExternalLink } from 'lucide-react';
import { ThreatAlert } from '../types';

const MOCK_LOCATIONS = ['London, UK', 'New York, US', 'Tokyo, JP', 'Berlin, DE', 'Singapore, SG', 'Sydney, AU', 'Moscow, RU', 'Beijing, CN'];
const TYPES: ThreatAlert['type'][] = ['MALWARE', 'DDOS', 'PHISHING', 'INTRUSION'];
const SEVERITIES: ThreatAlert['severity'][] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

export default function ThreatFeed() {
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
      setAlerts(prev => [newAlert, ...prev].slice(0, 12));
    };

    const interval = setInterval(generateAlert, 2000);
    generateAlert();
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="threat-feed" className="py-24 bg-industrial-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-black mb-4 italic">
              <span className="text-neon-cyan">LIVE</span>_THREAT_MAP
            </h2>
            <p className="text-slate-400 font-mono text-sm">REAL-TIME GLOBAL SECURITY TELEMETRY // v4.0.1</p>
          </div>
          <div className="flex gap-4">
            <div className="px-4 py-2 border-2 border-neon-cyan/20 text-neon-cyan font-mono text-xs flex items-center gap-2">
              <div className="w-2 h-2 bg-neon-cyan animate-pulse rounded-full" />
              SYSTEM_ACTIVE
            </div>
            <div className="px-4 py-2 border-2 border-neon-pink/20 text-neon-pink font-mono text-xs flex items-center gap-2">
              <Activity size={14} />
              1.2M_PPS
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Map Visualization Placeholder */}
          <div className="lg:col-span-2 brutal-border bg-industrial-gray p-4 relative min-h-[400px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-20 industrial-grid" />
            <div className="relative z-10 text-center">
              <Globe size={120} className="text-neon-cyan/20 animate-spin-slow mb-6 mx-auto" />
              <p className="font-mono text-neon-cyan text-sm tracking-[0.2em]">INITIALIZING_GLOBAL_SCAN...</p>
            </div>
            
            {/* Scanning Line */}
            <motion.div 
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 w-full h-px bg-neon-cyan/50 shadow-[0_0_15px_rgba(0,255,255,0.8)] z-20"
            />
          </div>

          {/* Alert List */}
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence mode="popLayout">
              {alerts.map((alert) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-4 bg-industrial-gray border-l-4 border-neon-cyan hover:bg-white/5 transition-colors group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[10px] font-mono px-2 py-0.5 ${
                      alert.severity === 'CRITICAL' ? 'bg-alert-red text-white' : 'bg-neon-cyan/10 text-neon-cyan'
                    }`}>
                      {alert.severity}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">{alert.timestamp}</span>
                  </div>
                  <h4 className="text-sm font-bold mb-1 group-hover:text-neon-cyan transition-colors">{alert.type}</h4>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                    <Terminal size={10} />
                    SRC: {alert.location}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
