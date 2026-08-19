import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useScrolled } from '@/hooks/useScrolled';

const links = [
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Momentos', href: '#momentos' },
  { label: 'Para quién', href: '#para-quien' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Header() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? 'bg-bone-100/85 backdrop-blur-md border-b border-espresso-900/10' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-editorial px-6 md:px-10">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#inicio" className="group flex items-center gap-2.5">
            <span className="font-display text-xl md:text-2xl font-medium tracking-tight text-espresso-900">
              DentalPlan
            </span>
            <span className="hidden sm:inline-block h-1.5 w-1.5 rounded-full bg-roasted-500 transition-transform duration-300 group-hover:scale-150" />
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative text-sm font-medium text-espresso-900/80 hover:text-espresso-900 transition-colors"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-espresso-900 transition-all duration-300 hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contacto"
              className="rounded-full bg-roasted-500 px-5 py-2.5 text-sm font-medium text-bone-50 transition-colors hover:bg-roasted-600"
            >
              Solicitar demo
            </a>
          </div>

          <button
            className="md:hidden p-2 -mr-2 text-espresso-900"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-bone-100/95 backdrop-blur-md border-b border-espresso-900/10"
          >
            <div className="px-6 py-6 flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-lg font-display text-espresso-900 border-b border-espresso-900/5"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full bg-roasted-500 px-5 py-3 text-center text-sm font-medium text-bone-50"
              >
                Solicitar demo
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
