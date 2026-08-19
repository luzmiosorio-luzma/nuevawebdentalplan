import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { articles } from '@/data/content';

export default function Blog() {
  return (
    <section id="blog" className="bg-bone-200/60 py-24 md:py-36">
      <div className="mx-auto max-w-editorial px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
          <div>
            <p className="text-roasted-500 text-sm font-medium tracking-[0.2em] uppercase mb-5">
              El blog
            </p>
            <h2 className="font-display text-espresso-900 text-display-xl font-light text-balance max-w-xl">
              Ideas para una práctica independiente.
            </h2>
          </div>
          <a
            href="#blog"
            className="group inline-flex items-center gap-2 text-espresso-900 text-sm font-medium border-b border-espresso-900/30 pb-1 self-start transition-colors hover:border-espresso-900"
          >
            Ver todos los artículos
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="grid gap-10 md:gap-12 md:grid-cols-3">
          {articles.map((a, i) => (
            <motion.article
              key={a.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm mb-6 bg-espresso-900/5">
                <img
                  src={a.image}
                  alt={a.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center gap-3 text-espresso-900/55 text-xs tracking-wide uppercase mb-4">
                <span className="text-roasted-500 font-medium">{a.category}</span>
                <span className="h-1 w-1 rounded-full bg-espresso-900/30" />
                <span>{a.date}</span>
                <span className="h-1 w-1 rounded-full bg-espresso-900/30" />
                <span>{a.readTime}</span>
              </div>
              <h3 className="font-display text-espresso-900 text-2xl md:text-3xl font-light leading-tight text-balance mb-3 transition-colors group-hover:text-roasted-600">
                {a.title}
              </h3>
              <p className="text-espresso-900/70 text-base font-light leading-relaxed text-pretty">
                {a.excerpt}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
