const cols = [
  {
    title: 'Producto',
    links: [
      { label: 'Cómo funciona', href: '#como-funciona' },
      { label: 'Momentos', href: '#momentos' },
      { label: 'Para quién', href: '#para-quien' },
    ],
  },
  {
    title: 'Recursos',
    links: [
      { label: 'Blog', href: '#blog' },
      { label: 'Contacto', href: '#contacto' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-espresso-950 text-bone-200 border-t border-bone-200/10">
      <div className="mx-auto max-w-editorial px-6 md:px-10 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="font-display text-2xl font-medium text-bone-50">DentalPlan</span>
              <span className="h-1.5 w-1.5 rounded-full bg-roasted-500" />
            </div>
            <p className="text-bone-200/60 text-sm font-light max-w-xs leading-relaxed">
              El software simple para que gestiones tu propia consulta dental.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h3 className="text-bone-200/50 text-xs tracking-[0.18em] uppercase mb-5">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-bone-200/85 text-sm font-light hover:text-bone-50 transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-bone-200/50 text-xs tracking-[0.18em] uppercase mb-5">
              Contacto
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="mailto:contacto@dentalplan.cl"
                  className="text-bone-200/85 text-sm font-light hover:text-bone-50 transition-colors"
                >
                  contacto@dentalplan.cl
                </a>
              </li>
              <li className="text-bone-200/60 text-sm font-light">WhatsApp — Próximamente</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-bone-200/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-bone-200/40 text-xs tracking-wide">
            © {new Date().getFullYear()} DentalPlan. Todos los derechos reservados.
          </p>
          <p className="text-bone-200/40 text-xs tracking-wide">
            Hecho para odontólogos independientes.
          </p>
        </div>
      </div>
    </footer>
  );
}
