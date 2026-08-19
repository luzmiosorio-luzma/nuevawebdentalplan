import { motion } from 'framer-motion';
import { testimonials } from '@/data/content';

export default function Testimonials() {
  return (
    <section className="bg-bone-100 py-24 md:py-36">
      <div className="mx-auto max-w-editorial px-6 md:px-10">
        <p className="text-roasted-500 text-sm font-medium tracking-[0.2em] uppercase mb-16">
          Lo que dicen quienes lo usan
        </p>

        <div className="flex flex-col gap-20 md:gap-28">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className={`max-w-4xl ${i % 2 === 1 ? 'md:ml-auto md:text-right' : ''}`}
            >
              <blockquote className="font-display text-espresso-900 text-display-lg font-light text-balance leading-[1.1]">
                <span className="text-roasted-400/70 font-display text-5xl align-top leading-none mr-1">
                  &ldquo;
                </span>
                {t.quote}
                <span className="text-roasted-400/70 font-display text-5xl align-top leading-none ml-1">
                  &rdquo;
                </span>
              </blockquote>
              <figcaption className="mt-8 flex flex-col gap-1">
                <span className="text-espresso-900 font-medium text-lg">{t.name}</span>
                <span className="text-espresso-900/55 text-sm font-light tracking-wide">
                  {t.role}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
