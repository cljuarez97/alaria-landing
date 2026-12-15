// Contenido del sitio. Los textos entre [corchetes] son datos pendientes de confirmar con la clínica.

export const site = {
  name: 'Alaria Clínica Estética',
  shortName: 'Alaria',
  tagline: 'Realza tu belleza con respaldo médico.',
  // Título y descripción de la portada: lo que se ve en Google y al compartir.
  seoTitle: 'Clínica de medicina estética en Guatemala',
  description:
    'Medicina estética con valoración médica en Zona 10, Guatemala: armonización facial, toxina botulínica, bioestimuladores y calidad de piel.',
  // Analítica sin cookies: copia ambos valores de Umami (Tracking code). Vacíos = sin script ni peticiones.
  // Al activarla, el aviso de privacidad y la CSP se ajustan solos.
  analytics: { src: '', websiteId: '' },
  whatsapp: '50231045178',
  whatsappMessage: 'Hola, quisiera información sobre una valoración en Alaria Clínica Estética.',
  instagram: 'https://www.instagram.com/alaria_gt/',
  instagramHandle: '@alaria_gt',
  doctor: {
    title: 'Equipo médico',
    bioShort:
      'Cada caso se atiende con criterio médico: primero se evalúa, después se propone y se acompaña el seguimiento. [pendiente: años de experiencia del equipo]',
    bioLong: [
      'La atención en Alaria Clínica Estética está a cargo de nuestro equipo médico.',
      'Cada consulta empieza con tu historial, tus objetivos y una revisión de contraindicaciones. Solo después se decide si un tratamiento tiene sentido en tu caso.',
      '[dato médico pendiente: trayectoria del equipo y áreas de especial interés]',
    ],
    credentials: [
      '[dato médico pendiente: títulos y universidad del profesional médico responsable]',
      '[dato médico pendiente: número de colegiado del profesional responsable]',
      '[dato médico pendiente: certificaciones en medicina estética]',
      '[dato médico pendiente: formación en procedimientos específicos]',
    ],
  },
};

/** `short` es la etiqueta de la barra inferior móvil. */
export const nav = [
  { label: 'Inicio', short: 'Inicio', href: '/' },
  { label: 'Tratamientos', short: 'Tratamientos', href: '/tratamientos/' },
  { label: 'Visítanos', short: 'Visítanos', href: '/visitanos/' },
  { label: 'Solicitar cita', short: 'Agendar', href: '/agendar/' },
];

export const home = {
  eyebrow: 'Alaria Clínica Estética · Guatemala',
  h1: 'Clínica de medicina estética en Guatemala',
  lead: 'En nuestra consulta de medicina estética ofrecemos un enfoque personalizado que combina conocimiento médico y técnicas especializadas para realzar tu belleza natural y cuidar tu piel.',
  ctaPrimary: 'Solicitar mi cita',
  ctaSecondary: 'Escribir por WhatsApp',
  ctaTertiary: 'Ver tratamientos',
  location: 'Zona 10, Ciudad de Guatemala · Atención con cita previa',
  h1Treatments: 'Tratamientos de medicina estética',
  approach: {
    title: 'Cómo trabajamos',
    intro: 'Cuatro principios guían cada consulta en Alaria.',
    pillars: [
      {
        title: 'Valoración médica personalizada',
        text: 'Cada tratamiento comienza conociendo tus necesidades.',
      },
      {
        title: 'Enfoque científico',
        text: 'Procedimientos basados en conocimiento médico y técnicas especializadas.',
      },
      {
        title: 'Resultados naturales',
        text: 'Buscamos armonizar y realzar, sin perder tu esencia.',
      },
      {
        title: 'Seguridad y confianza',
        text: 'Te acompañamos durante todo el proceso.',
      },
    ],
  },
  difference: {
    title: '¿Qué nos hace diferentes?',
    intro: 'Así es cada paso, desde la primera consulta hasta el seguimiento.',
    items: [
      {
        title: 'Valoración médica personalizada',
        text: 'Conocemos tus necesidades, antecedentes y objetivos estéticos, y analizamos tu piel y tu rostro para recomendarte las opciones más adecuadas, con sus beneficios y consideraciones.',
      },
      {
        title: 'Plan y presupuesto antes de empezar',
        text: 'Antes de empezar sabes qué zonas se tratarían, con qué técnica y cuánto costaría. El presupuesto es personalizado y transparente.',
      },
      {
        title: 'Sabes qué producto se usa',
        text: 'Te decimos qué producto se usará antes de cualquier procedimiento. Lo elegimos según tus necesidades, con prioridad en calidad y seguridad.',
      },
      {
        title: 'Revisión después del tratamiento',
        text: 'Revisamos tu evolución y ajustamos el plan si hace falta. [pendiente: fechas de control]',
      },
      {
        title: 'Atención con cita previa',
        text: 'Te esperamos con horario reservado. Confirmas tu hora antes de llegar.',
      },
      {
        title: 'Dudas antes de reservar',
        text: 'Escríbenos por WhatsApp y te orientamos antes de decidir. [pendiente: tiempo de respuesta]',
      },
    ],
    cta: 'Solicitar mi cita',
  },
  doctorTeaser: {
    title: 'Quién te atiende',
    text: 'Evaluamos primero y proponemos después. Un equipo médico te acompaña desde la primera valoración hasta el seguimiento. [dato médico pendiente: años de experiencia]',
    cta: 'Leer más sobre el equipo',
  },
  treatmentsTeaser: {
    seoTitle: 'Tratamientos de medicina estética en Guatemala',
    metaDescription:
      'Armonización facial, toxina botulínica, bioestimuladores de colágeno y calidad de piel en Zona 10, Guatemala. Todos empiezan con una valoración médica.',
    title: 'Tratamientos',
    intro: 'Todo tratamiento empieza con una valoración.',
  },
  faqTeaser: {
    title: 'Preguntas frecuentes',
  },
};

