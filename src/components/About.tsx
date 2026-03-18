import React from 'react';
import { motion } from 'motion/react';
import { Shield, Users, Target, Cpu, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-8 italic">
              <span className="text-acid-green">DEFENSE</span>_ORIGIN
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Founded by elite intelligence analysts and offensive security researchers, 
              Aegis Cyber was built to provide enterprise-grade defense in an era of 
              unprecedented digital warfare.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="p-3 brutal-border bg-acid-green/10 text-acid-green h-fit">
                  <Target size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">MISSION_CRITICAL</h4>
                  <p className="text-slate-400 text-sm">To safeguard global infrastructure through proactive threat hunting and resilient engineering.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="p-3 brutal-border bg-neon-cyan/10 text-neon-cyan h-fit">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">ELITE_OPERATORS</h4>
                  <p className="text-slate-400 text-sm">Our team consists of CISSP, CEH, and OSCP certified professionals with decades of combined experience.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="brutal-border p-8 bg-industrial-gray text-center">
                  <div className="text-4xl font-black text-acid-green mb-2">500+</div>
                  <div className="text-[10px] font-mono text-slate-500">CLIENTS_SECURED</div>
                </div>
                <div className="brutal-border p-8 bg-industrial-black text-center">
                  <div className="text-4xl font-black text-neon-pink mb-2">24/7</div>
                  <div className="text-[10px] font-mono text-slate-500">SOC_OPERATIONS</div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="brutal-border p-8 bg-industrial-black text-center">
                  <div className="text-4xl font-black text-neon-cyan mb-2">0</div>
                  <div className="text-[10px] font-mono text-slate-500">CRITICAL_LEAKS</div>
                </div>
                <div className="brutal-border p-8 bg-industrial-gray text-center">
                  <div className="text-4xl font-black text-acid-green mb-2">15+</div>
                  <div className="text-[10px] font-mono text-slate-500">GLOBAL_OFFICES</div>
                </div>
              </div>
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-acid-green/5 blur-3xl rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
