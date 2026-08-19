import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { moments } from '@/data/content';

export default function Moments() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = moments.length;

  const go = useCallback((dir: number) => {
    setIndex((i) => (i + dir + count) % count);
  }, [count]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 5500);
    return () => clearInterval(t);
  }, [paused, count]);

  const current = moments[index];

  return (
    <section
      id="momentos"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-espresso-950"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={current.image}
            alt={current.alt}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/90 via-espresso-950/30 to-espresso-950/40" />
        </motion.div>
      </AnimatePresence>

      {/* Caption */}
      <div className="relative z-10 mx-auto max-w-editorial h-full flex flex-col justify-end px-6 md:px-10 pb-20 md:pb-28 pt-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            className="max-w-2xl"
          >
            <p className="text-bone-200/70 text-sm font-medium tracking-[0.2em] uppercase mb-5">
              {current.kicker}
            </p>
            <h2 className="font-display text-bone-50 text-display-lg font-light text-balance mb-5">
              {current.title}
            </h2>
            <p className="text-bone-200/85 text-lg md:text-xl font-light max-w-lg text-pretty">
              {current.caption}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="mt-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => go(-1)}
              aria-label="Anterior"
              className="grid h-11 w-11 place-items-center rounded-full border border-bone-200/30 text-bone-100 backdrop-blur-sm transition-colors hover:bg-bone-50 hover:text-espresso-900"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Siguiente"
              className="grid h-11 w-11 place-items-center rounded-full border border-bone-200/30 text-bone-100 backdrop-blur-sm transition-colors hover:bg-bone-50 hover:text-espresso-900"
            >
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Progress dots */}
          <div className="flex items-center gap-2.5">
            {moments.map((m, i) => (
              <button
                key={m.id}
                onClick={() => setIndex(i)}
                aria-label={`Ir al momento ${i + 1}`}
                className="group relative h-2 transition-all duration-500"
                style={{ width: i === index ? 40 : 8 }}
              >
                <span
                  className={`block h-full rounded-full transition-colors ${
                    i === index ? 'bg-bone-50' : 'bg-bone-200/30 group-hover:bg-bone-200/60'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