export type Treatment = {
  slug: string;
  number: string;
  name: string;
  short: string;
  seoTitle: string;
  metaDescription: string;
  imageAlt: string;
  /** Información general con fuentes: es lo que Google y los buscadores con IA pueden citar. */
  about: { title: string; paragraphs: string[]; sources: { label: string; url: string }[] };
  intro: string;
  forWho: string[];
  whatToExpect: { step: string; text: string }[];
  facts: { label: string; value: string }[];
  faq: { q: string; a: string }[];
  beforeDeciding: string[];
};

const beforeDeciding = [
  'Requiere valoración médica previa.',
  'Las contraindicaciones se confirman en tu consulta.',
  'Los resultados varían según cada persona.',
];

// El encabezado "Antes de decidir" lo pone la plantilla.
export const treatments: Treatment[] = [
  {
    slug: 'armonizacion-facial',
    number: '01',
    name: 'Armonización facial',
    short: 'Evaluamos proporciones del rostro y definimos qué zonas tienen sentido trabajar.',
    seoTitle: 'Armonización facial en Guatemala',
    metaDescription:
      'Armonización facial en Zona 10, Guatemala, con valoración médica previa. Conoce para quién es, qué esperar y cómo solicitar tu cita.',
    imageAlt: 'Profesional con guantes sostiene el rostro de una paciente, con líneas que marcan el contorno facial',
    about: {
      title: 'Qué es la armonización facial',
      paragraphs: [
        'Es un plan para equilibrar las proporciones del rostro respetando tus rasgos. No es un solo procedimiento: según el caso puede combinar opciones como rellenos dérmicos o toxina botulínica, y a veces lo indicado es no hacer nada.',
        'Los rellenos dérmicos son dispositivos médicos implantables. La FDA señala que su riesgo más serio es la inyección accidental en un vaso sanguíneo, que puede dañar la piel, afectar la visión o causar un derrame cerebral. Por eso no deben comprarse en línea ni aplicarse sin un profesional.',
        'Busca atención médica de inmediato si después de una aplicación tienes dolor inusual, cambios en la visión o la piel se ve blanca, gris o azulada.',
      ],
      sources: [
        { label: 'FDA: rellenos dérmicos', url: 'https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers' },
      ],
    },
    intro:
      'La armonización facial busca un rostro más equilibrado según tus rasgos. Primero revisamos tus proporciones y tus objetivos; el plan se define después.',
    forWho: [
      'Quienes quieren mejorar el equilibrio general del rostro.',
      'Quienes buscan un resultado natural y gradual.',
      'Quienes desean una opinión médica antes de decidir.',
    ],
    whatToExpect: [
      { step: 'Valoración', text: 'Revisamos tu historial, tus objetivos y tus contraindicaciones.' },
      { step: 'Plan', text: 'Te explicamos qué zonas podrían tratarse, con qué técnica y qué resultado es realista.' },
      {
        step: 'Procedimiento',
        text: 'Se realiza en consultorio con los productos que confirmamos contigo. [dato médico pendiente: técnica y productos utilizados]',
      },
      {
        step: 'Seguimiento',
        text: 'Revisamos tu evolución y ajustamos el plan si hace falta. [dato médico pendiente: citas de control]',
      },
    ],
    facts: [
      { label: 'Duración', value: '[dato médico pendiente: duración del procedimiento]' },
      { label: 'Sesiones', value: '[dato médico pendiente: número de sesiones]' },
      { label: 'Recuperación', value: '[dato médico pendiente: tiempo de recuperación y cuidados posteriores]' },
    ],
    faq: [
      {
        q: '¿Cuánto dura el procedimiento?',
        a: 'Depende del plan que definamos en tu valoración. [dato médico pendiente: duración estimada]',
      },
      {
        q: '¿Duele?',
        a: 'La sensibilidad varía según la zona y la persona. Te explicamos las opciones para tu comodidad durante la valoración. [dato médico pendiente: manejo de molestias]',
      },
      {
        q: '¿Se notará?',
        a: 'El objetivo es un resultado natural, pero cada rostro es distinto. Lo revisamos contigo en la valoración.',
      },
    ],
    beforeDeciding,
  },
  {
    slug: 'toxina-botulinica',
    number: '02',
    name: 'Toxina botulínica',
    short: 'Trabajamos líneas de expresión solo si tu valoración lo indica.',
    seoTitle: 'Toxina botulínica en Guatemala',
    metaDescription:
      'Toxina botulínica en Zona 10, Guatemala, con valoración médica previa. Para qué sirve, cuánto dura en general y cómo solicitar tu cita.',
    imageAlt: 'Profesional con guantes revisa la frente de una paciente',
    about: {
      title: 'Qué es la toxina botulínica',
      paragraphs: [
        'Es un medicamento inyectable que relaja temporalmente los músculos que forman las líneas de expresión, como las del entrecejo y las patas de gallo.',
        'Según la Academia Americana de Dermatología, la mayoría de las personas nota el resultado entre 3 y 7 días, y este dura cerca de 3 a 4 meses, a veces más. Casi siempre se puede volver a la mayoría de las actividades de inmediato.',
        'Puede causar hinchazón, dolor o moretones donde se aplica y, con menos frecuencia, caída temporal del párpado. En raras ocasiones se extiende más allá de la zona y causa problemas para tragar o respirar, lo que requiere atención urgente.',
      ],
      sources: [
        { label: 'Academia Americana de Dermatología: toxina botulínica', url: 'https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-overview' },
        { label: 'Kaiser Permanente: toxina botulínica', url: 'https://healthy.kaiserpermanente.org/health-wellness/health-encyclopedia/he.tf6217' },
      ],
    },
    intro:
      'La toxina botulínica se usa en líneas de expresión dinámicas. Antes de proponerla, evaluamos si es la opción adecuada para ti.',
    forWho: [
      'Quienes notan líneas de expresión en frente, entrecejo o contorno de ojos.',
      'Quienes buscan una expresión natural y un plan gradual.',
      'Quienes quieren entender sus alternativas antes de empezar.',
    ],
    whatToExpect: [
      { step: 'Valoración', text: 'Revisamos tus gestos, tu historial y tus contraindicaciones.' },
      { step: 'Plan', text: 'Te explicamos las zonas posibles, las dosis orientativas y el resultado esperado.' },
      {
        step: 'Procedimiento',
        text: 'Se aplica en consultorio, con productos confirmados contigo. [dato médico pendiente: técnica y producto utilizado]',
      },
      {
        step: 'Seguimiento',
        text: 'Revisamos el resultado y ajustamos si hace falta. [dato médico pendiente: fecha de control]',
      },
    ],
    facts: [
      { label: 'Duración', value: '[dato médico pendiente: duración del procedimiento]' },
      { label: 'Sesiones', value: '[dato médico pendiente: número de sesiones y frecuencia]' },
      { label: 'Recuperación', value: '[dato médico pendiente: tiempo para ver el efecto y cuidados posteriores]' },
    ],
    faq: [
      {
        q: '¿Cuánto tarda en notarse el efecto?',
        a: 'En general, la mayoría de las personas nota el resultado entre 3 y 7 días. Varía según la zona y la persona. [dato médico pendiente: tiempo estimado de efecto]',
      },
      {
        q: '¿Duele?',
        a: 'Algunas personas sienten molestias leves durante la aplicación. Te explicamos cómo se maneja en tu valoración. [dato médico pendiente: manejo de molestias]',
      },
      {
        q: '¿Se pierde el efecto?',
        a: 'Sí. En general dura cerca de 3 a 4 meses, a veces más. Te explicamos la frecuencia recomendada según tu plan. [dato médico pendiente: duración del efecto]',
      },
    ],
    beforeDeciding,
  },
  {
    slug: 'bioestimuladores',
    number: '03',
    name: 'Bioestimuladores de colágeno',
    short: 'Pueden apoyar la producción de colágeno de forma gradual.',
    seoTitle: 'Bioestimuladores de colágeno en Guatemala',
    metaDescription:
      'Bioestimuladores de colágeno en Zona 10, Guatemala, con valoración médica previa. Cómo actúan, qué esperar y cómo solicitar tu cita.',
    imageAlt: 'Mujer madura de cabello claro con los ojos cerrados y líneas que marcan la mejilla',
    about: {
      title: 'Qué son los bioestimuladores de colágeno',
      paragraphs: [
        'Son sustancias inyectables, como el ácido poli-L-láctico y la hidroxiapatita de calcio, que estimulan al cuerpo a producir colágeno propio.',
        'Su efecto se construye poco a poco: el producto se degrada de forma gradual mientras se forma colágeno nuevo. Por eso conviene evaluarlos con expectativas de mediano plazo, no como un cambio inmediato.',
        'Cada sustancia actúa de manera distinta y no todas sirven para lo mismo. En tu valoración revisamos si este tipo de tratamiento tiene sentido para ti y cuál sería el adecuado.',
      ],
      sources: [
        { label: 'Corduff y Goldie, Plastic and Reconstructive Surgery Global Open, 2025', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12323983/' },
      ],
    },
    intro:
      'Los bioestimuladores se usan para apoyar la firmeza de la piel de forma gradual. El producto y el número de sesiones dependen de tu valoración.',
    forWho: [
      'Quienes notan pérdida de firmeza o volumen en el rostro.',
      'Quienes prefieren un resultado gradual.',
      'Quienes buscan un plan a mediano plazo.',
    ],
    whatToExpect: [
      { step: 'Valoración', text: 'Revisamos tu piel, tu historial y tus contraindicaciones.' },
      { step: 'Plan', text: 'Te explicamos el producto recomendado, las zonas y el calendario orientativo.' },
      {
        step: 'Procedimiento',
        text: 'Se aplica en consultorio con el producto confirmado. [dato médico pendiente: producto y técnica utilizados]',
      },
      {
        step: 'Seguimiento',
        text: 'Revisamos tu evolución entre sesiones. [dato médico pendiente: intervalo entre sesiones]',
      },
    ],
    facts: [
      { label: 'Duración', value: '[dato médico pendiente: duración del procedimiento]' },
      { label: 'Sesiones', value: '[dato médico pendiente: número de sesiones]' },
      { label: 'Recuperación', value: '[dato médico pendiente: molestias esperables y cuidados posteriores]' },
    ],
    faq: [
      {
        q: '¿Cuándo se notan los resultados?',
        a: 'El efecto es gradual y varía según la persona. [dato médico pendiente: tiempo estimado de resultados]',
      },
      {
        q: '¿Qué productos se usan?',
        a: 'Te informamos qué producto se usará antes de cualquier procedimiento. [dato médico pendiente: productos y registros sanitarios]',
      },
      {
        q: '¿Hay que repetirlo?',
        a: 'Depende del plan. Lo definimos en tu valoración. [dato médico pendiente: frecuencia de mantenimiento]',
      },
    ],
    beforeDeciding,
  },
  {
    slug: 'calidad-de-piel',
    number: '04',
    name: 'Calidad de piel',
    short: 'Tratamientos para textura, hidratación y luminosidad, según tu tipo de piel.',
    seoTitle: 'Calidad de la piel en Guatemala',
    metaDescription:
      'Tratamientos para textura, hidratación y luminosidad de la piel en Zona 10, Guatemala, con valoración médica previa. Solicita tu cita.',
    imageAlt: 'Mujer sonriente con las manos en el rostro y la piel luminosa',
    about: {
      title: 'Qué significa mejorar la calidad de la piel',
      paragraphs: [
        'Es trabajar la textura, los poros, las manchas, la hidratación y la luminosidad. Hay varias opciones y la adecuada depende de tu piel. Estas son dos de las más conocidas; en tu valoración te decimos cuál aplica y cuáles ofrecemos.',
        'Peeling químico: su recuperación depende de la profundidad. Según la Academia Americana de Dermatología, toma de 1 a 7 días en uno superficial, de 7 a 14 en uno medio y de 14 a 21 en uno profundo.',
        'Microneedling: estimula al cuerpo a producir colágeno y se usa en poros, textura irregular, manchas y cicatrices de acné. El resultado aparece gradualmente y el enrojecimiento suele irse entre unos días y una semana.',
        'En ambos casos, proteger la piel del sol es parte del tratamiento: usa protector solar todos los días una vez que la piel sane.',
      ],
      sources: [
        { label: 'Academia Americana de Dermatología: peelings químicos', url: 'https://www.aad.org/public/cosmetic/younger-looking/chemical-peels-faqs' },
        { label: 'Academia Americana de Dermatología: microneedling', url: 'https://www.aad.org/public/cosmetic/scars-stretch-marks/microneedling-fade-scars' },
      ],
    },
    intro:
      'Trabajamos la textura, la hidratación y el aspecto general de la piel. Primero identificamos tu tipo de piel y tus necesidades.',
    forWho: [
      'Quienes notan piel opaca, deshidratada o con textura irregular.',
      'Quienes tienen manchas o cicatrices leves que quieren evaluar.',
      'Quienes buscan un plan de cuidado con criterio médico.',
    ],
    whatToExpect: [
      { step: 'Valoración', text: 'Revisamos tu tipo de piel, tu historial y tus contraindicaciones.' },
      { step: 'Plan', text: 'Te explicamos el tratamiento recomendado y los cuidados en casa.' },
      {
        step: 'Procedimiento',
        text: 'Se realiza en consultorio con los productos confirmados contigo. [dato médico pendiente: técnica y productos utilizados]',
      },
      {
        step: 'Seguimiento',
        text: 'Revisamos tu piel y ajustamos el plan. [dato médico pendiente: sesiones de control]',
      },
    ],
    facts: [
      { label: 'Duración', value: '[dato médico pendiente: duración del procedimiento]' },
      { label: 'Sesiones', value: '[dato médico pendiente: número de sesiones]' },
      {
        label: 'Recuperación',
        value: '[dato médico pendiente: enrojecimiento o descamación esperables y cuidados posteriores]',
      },
    ],
    faq: [
      {
        q: '¿Cuánto tarda la recuperación?',
        a: 'Depende del tratamiento y de tu piel. [dato médico pendiente: tiempo de recuperación por tratamiento]',
      },
      {
        q: '¿Sirve para cualquier tipo de piel?',
        a: 'No necesariamente. Por eso empezamos con una valoración de tu piel. [dato médico pendiente: tipos de piel no indicados]',
      },
      {
        q: '¿Qué cuidados debo tener después?',
        a: 'Te damos instrucciones por escrito en cada sesión. [dato médico pendiente: protocolo de cuidados posteriores]',
      },
    ],
    beforeDeciding,
  },
];

export const faq = [
  {
    q: '¿Qué pasa en la primera cita?',
    a: 'Realizamos una valoración médica personalizada en la que conocemos tus necesidades, antecedentes y objetivos estéticos. Evaluamos las características de tu piel y rostro para recomendarte las opciones más adecuadas para ti, explicando sus beneficios y posibles consideraciones.',
  },
  {
    q: '¿Los tratamientos son dolorosos? ¿Necesito tiempo de recuperación?',
    a: 'La sensación y el tiempo de recuperación dependen del procedimiento realizado. Algunos tratamientos generan molestias leves y transitorias, mientras que otros pueden requerir cuidados específicos. Te orientaremos sobre qué esperar antes y después de cada tratamiento.',
  },
  {
    q: '¿Los resultados se verán naturales?',
    a: 'Nuestro objetivo es realzar tu belleza respetando tus rasgos y proporciones. Buscamos resultados armónicos y naturales, adaptados a tus características faciales y expectativas.',
  },
  {
    q: '¿Qué productos utilizan?',
    a: 'Trabajamos con productos de uso médico-estético, seleccionados según las necesidades de cada paciente, priorizando su calidad, procedencia y seguridad. Te informaremos sobre el producto indicado para tu tratamiento.',
  },
  {
    q: '¿Cómo reservo mi valoración?',
    a: 'Llena el formulario de reserva o escríbenos por WhatsApp. Te confirmamos fecha y hora. [pendiente: tiempo de respuesta]',
  },
  {
    q: '¿Cuál es el precio de cada tratamiento?',
    a: 'El costo depende del tratamiento indicado, las áreas a tratar y las necesidades individuales de cada paciente. Después de tu valoración, te proporcionaremos un presupuesto personalizado y transparente. [pendiente: costo de la valoración o si es gratuita]',
  },
  {
    q: '¿Dónde está Alaria Clínica Estética?',
    a: 'En el Edificio Renovati, Torre 2, 5.º nivel, clínica 508, en la 2a Calle 6-24 de la Zona 10, Ciudad de Guatemala. Atendemos con cita previa.',
  },
  {
    q: '¿Cuál es el horario de atención?',
    a: 'De lunes a viernes de 9:00 a. m. a 5:00 p. m., y los sábados de 9:00 a. m. a 1:00 p. m.',
  },
  {
    q: '¿Qué tratamientos ofrecen?',
    a: 'Armonización facial, toxina botulínica, bioestimuladores de colágeno y tratamientos para la calidad de la piel. Todos empiezan con una valoración médica.',
  },
];

export const results = {
  title: 'Resultados',
  intro:
    'Mostramos casos solo con autorización escrita de cada paciente. Cada caso es distinto, y los resultados varían.',
  beforeAfter: {
    title: 'Antes y después',
    emptyState: 'Pronto compartiremos casos con autorización de cada paciente.',
    consentNote:
      'Solo publicamos fotografías con consentimiento escrito y sin rasgos que permitan identificarte. Puedes pedir que retiremos la tuya en cualquier momento.',
  },
  testimonials: {
    title: 'Opiniones de pacientes',
    emptyState: 'Pronto compartiremos opiniones de pacientes que nos autoricen.',
    googleCta: 'Ver reseñas en Google [pendiente: enlace al perfil de Google Business]',
  },
};

export const visit = {
  title: 'Visítanos',
  seoTitle: 'Dirección y horario en Zona 10, Guatemala',
  metaDescription:
    'Alaria Clínica Estética: Edificio Renovati, Torre 2, clínica 508, Zona 10, Ciudad de Guatemala. Lunes a viernes de 9 a 17 h y sábado de 9 a 13 h.',
  intro: 'Te esperamos con cita previa en el Edificio Renovati, Zona 10. Confirma tu horario antes de llegar.',
  // Una línea por renglón en la tarjeta de Visítanos.
  address: ['2a Calle 6-24, Zona 10', 'Edificio Renovati, Torre 2', '5.º nivel, clínica 508', 'Ciudad de Guatemala'],
  mapsQuery: '2a Calle 6-24, Zona 10, Edificio Renovati, Ciudad de Guatemala',
  hours: [
    { day: 'Lunes a viernes', time: '9:00 a. m. – 5:00 p. m.', opens: '09:00', closes: '17:00', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
    { day: 'Sábado', time: '9:00 a. m. – 1:00 p. m.', opens: '09:00', closes: '13:00', days: ['Saturday'] },
  ],
  contactNote: 'Para cambios de cita, escríbenos por WhatsApp, llámanos o envíanos un correo.',
  // Código postal y coordenadas del Edificio Renovati según Google Maps.
  postalCode: '01009',
  geo: { latitude: 14.6115718, longitude: -90.5099459 },
  phone: '+502 3104 5178',
  email: 'alariaclinicaestetica@gmail.com',
};

export const booking = {
  title: 'Solicita tu cita',
  seoTitle: 'Solicita tu cita de valoración en Guatemala',
  metaDescription:
    'Elige día y hora para tu valoración en Alaria Clínica Estética, Zona 10, Guatemala. La clínica revisa tu solicitud y te confirma la cita.',
  intro:
    'Elige el día y la hora que prefieras y déjanos tus datos. Revisamos tu solicitud y te confirmamos la cita.',
  // URL de la aplicación web de Apps Script (apps-script/). No es un secreto: identifica el servicio.
  endpoint: 'https://script.google.com/macros/s/AKfycbxURul0kQ9DUgxU4hIKaVT8s7xh58jKRZF4tsDEtvEoTJlCv44wBCiIS-ebThtP3wHn/exec',
  picker: {
    dayLegend: 'Elige el día',
    timeLegend: 'Elige la hora',
    detailsLegend: 'Déjanos tus datos',
    timezone: 'Los horarios están en hora de Guatemala.',
    loading: 'Cargando horarios disponibles…',
    noScript: 'Para ver los horarios necesitas JavaScript. También puedes escribirnos por WhatsApp.',
    loadError: 'No pudimos cargar los horarios. Inténtalo de nuevo o escríbenos por WhatsApp.',
    retry: 'Reintentar',
    empty: 'Por ahora no hay horarios disponibles. Escríbenos por WhatsApp y te ayudamos.',
    prevMonth: 'Mes anterior',
    nextMonth: 'Mes siguiente',
    selected: 'Tu solicitud:',
    pendingNote: 'La cita queda confirmada cuando la clínica la acepte.',
    extras: 'Agregar tratamiento o comentario (opcional)',
    stepOf: 'Paso {n} de 3:',
  },
  form: {
    name: 'Nombre completo',
    phone: 'Teléfono o WhatsApp',
    email: 'Correo electrónico (recomendado)',
    emailHint: 'Con tu correo recibes la confirmación, un recordatorio y la opción de cancelar.',
    followup: 'Una semana después de mi cita, recuérdenme agendar mi control.',
    treatment: 'Tratamiento de interés',
    message: 'Cuéntanos qué te preocupa',
    submit: 'Solicitar mi cita',
    sending: 'Enviando tu solicitud…',
    error: 'No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.',
    slotTaken: 'Esa hora se acaba de ocupar. Elige otra, por favor.',
    rateLimited: 'Recibimos varias solicitudes con estos datos. Escríbenos por WhatsApp y te ayudamos.',
    offline:
      'Sin conexión. Tu solicitud no se envió. Intenta de nuevo cuando vuelvas a estar en línea o escríbenos por WhatsApp.',
    privacy: 'Usamos tus datos solo para agendar y preparar tu valoración.',
    verifyTitle: 'Confirma tu teléfono',
    verifySent: 'Te enviamos un código de 6 dígitos por WhatsApp al {phone}. Escríbelo aquí para enviar tu solicitud.',
    verifyLabel: 'Código de WhatsApp',
    verifySubmit: 'Confirmar y enviar solicitud',
    verifyChecking: 'Confirmando…',
    verifyResend: 'Enviar otro código',
    verifyResent: 'Te enviamos un código nuevo.',
    verifyWrong: 'El código no coincide o ya venció. Revísalo o pide otro.',
    verifyFormat: 'Escribe los 6 dígitos del código.',
    verifySendFailed: 'No pudimos enviarte el código por WhatsApp. Escríbenos por WhatsApp y te ayudamos.',
    verifyHuman: 'No pudimos comprobar que la solicitud la haces tú. Inténtalo de nuevo o escríbenos por WhatsApp.',
  },
  confirmation: {
    title: 'Recibimos tu solicitud',
    pending: 'Aún no está confirmada: apartamos la hora mientras la clínica la revisa.',
    nextTitle: 'Qué sigue',
    next: [
      'La clínica revisa tu solicitud.',
      'Te avisamos si la cita queda confirmada o si hace falta otra hora.',
      'Si se confirma, te esperamos en Edificio Renovati, Torre 2, clínica 508.',
    ],
    contactEmail: 'Te escribiremos a {email}.',
    contactPhone: 'Te escribiremos al {phone}.',
    whatsapp: 'Escribir por WhatsApp',
    whatsappMessage: 'Hola, soy {name}. Acabo de solicitar una cita en Alaria para el {when}',
    directions: 'Cómo llegar',
    again: 'Solicitar otra cita',
  },
  validation: {
    required: 'Este campo es obligatorio.',
    slot: 'Elige un día y una hora.',
    email: 'Escribe un correo válido, por ejemplo nombre@correo.com.',
    phone: 'Escribe un número de 8 dígitos, por ejemplo 5555 5555.',
  },
  whatsappAlt: '¿Prefieres hablar primero? Escríbenos por WhatsApp.',
};

export const footer = {
  hours: 'Lunes a viernes, 9:00 a. m. a 5:00 p. m. · Sábado, 9:00 a. m. a 1:00 p. m.',
  note: 'Alaria Clínica Estética. Medicina estética con criterio médico.',
  legal: '© 2026 Alaria Clínica Estética.',
  // Cada línea solo se publica completa: sin el número no dice nada.
  credentials: [
    'Médico responsable: colegiado activo n.º [pendiente: número de colegiado].',
    'Licencia sanitaria MSPAS n.º [pendiente: número de licencia sanitaria].',
  ],
  privacyLink: 'Aviso de privacidad',
};

// Borrador de aviso de privacidad. Guatemala no tiene aún ley general de protección de datos
// (iniciativa 6464 en trámite, 2026); este texto debe revisarlo un abogado antes de darlo por final.
export const privacy = {
  title: 'Aviso de privacidad',
  intro:
    'Te explicamos qué datos pedimos, para qué los usamos y cómo puedes pedir que los corrijamos o los borremos.',
  updated: 'Última actualización: noviembre de 2026. [pendiente: revisión legal]',
  sections: [
    {
      title: 'Quién es responsable de tus datos',
      paragraphs: [
        'Alaria Clínica Estética, con domicilio en 2a Calle 6-24, Zona 10, Edificio Renovati, Torre 2, 5.º nivel, clínica 508, Ciudad de Guatemala. Para cualquier asunto sobre tus datos escríbenos a alariaclinicaestetica@gmail.com, llámanos al +502 3104 5178 o contáctanos por WhatsApp.',
      ],
    },
    {
      title: 'Qué datos pedimos',
      paragraphs: [
        'Al reservar tu valoración te pedimos nombre, teléfono o WhatsApp y, si quieres, correo electrónico, el tratamiento que te interesa y un comentario. Te recomendamos no escribir información médica detallada en el formulario: la revisamos contigo en consulta.',
        site.analytics.websiteId
          ? 'Contamos visitas y clics con Umami, sin cookies y sin identificarte. Este sitio no usa cookies publicitarias.'
          : 'Este sitio no usa herramientas de analítica ni cookies publicitarias.',
      ],
    },
    {
      title: 'Para qué los usamos',
      paragraphs: [
        'Solo para confirmar, cambiar o recordarte tu cita y preparar tu valoración y, si lo autorizas en el formulario, para recordarte agendar tu control una semana después. No vendemos ni cedemos tus datos, y no te enviaremos publicidad sin tu permiso.',
      ],
    },
    {
      title: 'Servicios que nos ayudan',
      paragraphs: [
        'Para gestionar tus solicitudes usamos servicios externos que pueden guardar los datos fuera de Guatemala: Google (Calendar y Gmail, para la agenda y los avisos de tu cita) y WhatsApp (mensajes). El proveedor que aloja este sitio puede registrar datos técnicos, como la dirección IP, para su funcionamiento y seguridad.',
      ],
    },
    {
      title: 'Cuánto tiempo los guardamos',
      paragraphs: [
        'Los datos de una reserva se conservan mientras sean necesarios para atenderte. [pendiente: plazo de conservación]',
        'Tu expediente clínico se maneja aparte, con la confidencialidad y el secreto profesional que exige la práctica médica.',
      ],
    },
    {
      title: 'Tus derechos',
      paragraphs: [
        'Puedes pedirnos en cualquier momento ver, corregir o borrar tus datos de reserva, o retirar el permiso para publicar una fotografía tuya. Respondemos tu solicitud por el mismo medio por el que nos escribas.',
      ],
    },
  ],
};
