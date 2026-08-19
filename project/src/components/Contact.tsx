import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, Send } from 'lucide-react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('sending');
    // Simulated send — this is a purely informational site
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    }, 900);
  };

  const inputClass =
    'w-full bg-transparent border-b border-espresso-900/20 py-3.5 text-espresso-900 placeholder:text-espresso-900/40 font-light text-lg focus:border-roasted-500 focus:outline-none transition-colors';

  return (
    <section id="contacto" className="bg-espresso-950 text-bone-50 py-24 md:py-36">
      <div className="mx-auto max-w-editorial px-6 md:px-10">
        <div className="grid gap-16 md:gap-24 md:grid-cols-2">
          {/* Left — statement */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="text-roasted-400 text-sm font-medium tracking-[0.2em] uppercase mb-6">
              Contacto
            </p>
            <h2 className="font-display text-display-xl font-light text-balance mb-10">
              Cuéntanos cómo trabajas. Veamos si encajamos.
            </h2>
            <div className="flex flex-col gap-6">
              <a
                href="mailto:contacto@dentalplan.cl"
                className="group inline-flex items-center gap-3 text-bone-200/90 hover:text-bone-50 transition-colors"
              >
                <Mail size={20} className="text-roasted-400" />
                <span className="text-lg font-light">contacto@dentalplan.cl</span>
              </a>
              <div className="inline-flex items-center gap-3 text-bone-200/60">
                <MessageCircle size={20} className="text-roasted-400/70" />
                <span className="text-lg font-light">WhatsApp</span>
                <span className="rounded-full bg-bone-200/10 px-3 py-1 text-xs tracking-wide uppercase text-bone-200/70">
                  Próximamente
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="flex flex-col gap-7"
            noValidate
          >
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="text-bone-200/60 text-xs tracking-wide uppercase">
                Nombre
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Tu nombre"
                required
                className={inputClass + ' text-bone-50 placeholder:text-bone-200/30 border-bone-200/20 focus:border-roasted-400'}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-bone-200/60 text-xs tracking-wide uppercase">
                Correo
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="tu@correo.cl"
                required
                className={inputClass + ' text-bone-50 placeholder:text-bone-200/30 border-bone-200/20 focus:border-roasted-400'}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="message" className="text-bone-200/60 text-xs tracking-wide uppercase">
                Mensaje
              </label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Cuéntanos sobre tu consulta..."
                required
                className={inputClass + ' text-bone-50 placeholder:text-bone-200/30 border-bone-200/20 focus:border-roasted-400 resize-none'}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="group mt-2 inline-flex items-center justify-center gap-3 self-start rounded-full bg-roasted-500 px-7 py-3.5 text-sm font-medium text-bone-50 transition-colors hover:bg-roasted-600 disabled:opacity-60"
            >
              {status === 'sending' ? 'Enviando...' : status === 'sent' ? 'Enviado' : 'Enviar mensaje'}
              <Send size={15} className={`transition-transform ${status === 'sent' ? 'translate-x-1' : 'group-hover:translate-x-0.5'}`} />
            </button>

            {status === 'sent' && (
              <p className="text-roasted-400 text-sm font-light">
                Gracias. Te responderemos a la brevedad.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
