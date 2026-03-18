import React, { useState } from 'react';
import { Send, ShieldCheck, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Bot detected

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="brutal-border p-12 bg-industrial-black text-center border-acid-green/30"
      >
        <div className="w-20 h-20 bg-acid-green/20 text-acid-green brutal-border flex items-center justify-center mx-auto mb-6">
          <ShieldCheck size={40} />
        </div>
        <h3 className="text-2xl font-bold mb-2 italic">TRANSMISSION_SUCCESS</h3>
        <p className="text-slate-400 font-mono text-sm">OUR SECURITY ANALYSTS WILL CONTACT YOU WITHIN 24 HOURS.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-8 text-neon-cyan font-mono text-xs hover:underline"
        >
          SEND_ANOTHER_SIGNAL
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="brutal-border p-8 md:p-12 bg-industrial-gray space-y-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent" />
      
      {/* Honeypot field - hidden from users */}
      <div className="hidden">
        <input 
          type="text" 
          value={honeypot} 
          onChange={(e) => setHoneypot(e.target.value)} 
          tabIndex={-1} 
          autoComplete="off" 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Operator_Name</label>
          <input 
            required
            type="text"
            placeholder="e.g. John Doe"
            className="w-full bg-industrial-black brutal-border px-4 py-3 focus:outline-none focus:border-neon-cyan transition-colors font-mono text-sm"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Secure_Email</label>
          <input 
            required
            type="email"
            placeholder="operator@enterprise.com"
            className="w-full bg-industrial-black brutal-border px-4 py-3 focus:outline-none focus:border-neon-cyan transition-colors font-mono text-sm"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Inquiry_Type</label>
        <select className="w-full bg-industrial-black brutal-border px-4 py-3 focus:outline-none focus:border-neon-cyan transition-colors appearance-none font-mono text-sm">
          <option>Security Audit</option>
          <option>Penetration Test</option>
          <option>SOC Integration</option>
          <option>Incident Response</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Message_Payload</label>
        <textarea 
          required
          rows={4}
          placeholder="Describe your security requirements..."
          className="w-full bg-industrial-black brutal-border px-4 py-3 focus:outline-none focus:border-neon-cyan transition-colors resize-none font-mono text-sm"
        />
      </div>

      <button
        disabled={isSubmitting}
        className="w-full bg-neon-cyan hover:bg-cyan-400 text-black font-black py-4 brutal-border flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] disabled:opacity-50 uppercase italic"
      >
        {isSubmitting ? (
          <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
        ) : (
          <>
            <Send size={18} />
            INITIATE_CONTACT
          </>
        )}
      </button>

      <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono justify-center">
        <AlertCircle size={12} />
        ENCRYPTED_END_TO_END_TRANSMISSION
      </div>
    </form>
  );
}
