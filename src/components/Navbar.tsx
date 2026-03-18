import React from 'react';
import { Shield, Menu, X, Lock, Terminal } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { name: 'Services', id: 'services' },
    { name: 'Threat Feed', id: 'threat-feed' },
    { name: 'Resources', id: 'resources' },
    { name: 'About', id: 'about' }
  ];

  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto bg-industrial-black/80 backdrop-blur-md brutal-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="p-2 bg-neon-cyan text-black brutal-border hover:rotate-12 transition-transform">
            <Shield size={20} />
          </div>
          <span className="font-mono font-black text-xl tracking-tighter italic">AEGIS<span className="text-neon-cyan">_SEC</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={`#${item.id}`}
              className="text-xs font-mono text-slate-400 hover:text-neon-cyan transition-colors uppercase tracking-widest"
            >
              {item.name}
            </a>
          ))}
          <button className="brutal-border px-5 py-2 text-xs font-mono hover:bg-neon-cyan hover:text-black transition-all flex items-center gap-2">
            <Terminal size={14} />
            LOGIN_SECURE
          </button>
        </div>

        <button className="md:hidden text-slate-400" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mt-4 bg-industrial-black brutal-border p-6 space-y-4"
        >
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={`#${item.id}`} 
              onClick={() => setIsOpen(false)}
              className="block text-sm font-mono text-slate-400 py-2 border-b border-white/5 uppercase"
            >
              {item.name}
            </a>
          ))}
          <button className="w-full bg-neon-cyan text-black py-3 font-mono font-bold uppercase">
            LOGIN_SECURE
          </button>
        </motion.div>
      )}
    </nav>
  );
}
