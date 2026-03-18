import React from 'react';
import { motion } from 'motion/react';
import { FileText, Download, ExternalLink, BookOpen, ShieldCheck } from 'lucide-react';

const resources = [
  {
    title: '2026 Global Threat Report',
    category: 'Whitepaper',
    desc: 'An in-depth analysis of emerging ransomware trends and state-sponsored cyber activity.',
    date: 'MAR 2026',
    size: '4.2 MB'
  },
  {
    title: 'Zero Trust Architecture Guide',
    category: 'Technical Guide',
    desc: 'Implementing a robust Zero Trust framework in hybrid cloud environments.',
    date: 'FEB 2026',
    size: '2.8 MB'
  },
  {
    title: 'Incident Response Playbook',
    category: 'Template',
    desc: 'Standardized procedures for rapid containment of security breaches.',
    date: 'JAN 2026',
    size: '1.5 MB'
  },
  {
    title: 'Cloud Security Compliance',
    category: 'Whitepaper',
    desc: 'Navigating ISO 27001 and GDPR requirements for cloud-native applications.',
    date: 'DEC 2025',
    size: '3.1 MB'
  }
];

export default function Resources() {
  return (
    <section id="resources" className="py-24 bg-industrial-gray/30 relative border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4 italic">
            <span className="text-neon-pink">INTEL</span>_RESOURCES
          </h2>
          <p className="text-slate-400 font-mono text-sm max-w-2xl">
            ACCESS OUR REPOSITORY OF THREAT INTELLIGENCE, TECHNICAL GUIDES, AND SECURITY FRAMEWORKS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resources.map((res, idx) => (
            <motion.div
              key={res.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="brutal-border p-8 bg-industrial-black group hover:bg-neon-pink/5 transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <FileText size={100} />
              </div>

              <div className="flex justify-between items-start mb-6">
                <span className="text-[10px] font-mono text-neon-pink border border-neon-pink/30 px-2 py-1">
                  {res.category.toUpperCase()}
                </span>
                <span className="text-[10px] font-mono text-slate-500">{res.date}</span>
              </div>

              <h3 className="text-2xl font-bold mb-4 group-hover:text-neon-pink transition-colors">
                {res.title}
              </h3>
              <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                {res.desc}
              </p>

              <div className="flex items-center justify-between">
                <button className="flex items-center gap-2 text-xs font-mono text-white hover:text-neon-pink transition-colors">
                  <Download size={14} />
                  DOWNLOAD_PDF ({res.size})
                </button>
                <button className="p-2 brutal-border group-hover:border-neon-pink">
                  <ExternalLink size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-12 py-4 brutal-border text-neon-pink font-mono font-bold hover:bg-neon-pink hover:text-black transition-all">
            VIEW_ALL_RESOURCES
          </button>
        </div>
      </div>
    </section>
  );
}
