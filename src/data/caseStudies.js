// Fuente única de verdad para los casos de éxito del portafolio.
// Agregar un cliente nuevo = agregar un objeto aquí. El teaser en /portafolio,
// la página de detalle /portafolio/[slug] y las tarjetas del grid se generan
// automáticamente a partir de estos datos — no hay que tocar HTML a mano.

const p = (file) => `portfolio/${file}`;

export const caseStudies = [
  {
    slug: 'elite-academia',
    name: 'Elite Academia',
    tagline: 'Cobertura institucional, diseño gráfico y presencia de marca para las sedes y cursos de la academia.',
    metaTags: ['Eventos', 'Diseño gráfico', 'Formación'],
    cover: { file: p('elite-04.jpg'), alt: 'Presencia de marca de Elite Academia como patrocinante en un evento de Gadema' },
    stats: [
      { value: '3+', label: 'Eventos cubiertos' },
      { value: '8+', label: 'Piezas gráficas' },
      { value: '3', label: 'Sedes (Machiques, Tovar, La Grita)' },
      { value: 'Gadema', label: 'Evento patrocinado' }
    ],
    challenge: 'Elite Academia necesitaba una cobertura visual que reflejara la seriedad de una institución educativa, sin perder la calidez de sus actividades con estudiantes y familias — y, además, un flujo constante de piezas gráficas (afiches de cursos, pendones, contenido para redes) para sus distintas sedes.',
    whatWeDid: [
      'GICADI Creative acompañó a Elite Academia en momentos clave de su crecimiento institucional: fotografía de eventos, presencia de marca en cada actividad y producción visual para procesos de graduación y talleres. Cubrimos también su participación como patrocinante en un evento de Gadema, sumando visibilidad institucional a la academia.',
      'En paralelo, producimos el material gráfico recurrente de la academia: afiches de cursos por sede (Machiques, Tovar, La Grita), pendones ejecutivos para exhibición física, y contenido para redes sociales con la identidad visual de Elite — desde anuncios de inicio de clases hasta piezas motivacionales y educativas.',
      'El resultado es un archivo visual consistente que la academia utiliza tanto en redes como en material institucional, reforzando su imagen frente a padres, estudiantes y aliados.'
    ],
    gallery: [
      { file: p('elite-02.jpg'), alt: 'Equipo de GICADI Creative junto al personal de Elite Academia' },
      { file: p('elite-01.jpg'), alt: 'Presencia de marca de Elite Academia en evento institucional' },
      { file: p('elite-03.jpg'), alt: 'Representante de GICADI Creative en curso de Marketing Digital de Elite Academia' },
      { file: p('elite-flyer-afiches.jpg'), alt: 'Afiches de cursos de Elite Academia para las sedes de Machiques y Tovar' },
      { file: p('elite-05.jpg'), alt: 'Presentación institucional de Elite Academia ante el público' },
      { file: p('elite-06.jpg'), alt: 'Vocera de Elite Academia hablando frente a los asistentes' },
      { file: p('elite-flyer-pendon-azul.jpg'), alt: 'Pendones ejecutivos de Elite Academia, Grupo Educativo Elite C.A.' },
      { file: p('elite-07.jpg'), alt: 'Equipo de GICADI Creative en evento de Elite Academia' }
    ],
    ctaHeading: '¿Buscas una cobertura así para tu institución?',
    ctaText: 'Hablemos de cómo darle a tus eventos ese mismo nivel de presencia de marca.',
    teaser: {
      paragraphs: [
        'GICADI Creative ha acompañado a Elite Academia en momentos clave de su crecimiento institucional: desde su apertura de curso hasta su participación como patrocinante en un evento de Gadema. Nuestro trabajo con ellos combina cobertura fotográfica de eventos, presencia de marca en cada actividad y producción visual para sus procesos de graduación y talleres.',
        'También producimos su material gráfico recurrente: afiches de cursos por sede, pendones ejecutivos y contenido para redes sociales, manteniendo una sola identidad visual en todos sus puntos de atención.'
      ],
      gallery: [
        { file: p('elite-02.jpg'), alt: 'Equipo de GICADI Creative junto al personal de Elite Academia' },
        { file: p('elite-04.jpg'), alt: 'Presencia de marca de Elite Academia como patrocinante en un evento de Gadema' },
        { file: p('elite-flyer-afiches.jpg'), alt: 'Afiches de cursos de Elite Academia para las sedes de Machiques y Tovar' },
        { file: p('elite-flyer-pendon-verde.jpg'), alt: 'Pendón ejecutivo de Elite Academia, formación académica de alto impacto' }
      ],
      ctaSecondary: 'Quiero un caso así para mi marca'
    }
  },

  {
    slug: 'techno-king',
    name: 'Techno King',
    tagline: 'Producción integral de la apertura de tienda: imagen de marca, logística del evento y cobertura fotográfica completa.',
    metaTags: ['Apertura de marca', 'Event Planning', 'Cobertura fotográfica'],
    cover: { file: p('technoking-05.jpg'), alt: 'Equipo completo de Techno King frente a la fachada de la tienda' },
    stats: [
      { value: '21 mar 2025', label: 'Fecha de apertura' },
      { value: '5', label: 'Momentos clave cubiertos' },
      { value: '1', label: 'Aliado reconocido' },
      { value: '100%', label: 'Producción en sitio' }
    ],
    challenge: 'Techno King necesitaba que su apertura de tienda transmitiera desde el primer minuto la identidad de marca completa: uniformes, ambientación, backdrop y logística del corte de cinta, todo coordinado el mismo día.',
    whatWeDid: [
      'GICADI Creative estuvo a cargo de la producción integral del evento: desde la imagen de marca del equipo hasta la logística del corte de cinta y la cobertura fotográfica de toda la jornada, incluyendo el reconocimiento a aliados como ECO Soluciones. El equipo de GICADI Creative coordinó cada detalle en sitio durante la apertura.',
      'El resultado fue un lanzamiento con identidad visual consistente en cada detalle — del backdrop a los uniformes — que hoy Techno King sigue usando como referencia de marca en sus redes.'
    ],
    gallery: [
      { file: p('technoking-03.jpg'), alt: 'Equipo de Techno King aplaudiendo durante el corte de cinta de apertura' },
      { file: p('technoking-01.jpg'), alt: 'Representantes de Techno King frente al backdrop de marca' },
      { file: p('technoking-04.jpg'), alt: 'Equipo de GICADI Creative junto a Techno King durante la entrega de certificados' },
      { file: p('technoking-02.jpg'), alt: 'Equipo de Techno King brindando por la apertura' }
    ],
    ctaHeading: '¿Tu marca tiene una apertura próxima?',
    ctaText: 'Hablemos de cómo darle ese mismo nivel de producción a tu lanzamiento.',
    teaser: {
      paragraphs: [
        'GICADI Creative estuvo a cargo de la producción integral de la apertura de Techno King: desde la imagen de marca del equipo hasta la logística del corte de cinta y la cobertura fotográfica de todo el evento, incluyendo el reconocimiento a aliados como ECO Soluciones. El equipo de GICADI Creative coordinó cada detalle en sitio durante la jornada.',
        'El resultado fue un lanzamiento con identidad visual consistente en cada detalle — del backdrop a los uniformes — que hoy Techno King sigue usando como referencia de marca en sus redes.'
      ],
      gallery: [
        { file: p('technoking-04.jpg'), alt: 'Equipo de GICADI Creative junto a Techno King durante la entrega de certificados' },
        { file: p('technoking-03.jpg'), alt: 'Equipo de Techno King aplaudiendo durante el corte de cinta de apertura' },
        { file: p('technoking-05.jpg'), alt: 'Equipo completo de Techno King frente a la fachada de la tienda' },
        { file: p('technoking-01.jpg'), alt: 'Representantes de Techno King frente al backdrop de marca' }
      ],
      layoutVariant: 'landscape',
      ctaSecondary: 'Quiero un lanzamiento así para mi marca'
    }
  },

  {
    slug: 'eco-soluciones',
    name: 'ECO Soluciones',
    tagline: 'Ambientación, cobertura fotográfica y merchandising de campaña para la apertura de su local.',
    metaTags: ['Apertura de marca', 'Merchandising', 'Cobertura fotográfica'],
    cover: { file: p('ecosoluciones-05.jpg'), alt: 'Equipo de ECO Soluciones frente a su local en el día de apertura' },
    stats: [
      { value: '1', label: 'Local inaugurado' },
      { value: '5', label: 'Piezas fotográficas' },
      { value: '1', label: 'Campaña de uniformes' },
      { value: 'Zulia', label: 'Cobertura local' }
    ],
    challenge: 'Para la apertura de su local de papelería, centro de fotocopiado y sublimación, ECO Soluciones necesitaba una ambientación de marca, cobertura del evento y una pieza de merchandising que su equipo pudiera usar ese mismo día.',
    whatWeDid: [
      'GICADI Creative diseñó la ambientación del local con globos de marca, coordinó la cobertura fotográfica del corte de cinta y produjo las entrevistas en vivo con el equipo el día del lanzamiento.',
      'También trabajamos el merchandising del equipo: uniformes con la identidad de campaña "Solución a la vista" y sus redes sociales impresas directamente en la pieza, para que cada integrante fuera una extensión de la marca ese día.'
    ],
    gallery: [
      { file: p('ecosoluciones-05.jpg'), alt: 'Equipo de ECO Soluciones frente a su local en el día de apertura' },
      { file: p('ecosoluciones-01.jpg'), alt: 'Globo con el logotipo de ECO Soluciones en la ambientación de apertura' },
      { file: p('ecosoluciones-02.jpg'), alt: 'Uniforme del equipo con la campaña Solución a la vista' },
      { file: p('ecosoluciones-03.jpg'), alt: 'Entrevista al equipo de ECO Soluciones durante la apertura' },
      { file: p('ecosoluciones-04.jpg'), alt: 'Cobertura de entrevistas en la apertura de ECO Soluciones' }
    ],
    reels: [
      { file: 'reels/reel-eco-soluciones-apertura.jpg', alt: 'Resumen en video de la apertura de la nueva sede de ECO Soluciones', url: 'https://www.instagram.com/p/C--oF1qpoAl/', video: '/videos/reel-eco-soluciones-apertura.mp4' },
      { file: 'reels/reel-eco-soluciones-continuacion.jpg', alt: 'Continuación del video resumen de la apertura de ECO Soluciones', url: 'https://www.instagram.com/p/C-_HUYXpiWY/', video: '/videos/reel-eco-soluciones-continuacion.mp4' }
    ],
    ctaHeading: '¿Tu negocio abre pronto sus puertas?',
    ctaText: 'Hablemos de cómo darle a tu apertura ese mismo nivel de cuidado.',
    teaser: {
      paragraphs: [
        'Para la apertura de ECO Soluciones — papelería, centro de fotocopiado y sublimación — GICADI Creative diseñó la ambientación del local con globos de marca, coordinó la cobertura fotográfica del corte de cinta y produjo las entrevistas en vivo con el equipo el día del lanzamiento.',
        'También trabajamos el merchandising del equipo: uniformes con la identidad de campaña "Solución a la vista" y sus redes sociales impresas directamente en la pieza, para que cada integrante fuera una extensión de la marca ese día.'
      ],
      gallery: [
        { file: p('ecosoluciones-05.jpg'), alt: 'Equipo de ECO Soluciones frente a su local en el día de apertura' },
        { file: p('ecosoluciones-01.jpg'), alt: 'Globo con el logotipo de ECO Soluciones en la ambientación de apertura' },
        { file: p('ecosoluciones-03.jpg'), alt: 'Entrevista al equipo de ECO Soluciones durante la apertura' },
        { file: p('ecosoluciones-04.jpg'), alt: 'Cobertura de entrevistas en la apertura de ECO Soluciones' }
      ],
      ctaSecondary: 'Quiero una apertura así para mi negocio'
    }
  },

  {
    slug: 'the-new-era',
    name: 'The New Era',
    tagline: 'Diseño y facilitación de un taller presencial de comunicación y presencia personal en Rosario de Perijá.',
    metaTags: ['Formación', 'Oratoria & comunicación', 'Rosario de Perijá'],
    cover: { file: p('newera-02.jpg'), alt: 'Fundadora de GICADI Creative dictando el taller The New Era en Rosario de Perijá' },
    stats: [
      { value: 'The New Era', label: 'Nombre del taller' },
      { value: 'Rosario de Perijá', label: 'Sede del evento' },
      { value: 'Comunicación', label: 'Eje temático' },
      { value: 'Zulia', label: 'Alcance regional' }
    ],
    challenge: 'Muchos emprendedores y profesionales dominan su oficio, pero no saben comunicarlo con claridad frente a una audiencia. "The New Era" nació para cerrar esa brecha: un espacio práctico para perder el miedo escénico y aprender a proyectar seguridad al hablar.',
    whatWeDid: [
      'La fundadora de GICADI Creative diseñó y dictó este taller presencial en Rosario de Perijá, con dinámicas en vivo sobre claridad, consciencia y conexión con la audiencia — llevando a los participantes a practicar frente al grupo en un ambiente cercano, apoyado con material audiovisual proyectado en cada sesión.',
      'Más que una charla teórica, el taller combinó ejercicios prácticos de oratoria con momentos de reflexión sobre cómo cada persona comunica su marca personal o profesional al mundo.'
    ],
    gallery: [
      { file: p('newera-04.jpg'), alt: 'Fundadora de GICADI Creative explicando una dinámica sobre comunicación durante el taller' },
      { file: p('newera-06.jpg'), alt: 'Fundadora de GICADI Creative hablando frente a una proyección sobre comunicación' },
      { file: p('newera-03.jpg'), alt: 'Fundadora de GICADI Creative dirigiéndose a los asistentes del taller' },
      { file: p('newera-05.jpg'), alt: 'Momento de cercanía con la audiencia durante el taller The New Era' },
      { file: p('newera-01.jpg'), alt: 'Participante trabajando en laptop durante una dinámica del taller' }
    ],
    ctaHeading: '¿Quieres un taller así para tu equipo o comunidad?',
    ctaText: 'Hablemos de cómo llevar esta experiencia de comunicación a tu grupo.',
    teaser: {
      paragraphs: [
        '"The New Era" fue un taller presencial de comunicación y oratoria dictado por la fundadora de GICADI Creative en Rosario de Perijá, enfocado en ayudar a los participantes a perder el miedo escénico y comunicar con claridad frente a una audiencia.',
        'Diseñamos y facilitamos el contenido completo: dinámicas prácticas, material audiovisual proyectado en vivo y espacios de práctica frente al grupo, para que cada asistente saliera con herramientas reales de comunicación.'
      ],
      gallery: [
        { file: p('newera-02.jpg'), alt: 'Fundadora de GICADI Creative dictando el taller The New Era' },
        { file: p('newera-04.jpg'), alt: 'Dinámica sobre comunicación durante el taller The New Era' },
        { file: p('newera-06.jpg'), alt: 'Fundadora de GICADI Creative hablando frente a una proyección sobre comunicación' },
        { file: p('newera-01.jpg'), alt: 'Participante trabajando en laptop durante el taller The New Era' }
      ]
      // Sin ctaSecondary: este caso solo muestra "Ver caso completo", igual que en el sitio original.
    }
  },

  {
    slug: 'casa-hefziba',
    name: 'Casa Hefzibá',
    tagline: 'Diseño gráfico recurrente para las campañas y encuentros de la congregación.',
    metaTags: ['Diseño gráfico', 'Piezas para eventos', 'Cliente recurrente'],
    // Es una colección de piezas gráficas (flyers), no cobertura fotográfica de eventos:
    // su página de detalle usa galería sin recorte (contain) en vez de crop 4:3.
    layout: 'flyers',
    // Ya no se muestra en la sección de "casos de éxito" (teaser wall) de /portafolio —
    // solo queda como card en "Colecciones", igual que Workshop Cre-Activos / Gonder Route.
    showTeaser: false,
    cover: { file: p('hefziba-mujeres-resilientes.jpg'), alt: 'Afiche del encuentro "Mujeres Resilientes" de Casa Hefzibá' },
    stats: [
      { value: '7+', label: 'Piezas gráficas' },
      { value: '4', label: 'Campañas distintas' },
      { value: '100%', label: 'Cliente recurrente' },
      { value: 'Zulia', label: 'Alcance regional' }
    ],
    challenge: 'Casa Hefzibá necesitaba una línea gráfica constante para sus distintos encuentros y campañas — desde reuniones de hombres y mujeres hasta el servicio dominical semanal — manteniendo una identidad visual reconocible en cada pieza, sin caer en la repetición.',
    whatWeDid: [
      'GICADI Creative diseña de forma recurrente el material gráfico de Casa Hefzibá para cada campaña: el encuentro de mujeres "Mujeres Resilientes", la serie "Forja 2 Para Guerra" para la reunión de hombres (con múltiples piezas: portada, versículo y llamado a la acción), la identidad semanal de "Domingo" para el servicio dominical, la pieza de mensaje "Carne vs Espíritu" y el encuentro de parejas "¿Casados o Cansados?".',
      'Cada campaña tiene su propia paleta y tratamiento visual, pero todas comparten una misma calidad de ejecución — así la congregación reconoce el trabajo de Casa Hefzibá sin importar el tema del encuentro.'
    ],
    gallery: [
      { file: p('hefziba-mujeres-resilientes.jpg'), alt: 'Afiche del encuentro "Mujeres Resilientes" de Casa Hefzibá' },
      { file: p('hefziba-forja2-cover.jpg'), alt: 'Portada de la campaña "Forja 2 Para Guerra", reunión de hombres de valor' },
      { file: p('hefziba-forja2-versiculo.jpg'), alt: 'Pieza de versículo bíblico de la campaña "Forja 2 Para Guerra"' },
      { file: p('hefziba-forja2-despierta.jpg'), alt: 'Pieza "Despierta" de la campaña "Forja 2 Para Guerra"' },
      { file: p('hefziba-domingo.jpg'), alt: 'Identidad gráfica del servicio dominical "Domingo" de Casa Hefzibá' },
      { file: p('hefziba-carne-vs-espiritu.jpg'), alt: 'Afiche del mensaje "Carne vs Espíritu" de Casa Hefzibá' },
      { file: p('hefziba-casados-cansados.jpg'), alt: 'Afiche del encuentro de parejas "¿Casados o Cansados?" de Casa Hefzibá' }
    ],
    ctaHeading: '¿Tu congregación o marca necesita una línea gráfica constante?',
    ctaText: 'Hablemos de cómo darle a tus campañas esa misma consistencia visual, encuentro tras encuentro.',
    teaser: {
      paragraphs: [
        'GICADI Creative diseña de forma recurrente el material gráfico de Casa Hefzibá: desde el encuentro de mujeres "Mujeres Resilientes" hasta la serie "Forja 2 Para Guerra" para la reunión de hombres, pasando por la identidad semanal del servicio dominical y encuentros temáticos como "¿Casados o Cansados?".',
        'Cada campaña tiene su propia paleta y tratamiento visual, manteniendo siempre la misma calidad de ejecución — así la congregación reconoce el trabajo de Casa Hefzibá sin importar el tema del encuentro.'
      ],
      gallery: [
        { file: p('hefziba-mujeres-resilientes.jpg'), alt: 'Afiche del encuentro "Mujeres Resilientes" de Casa Hefzibá' },
        { file: p('hefziba-forja2-cover.jpg'), alt: 'Portada de la campaña "Forja 2 Para Guerra", reunión de hombres de valor' },
        { file: p('hefziba-domingo.jpg'), alt: 'Identidad gráfica del servicio dominical "Domingo" de Casa Hefzibá' },
        { file: p('hefziba-casados-cansados.jpg'), alt: 'Afiche del encuentro de parejas "¿Casados o Cansados?" de Casa Hefzibá' }
      ],
      ctaSecondary: 'Quiero una línea gráfica así para mis campañas'
    }
  },

  {
    // NOTA PARA EL CLIENTE: este caso es nuevo, generado a partir de las piezas
    // que ya existían sueltas en el sitio (antes vivían en staticListings.js sin
    // página propia). El copy es breve e intencionalmente conservador: no inventa
    // datos que no estén en el material original. Revisar antes de publicar.
    slug: 'workshop-cre-activos',
    name: 'Workshop Cre-Activos 2025',
    tagline: 'Piezas gráficas y merchandising para el workshop de comunicación en Rosario de Perijá.',
    metaTags: ['Diseño gráfico', 'Merchandising', 'Rosario de Perijá'],
    layout: 'flyers',
    showTeaser: false,
    cover: { file: p('workshop-cover.jpg'), alt: 'Portada del Workshop Cre-Activos 2025, serie VIEW' },
    stats: [
      { value: '3', label: 'Piezas gráficas' },
      { value: '2025', label: 'Edición del workshop' },
      { value: 'Rosario de Perijá', label: 'Sede del evento' }
    ],
    challenge: 'El Workshop Cre-Activos 2025 necesitaba una identidad visual propia para su edición en Rosario de Perijá: una portada de campaña, piezas de comunicación y merchandising para los participantes.',
    whatWeDid: [
      'Diseñamos la portada de la serie "VIEW" para el workshop y la pieza de campaña "Al Servicio del Reino", pensada para difusión en redes sociales.',
      'Sumamos el diseño de la camiseta oficial del evento, entregada a los participantes como parte del merchandising.'
    ],
    gallery: [
      { file: p('workshop-cover.jpg'), alt: 'Portada del Workshop Cre-Activos 2025, serie VIEW' },
      { file: p('workshop-poster-servicio.jpg'), alt: 'Poster de campaña "Al Servicio del Reino" para el Workshop Cre-Activos' },
      { file: p('workshop-tshirt.jpg'), alt: 'Mockup de camiseta con el diseño "Al Servicio del Reino" del Workshop Cre-Activos' }
    ],
    reels: [
      { file: 'reels/reel-workshop-creativo.jpg', alt: 'Reel de campaña "Al Servicio del Reino" del Workshop Cre-Activos 2025', url: 'https://www.instagram.com/p/DQHei-djLJz/', video: '/videos/reel-workshop-creativo.mp4' }
    ],
    ctaHeading: '¿Tu próximo workshop o evento necesita este mismo cuidado visual?',
    ctaText: 'Hablemos de las piezas gráficas y el merchandising de tu próxima actividad.'
  },

  {
    // Mismo criterio que Workshop Cre-Activos: caso nuevo a partir de piezas sueltas
    // ya existentes. Copy conservador, a revisar con la clienta antes de publicar.
    slug: 'the-gonder-route',
    name: 'The Gonder Route',
    tagline: 'Piezas de campaña y merchandising para marca de indumentaria outdoor.',
    metaTags: ['Diseño gráfico', 'Merchandising', 'Marca outdoor'],
    layout: 'flyers',
    showTeaser: false,
    cover: { file: p('gonder-poster-hiking.jpg'), alt: 'Poster de campaña "No lo pienses mucho, acciona" de The Gonder Route' },
    stats: [
      { value: '3', label: 'Piezas gráficas' },
      { value: '2', label: 'Campañas de temporada' }
    ],
    challenge: 'The Gonder Route necesitaba piezas gráficas de campaña y merchandising que reflejaran su identidad de marca outdoor.',
    whatWeDid: [
      'Diseñamos las piezas de campaña "Acciona" y de camping, ambas pensadas para comunicar la esencia de la marca en redes sociales.',
      'Sumamos el diseño de la camiseta oficial, con arte propio para la parte delantera y trasera.'
    ],
    gallery: [
      { file: p('gonder-poster-hiking.jpg'), alt: 'Poster de campaña "No lo pienses mucho, acciona" de The Gonder Route' },
      { file: p('gonder-poster-camping.jpg'), alt: 'Poster de campaña de camping de The Gonder Route' },
      { file: p('gonder-tshirt-maroon.jpg'), alt: 'Mockup de camiseta The Gonder Route en color vinotinto, parte delantera y trasera' }
    ],
    ctaHeading: '¿Tu marca necesita piezas gráficas que conecten con su estilo de vida?',
    ctaText: 'Hablemos de la identidad visual y el merchandising de tu próxima campaña.'
  },

  {
    // Servicio de edición de video (Reels). Las piezas de "gallery" reusan las
    // miniaturas ya subidas; el campo `video` queda vacío hasta que se suban
    // los .mp4 reales a /public/videos/ — mientras tanto cada tarjeta funciona
    // como link directo al reel en Instagram (ver ReelCard.astro).
    slug: 'edicion-de-video',
    name: 'Edición de Video',
    tagline: 'Reels con edición profesional en CapCut PRO, listos para redes.',
    metaTags: ['Edición de video', 'Reels', 'CapCut PRO'],
    layout: 'video',
    showTeaser: false,
    cover: { file: 'reels/reel-elite-academia.jpg', alt: 'Reel de presentación de Elite Academia' },
    stats: [
      { value: 'CapCut PRO', label: 'Herramienta de edición' },
      { value: '6+', label: 'Reels editados' },
      { value: 'Instagram', label: 'Plataforma principal' }
    ],
    challenge: 'El contenido en video de formato corto (Reels) exige algo más que grabar y publicar: necesita ritmo, cortes precisos y una identidad visual reconocible para detener el scroll.',
    whatWeDid: [
      'Editamos los Reels de nuestros clientes con CapCut PRO: cortes con ritmo, texto animado, música y transiciones pensadas para cada mensaje — desde convocatorias de cursos hasta contenido institucional.',
      'Cada pieza mantiene la identidad visual de la marca (tipografía, colores, logo) para que el contenido se reconozca de inmediato, sea cual sea la plataforma donde se reproduzca.'
    ],
    gallery: [
      { file: 'reels/reel-formate-vacaciones.jpg', alt: 'Reel "Fórmate en vacaciones" para Elite Academia', url: 'https://www.instagram.com/p/DZC_S-NxkGA/', video: '/videos/reel-formate-vacaciones.mp4' },
      { file: 'reels/reel-elite-academia.jpg', alt: 'Reel de presentación de Elite Academia', url: 'https://www.instagram.com/p/DVuP9Q-kdpQ/', video: '/videos/reel-elite-academia.mp4' },
      { file: 'reels/reel-curso-marketing.jpg', alt: 'Reel de convocatoria al curso de Marketing Digital', url: 'https://www.instagram.com/p/DaLeHHWg0pS/', video: '/videos/reel-curso-marketing.mp4' },
      { file: 'reels/reel-workshop-creativo.jpg', alt: 'Reel de campaña "Al Servicio del Reino" del Workshop Cre-Activos 2025', url: 'https://www.instagram.com/p/DQHei-djLJz/', video: '/videos/reel-workshop-creativo.mp4' },
      { file: 'reels/reel-eco-soluciones-apertura.jpg', alt: 'Resumen en video de la apertura de la nueva sede de ECO Soluciones', url: 'https://www.instagram.com/p/C--oF1qpoAl/', video: '/videos/reel-eco-soluciones-apertura.mp4' },
      { file: 'reels/reel-eco-soluciones-continuacion.jpg', alt: 'Continuación del video resumen de la apertura de ECO Soluciones', url: 'https://www.instagram.com/p/C-_HUYXpiWY/', video: '/videos/reel-eco-soluciones-continuacion.mp4' }
    ],
    ctaHeading: '¿Tu marca necesita Reels que realmente se vean y se sientan profesionales?',
    ctaText: 'Hablemos de la edición de video para tu próxima campaña en redes.'
  }
];

export function getCaseStudy(slug) {
  return caseStudies.find((c) => c.slug === slug);
}
