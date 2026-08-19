import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { themeBlocks } from '@/data/content';

export default function ThemeBlocks() {
  return (
    <section id="como-funciona" className="bg-bone-100 py-24 md:py-36">
      <div className="mx-auto max-w-editorial px-6 md:px-10">
        {/* Section intro */}
        <div className="max-w-3xl mb-20 md:mb-28">
          <p className="text-roasted-500 text-sm font-medium tracking-[0.2em] uppercase mb-5">
            Cómo funciona
          </p>
          <h2 className="font-display text-espresso-900 text-display-xl font-light text-balance">
            Dos narrativas. Una sola forma de trabajar.
          </h2>
        </div>

        <div className="flex flex-col gap-28 md:gap-40">
          {themeBlocks.map((block) => (
            <div
              key={block.id}
              className={`grid gap-10 md:gap-16 items-center ${
                block.reverse
                  ? 'md:grid-cols-[1fr_1.1fr]'
                  : 'md:grid-cols-[1.1fr_1fr]'
              }`}
            >
              {/* Text */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className={block.reverse ? 'md:order-2' : 'md:order-1'}
              >
                <div className="flex items-baseline gap-5 mb-6">
                  <span className="font-display text-6xl md:text-7xl font-light text-roasted-400/60 leading-none">
                    {block.index}
                  </span>
                  <p className="text-espresso-900/60 text-sm font-medium tracking-[0.18em] uppercase">
                    {block.kicker}
                  </p>
                </div>
                <h3 className="font-display text-espresso-900 text-display-md font-light text-balance mb-6">
                  {block.title}
                </h3>
                <p className="text-espresso-900/75 text-lg md:text-xl font-light leading-relaxed max-w-xl text-pretty mb-8">
                  {block.body}
                </p>
                <ul className="flex flex-col gap-3">
                  {block.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-espresso-900/85">
                      <Check size={18} className="mt-1 shrink-0 text-roasted-500" />
                      <span className="text-base md:text-lg font-light">{f}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className={`relative ${block.reverse ? 'md:order-1' : 'md:order-2'}`}
              >
                <div className="relative aspect-[4/5] md:aspect-[5/6] w-full overflow-hidden rounded-sm">
                  <img
                    src={block.image}
                    alt={block.alt}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <p className="mt-3 text-espresso-900/50 text-xs tracking-wide uppercase">
                  {block.kicker}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
