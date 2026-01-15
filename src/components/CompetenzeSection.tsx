'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import StarField from './StarField';

interface Competenza {
  id: number;
  titolo: string;
  valore: number;
}

interface CompetenzeSectionProps {
  competenze: Competenza[];
}

function ProgressBar({ value, delay = 0 }: { value: number; delay?: number }) {
  return (
    <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden backdrop-blur-sm">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: delay, ease: [0.4, 0, 0.2, 1] }}
        className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 rounded-full relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
      </motion.div>
    </div>
  );
}

export default function CompetenzeSection({ competenze }: CompetenzeSectionProps) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true });

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-900 via-purple-950/20 to-slate-950">
      {/* Top separator line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
      
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      {/* Star field animation */}
      <StarField count={20} className="z-[5]" />

      {/* Bottom separator before footer */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Competenze Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-5 py-2 bg-amber-500/10 text-amber-400 rounded-full text-sm font-semibold mb-6 border border-amber-500/20"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
              LE MIE SKILLS
            </motion.span>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              <span className="text-white">Le mie </span>
              <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                Competenze
              </span>
            </h2>
            
            <p className="text-gray-400 mb-8 text-base md:text-lg leading-relaxed">
              Ecco un riepilogo delle mie competenze tecniche, sviluppate attraverso 
              anni di esperienza e formazione continua.
            </p>

            <div className="space-y-6">
              {competenze.map((comp, index) => (
                <motion.div
                  key={comp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-amber-500/30 transition-all duration-300 hover:bg-white/[0.07]">
                    <div className="flex justify-between items-center mb-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                        <span className="text-sm md:text-base font-medium text-white group-hover:text-amber-400 transition-colors">
                          {comp.titolo}
                        </span>
                      </div>
                      <span className="text-xs md:text-sm font-bold text-amber-400">{comp.valore}%</span>
                    </div>
                    <ProgressBar value={comp.valore} delay={index * 0.1} />
                  </div>
                </motion.div>
              ))}
            </div>

            {competenze.length === 0 && (
              <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-gray-400">Nessuna competenza disponibile.</p>
              </div>
            )}
          </motion.div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            id="contatti"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-5 py-2 bg-purple-500/10 text-purple-400 rounded-full text-sm font-semibold mb-6 border border-purple-500/20"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              SCRIVIMI
            </motion.span>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              <span className="text-white">Mettiamoci in </span>
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
                Contatto
              </span>
            </h2>
            
            <p className="text-gray-400 mb-8 text-base md:text-lg leading-relaxed">
              Hai un progetto in mente o vuoi semplicemente fare due chiacchiere? 
              Compila il form e ti risponderò al più presto!
            </p>

            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    messaggio: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ nome: '', email: '', messaggio: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Nome field */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        viewport={{ once: true }}
        className="relative"
      >
        <label 
          htmlFor="nome" 
          className={`absolute left-4 transition-all duration-300 pointer-events-none ${
            focusedField === 'nome' || formData.nome 
              ? '-top-2.5 text-xs text-amber-400 bg-slate-950 px-2' 
              : 'top-4 text-gray-400'
          }`}
        >
          Il tuo nome
        </label>
        <input
          type="text"
          id="nome"
          required
          value={formData.nome}
          onFocus={() => setFocusedField('nome')}
          onBlur={() => setFocusedField(null)}
          onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
          className="w-full px-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl focus:border-amber-500/50 focus:bg-white/[0.07] focus:outline-none transition-all duration-300 text-white"
        />
      </motion.div>

      {/* Email field */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        viewport={{ once: true }}
        className="relative"
      >
        <label 
          htmlFor="email" 
          className={`absolute left-4 transition-all duration-300 pointer-events-none ${
            focusedField === 'email' || formData.email 
              ? '-top-2.5 text-xs text-amber-400 bg-slate-950 px-2' 
              : 'top-4 text-gray-400'
          }`}
        >
          La tua email
        </label>
        <input
          type="email"
          id="email"
          required
          value={formData.email}
          onFocus={() => setFocusedField('email')}
          onBlur={() => setFocusedField(null)}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl focus:border-amber-500/50 focus:bg-white/[0.07] focus:outline-none transition-all duration-300 text-white"
        />
      </motion.div>

      {/* Messaggio field */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        viewport={{ once: true }}
        className="relative"
      >
        <label 
          htmlFor="messaggio" 
          className={`absolute left-4 transition-all duration-300 pointer-events-none ${
            focusedField === 'messaggio' || formData.messaggio 
              ? '-top-2.5 text-xs text-amber-400 bg-slate-950 px-2' 
              : 'top-4 text-gray-400'
          }`}
        >
          Il tuo messaggio
        </label>
        <textarea
          id="messaggio"
          required
          rows={5}
          value={formData.messaggio}
          onFocus={() => setFocusedField('messaggio')}
          onBlur={() => setFocusedField(null)}
          onChange={(e) => setFormData({ ...formData, messaggio: e.target.value })}
          className="w-full px-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl focus:border-amber-500/50 focus:bg-white/[0.07] focus:outline-none transition-all duration-300 text-white resize-none"
        />
      </motion.div>

      {/* Submit button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={status === 'loading'}
        className="relative w-full overflow-hidden bg-gradient-to-r from-amber-500 to-orange-500 text-white py-4 rounded-xl font-semibold text-lg shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          {status === 'loading' ? (
            <>
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Invio in corso...
            </>
          ) : (
            <>
              Invia Messaggio
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </>
          )}
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </motion.button>

      {/* Status messages */}
      {status === 'success' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400"
        >
          <svg className="w-6 h-6 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium">Messaggio inviato con successo! Ti risponderò al più presto.</span>
        </motion.div>
      )}

      {status === 'error' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400"
        >
          <svg className="w-6 h-6 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium">Errore nell&apos;invio. Riprova più tardi.</span>
        </motion.div>
      )}
    </form>
  );
}
