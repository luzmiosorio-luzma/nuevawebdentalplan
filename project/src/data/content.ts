export type Moment = {
  id: string;
  image: string;
  alt: string;
  kicker: string;
  title: string;
  caption: string;
};

export type ThemeBlock = {
  id: string;
  index: string;
  kicker: string;
  title: string;
  body: string;
  features: string[];
  image: string;
  alt: string;
  reverse?: boolean;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type Article = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  alt: string;
};

export const moments: Moment[] = [
  {
    id: 'agenda',
    image: 'https://images.pexels.com/photos/5793947/pexels-photo-5793947.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Escritorio minimalista con laptop abierta y taza de café',
    kicker: '01 — La agenda',
    title: 'Cada hora, en su lugar.',
    caption: 'Arrastra, suelta, confirma. La semana del consultorio, visible de un golpe.',
  },
  {
    id: 'ficha',
    image: 'https://images.pexels.com/photos/8413334/pexels-photo-8413334.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Odontóloga atendiendo a una paciente en clínica moderna',
    kicker: '02 — La ficha',
    title: 'El paciente, completo.',
    caption: 'Historial, radiografías y notas clínicas en una sola pantalla.',
  },
  {
    id: 'presupuesto',
    image: 'https://images.pexels.com/photos/4884116/pexels-photo-4884116.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Laptop sobre escritorio blanco con luz natural',
    kicker: '03 — El presupuesto',
    title: 'El precio, claro.',
    caption: 'Presupuestos en minutos. Abonos y saldos, siempre al día.',
  },
  {
    id: 'consulta',
    image: 'https://images.pexels.com/photos/4269268/pexels-photo-4269268.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Consultorio dental moderno y bien iluminado',
    kicker: '04 — El consultorio',
    title: 'Tu espacio, en orden.',
    caption: 'Desde el sillón hasta la recepción. Todo conectado, todo simple.',
  },
];

export const themeBlocks: ThemeBlock[] = [
  {
    id: 'manos',
    index: 'I',
    kicker: 'Tu consulta, en tus manos',
    title: 'La operación del día, sin fricción.',
    body: 'Agenda, fichas de pacientes y abonos conviven en un mismo lugar. Nada de saltar entre cinco programas para entender qué pasa hoy. Abres DentalPlan y ves tu jornada, completa.',
    features: ['Agenda visual con recordatorios automáticos', 'Fichas clínicas con historial completo', 'Control de abonos y saldos por paciente'],
    image: 'https://images.pexels.com/photos/6809639/pexels-photo-6809639.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Equipamiento dental de alta tecnología en clínica moderna',
  },
  {
    id: 'papeleo',
    index: 'II',
    kicker: 'Todo el papeleo, resuelto',
    title: 'Lo que nadie quiere hacer, simplificado.',
    body: 'Presupuestos, recetas, consentimiento informado, radiografías. Documentos que solían comerse tu tarde ahora se generan, se archivan y se envían en pocos toques. Tu firma queda registrada, la del paciente también.',
    features: ['Presupuestos y recetas en plantillas editables', 'Consentimiento informado digital con firma', 'Radiografías adjuntas a la ficha del paciente'],
    image: 'https://images.pexels.com/photos/8534373/pexels-photo-8534373.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Espacio de trabajo minimalista con laptop y libreta',
    reverse: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    quote: 'Recuperé mis tardes. Lo que me tomaba dos horas de papeleo ahora se resuelve antes de que salga el último paciente.',
    name: 'Dra. Claudia Vergara',
    role: 'Odontóloga general, práctica independiente',
  },
  {
    quote: 'Por primera vez tengo la clínica entera en una sola pantalla. La agenda, los abonos, las radiografías. Todo.',
    name: 'Dr. Tomás Riquelme',
    role: 'Implantología, consulta propia',
  },
  {
    quote: 'Mis pacientes notan la diferencia. Llegan, firman el consentimiento en el celular, y empezamos. Sin impresoras.',
    name: 'Dra. María José Soto',
    role: 'Ortodoncia, gabinete propio',
  },
];

export const articles: Article[] = [
  {
    id: 'autonomia',
    category: 'Independencia',
    title: 'Por qué los odontólogos independientes están volviendo a lo simple',
    excerpt: 'El modelo de las clínicas masivas no es el único camino. Una reflexión sobre autonomía, tiempo y el valor de una consulta propia.',
    date: '12 Jul 2026',
    readTime: '6 min',
    image: 'https://images.pexels.com/photos/305567/pexels-photo-305567.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Clínica dental moderna y luminosa',
  },
  {
    id: 'consentimiento',
    category: 'Práctica',
    title: 'El consentimiento informado digital: cómo dejar de imprimir y empezar a firmar',
    excerpt: 'Una guía práctica para migrar el consentimiento informado a un flujo digital, sin perder validez legal ni confianza del paciente.',
    date: '28 Jun 2026',
    readTime: '8 min',
    image: 'https://images.pexels.com/photos/3881313/pexels-photo-3881313.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Paciente recibiendo atención dental profesional',
  },
  {
    id: 'agenda',
    category: 'Gestión',
    title: 'Cinco hábitos de agenda que separan una consulta que fluye de una que no',
    excerpt: 'La agenda no es solo un calendario. Es la columna vertebral del día a día. Estos cinco hábitos cambian todo.',
    date: '14 Jun 2026',
    readTime: '5 min',
    image: 'https://images.pexels.com/photos/8092461/pexels-photo-8092461.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Espacio de trabajo sereno con laptop y libreta',
  },
];
