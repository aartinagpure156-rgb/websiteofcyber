import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Globe, Lock, Terminal, Activity } from 'lucide-react';
import Navbar from '../components/Navbar';
import ThreatFeed from '../components/ThreatFeed';
import Services from '../components/Services';
import Resources from '../components/Resources';
import About from '../components/About';
import ContactForm from '../components/ContactForm';

export default function Home() {
  return (
    <div className="min-h-screen industrial-grid">
      <Navbar />

      {/* Hero Section */}
      <header className="relative pt-40 pb-24 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 brutal-border bg-neon-cyan/10 text-neon-cyan text-[10px] font-mono mb-8 italic">
                <Terminal size={14} />
                ESTABLISHING_SECURE_CONNECTION... [OK]
              </div>
              <h1 className="text-6xl md:text-9xl font-black leading-[0.85] mb-8 italic">
                DIGITAL <span className="text-neon-cyan">WARFARE</span> DEFENSE.
              </h1>
              <p className="text-xl text-slate-400 mb-12 max-w-2xl leading-relaxed font-mono uppercase tracking-tighter">
                PROACTIVE THREAT INTELLIGENCE AND ELITE DEFENSIVE ENGINEERING TO SAFEGUARD YOUR MOST CRITICAL DIGITAL ASSETS.
              </p>
              <div className="flex flex-wrap gap-6">
                <button className="bg-neon-cyan text-black px-10 py-5 brutal-border font-black transition-all transform hover:scale-105 neon-shadow-cyan italic uppercase">
                  Request_Audit
                </button>
                <button className="brutal-border hover:bg-white/5 px-10 py-5 font-black transition-all italic uppercase">
                  Intel_Reports
                </button>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Decorative Background Elements */}
        <div className="absolute top-1/4 right-0 w-1/3 h-1/2 bg-neon-cyan/5 blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </header>

      {/* Trust Ticker */}
      <div className="py-8 bg-industrial-gray border-y-2 border-white/10 overflow-hidden">
        <div className="flex gap-16 animate-marquee whitespace-nowrap">
          {[1,2,3,4].map(i => (
            <div key={i} className="flex items-center gap-16 opacity-40">
              <span className="text-3xl font-black italic">CYBER_DYNE</span>
              <span className="text-3xl font-black italic">GLOBAL_SEC</span>
              <span className="text-3xl font-black italic">NEXUS_CORP</span>
              <span className="text-3xl font-black italic">VAULT_TECH</span>
              <span className="text-3xl font-black italic">UMBRELLA_INC</span>
            </div>
          ))}
        </div>
      </div>

      <Services />
      
      <ThreatFeed />

      <Resources />

      <About />

      {/* Contact Section */}
      <section id="contact" className="py-24 relative border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl md:text-7xl font-black mb-8 italic">
                SECURE_THE <span className="text-neon-cyan">PERIMETER</span>.
              </h2>
              <p className="text-slate-400 mb-12 text-lg font-mono uppercase leading-relaxed">
                OUR ANALYSTS ARE STANDING BY TO PERFORM A COMPREHENSIVE VULNERABILITY ASSESSMENT OF YOUR INFRASTRUCTURE.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { label: 'INITIAL_AUDIT', val: 'COMPLIMENTARY' },
                  { label: 'RESPONSE_TIME', val: '< 15 MINS' },
                  { label: 'THREAT_HUNTING', val: 'PROACTIVE' },
                  { label: 'COMPLIANCE', val: 'GUARANTEED' }
                ].map(item => (
                  <div key={item.label} className="brutal-border p-4 bg-industrial-gray/50">
                    <div className="text-[10px] font-mono text-slate-500 mb-1">{item.label}</div>
                    <div className="text-sm font-bold text-neon-cyan italic">{item.val}</div>
                  </div>
                ))}
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t-4 border-neon-cyan bg-industrial-black">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <ShieldCheck size={24} className="text-neon-cyan" />
                <span className="font-mono font-black text-2xl tracking-tighter italic">AEGIS_SEC</span>
              </div>
              <p className="text-slate-500 max-w-sm font-mono text-xs leading-relaxed">
                ELITE DEFENSIVE ENGINEERING AND THREAT INTELLIGENCE. 
                PROTECTING THE GLOBAL DIGITAL INFRASTRUCTURE SINCE 2018.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div>
                <h4 className="font-mono text-[10px] text-white mb-4 uppercase tracking-widest">Navigation</h4>
                <ul className="space-y-2 text-slate-500 font-mono text-xs">
                  <li><a href="#services" className="hover:text-neon-cyan">SERVICES</a></li>
                  <li><a href="#threat-feed" className="hover:text-neon-cyan">THREAT_FEED</a></li>
                  <li><a href="#resources" className="hover:text-neon-cyan">RESOURCES</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-[10px] text-white mb-4 uppercase tracking-widest">Legal</h4>
                <ul className="space-y-2 text-slate-500 font-mono text-xs">
                  <li><a href="#" className="hover:text-neon-cyan">PRIVACY_POLICY</a></li>
                  <li><a href="#" className="hover:text-neon-cyan">TERMS_OF_SERVICE</a></li>
                  <li><a href="#" className="hover:text-neon-cyan">COMPLIANCE</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-600 text-[10px] font-mono">
              © 2026 AEGIS CYBER SECURITY. ALL RIGHTS RESERVED. // ENCRYPTED_CONNECTION_ESTABLISHED
            </p>
            <div className="flex gap-4">
              <div className="w-8 h-8 brutal-border flex items-center justify-center text-slate-500 hover:text-neon-cyan cursor-pointer">
                <Globe size={14} />
              </div>
              <div className="w-8 h-8 brutal-border flex items-center justify-center text-slate-500 hover:text-neon-cyan cursor-pointer">
                <Activity size={14} />
              </div>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #00ffff;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
