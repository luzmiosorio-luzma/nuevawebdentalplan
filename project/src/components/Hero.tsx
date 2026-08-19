import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-bone-100">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/4269268/pexels-photo-4269268.jpeg?auto=compress&cs=tinysrgb&w=2000"
          alt="Consultorio dental moderno y bien iluminado"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/85 via-espresso-950/35 to-espresso-950/20" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-editorial w-full px-6 md:px-10 pb-16 md:pb-24 pt-32">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-bone-200/80 text-sm md:text-base font-medium tracking-[0.2em] uppercase mb-6"
        >
          Software para odontólogos independientes
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
          className="font-display text-bone-50 text-display-2xl font-light text-balance max-w-[16ch]"
        >
          El software simple para que gestiones tu propia consulta dental.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.35 }}
          className="mt-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8"
        >
          <p className="text-bone-200/90 text-lg md:text-xl font-light max-w-md text-pretty">
            Agenda, fichas, presupuestos y todo el papeleo. En un solo lugar, sin complicaciones.
          </p>
          <a
            href="#contacto"
            className="group inline-flex items-center gap-3 self-start rounded-full bg-bone-50 px-7 py-3.5 text-sm font-medium text-espresso-900 transition-colors hover:bg-bone-200"
          >
            Solicitar demo
            <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-bone-200/60"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="block h-8 w-px bg-bone-200/40"
        />
      </motion.div>
    </section>
  );
}
