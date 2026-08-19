import { motion } from 'framer-motion';

export default function ForWhom() {
  return (
    <section id="para-quien" className="relative bg-espresso-950 text-bone-50 py-28 md:py-44 overflow-hidden">
      {/* subtle texture */}
      <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_30%_20%,#fff_0,transparent_55%)]" />

      <div className="relative mx-auto max-w-editorial px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-roasted-400 text-sm font-medium tracking-[0.2em] uppercase mb-10"
        >
          Para quién es
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="font-display text-display-2xl font-light text-balance max-w-[20ch]"
        >
          No trabajas para una clínica masiva.
          <span className="block text-bone-200/50 mt-2">Trabajas para ti.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-14 grid gap-10 md:grid-cols-3 max-w-5xl"
        >
          <p className="text-bone-200/80 text-lg font-light leading-relaxed text-pretty">
            DentalPlan existe para el odontólogo que decidió tener su propio consultorio. No para un gerente que administra treinta.
          </p>
          <p className="text-bone-200/80 text-lg font-light leading-relaxed text-pretty">
            Autonomía sobre tu agenda, tus pacientes y tu forma de trabajar. Sin la complejidad — ni el precio — de un software diseñado para grandes cadenas.
          </p>
          <p className="text-bone-200/80 text-lg font-light leading-relaxed text-pretty">
            Menos pantallas. Menos pasos. Más tiempo para lo que importa: tu paciente, y tu vida fuera del consultorio.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
