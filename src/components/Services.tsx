import React from 'react';
import { Shield, Lock, Zap, Search, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    title: 'Penetration Testing',
    desc: 'Advanced ethical hacking to identify vulnerabilities before attackers do.',
    icon: Search,
    color: 'text-cyber-blue'
  },
  {
    title: 'Managed SOC',
    desc: '24/7 security monitoring and response powered by AI and human expertise.',
    icon: Shield,
    color: 'text-cyber-green'
  },
  {
    title: 'Incident Response',
    desc: 'Rapid containment and recovery services for active security breaches.',
    icon: Zap,
    color: 'text-cyber-red'
  },
  {
    title: 'Compliance & Risk',
    desc: 'Expert guidance for ISO 27001, GDPR, and HIPAA regulatory frameworks.',
    icon: Lock,
    color: 'text-purple-500'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4 italic">
            <span className="text-neon-cyan">DEFENSE</span>_MODULES
          </h2>
          <p className="text-slate-400 font-mono text-sm max-w-2xl">
            COMPREHENSIVE SECURITY SOLUTIONS TAILORED FOR MODERN ENTERPRISE ENVIRONMENTS. 
            WE BUILD FORTRESSES THAT EVOLVE WITH THE THREAT LANDSCAPE.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="brutal-border p-8 bg-industrial-gray group hover:bg-neon-cyan/5 transition-all duration-500 cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <service.icon size={80} />
              </div>
              
              <div className={`mb-6 p-3 brutal-border bg-white/5 inline-block ${service.color}`}>
                <service.icon size={24} />
              </div>
              
              <h3 className="text-xl font-bold mb-3 group-hover:text-neon-cyan transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {service.desc}
              </p>
              
              <div className="flex items-center text-xs font-mono text-neon-cyan opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                INIT_MODULE <ChevronRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
