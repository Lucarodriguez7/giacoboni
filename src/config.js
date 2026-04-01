// ═══════════════════════════════════════════════════════════════
//  CONFIG.JS  —  CLIENTE: GIACOBONI NEGOCIOS INMOBILIARIOS
//  Cambiá estos valores y el sitio entero se adapta.
//  No hay que tocar ningún componente ni página.
// ═══════════════════════════════════════════════════════════════

const config = {

  // ─── MARCA ────────────────────────────────────────────────────
  brand: {
    name:           "Giacoboni Negocios Inmobiliarios",
    slogan:         "Negocios inmobiliarios con respaldo jurídico en Entre Ríos.",
    logoText:       "GIACOBONI",
    logoImage:      null,
    logoImageDark:  null,
    tagline:        "Negocios Inmobiliarios · Estudio Jurídico",
    foundedYear:    "2012",
  },

  // ─── COLORES ──────────────────────────────────────────────────
  colors: {
    primary:       "#2B35AF",   // Azul royal del logo
    accent:        "#F5931E",   // Naranja del ícono de casa
    accentDark:    "#D4770E",   // Naranja oscuro
    background:    "#F4F6FF",   // Fondo muy suave azulado
    surface:       "#FFFFFF",
    surfaceAlt:    "#EBEEff",
    text:          "#0F1340",   // Azul muy oscuro casi negro
    textMuted:     "#5A6080",
    textLight:     "#FFFFFF",
    border:        "#D0D5EE",
    borderDark:    "#A8B0D8",
    overlay:       "rgba(43,53,175,0.65)",
    heroOverlay:   "rgba(43,53,175,0.52)",
  },

  // ─── TIPOGRAFÍA ───────────────────────────────────────────────
  fonts: {
    heading:     "'Fraunces', Georgia, serif",
    body:        "'Plus Jakarta Sans', system-ui, sans-serif",
    accent:      "'Playfair Display', Georgia, serif",
    data:        "'DM Mono', monospace",
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,300;1,9..144,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Mono:wght@300;400&display=swap",
  },

  // ─── HERO ─────────────────────────────────────────────────────
  hero: {
    headline:    "Tu propiedad en Entre Ríos,\ncon respaldo jurídico.",
    subheadline: "Compra, venta y alquiler de propiedades en Chajarí y la región. Respaldo de estudio jurídico propio en cada operación.",
    image:       "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1920&q=85",
    imageAlt:    "Propiedad en Entre Ríos",
    stats: [
      { value: "500+",  label: "Propiedades vendidas" },
      { value: "12",    label: "Años de experiencia" },
      { value: "98%",   label: "Clientes satisfechos" },
    ],
  },

  // ─── NAVEGACIÓN ───────────────────────────────────────────────
  nav: {
    links: [
      { label: "Propiedades", href: "/propiedades" },
      { label: "Tasación",    href: "/tasacion" },
      { label: "Proceso",     href: "/proceso" },
      { label: "Nosotros",    href: "/nosotros" },
      { label: "Contacto",    href: "/contacto" },
    ],
    ctaLabel: "Consultar ahora",
  },

  // ─── PROPIEDADES ──────────────────────────────────────────────
  properties: {
    featuredTitle:    "Propiedades destacadas",
    featuredSubtitle: "Una selección especial en Chajarí y la región de Entre Ríos.",
    listTitle:        "Todas las propiedades",
    listSubtitle:     "Explorá nuestro portfolio completo.",
    showMap:          false,
    defaultView:      "grid",
    cardsPerRow:      3,
  },

  // ─── TASACIÓN ─────────────────────────────────────────────────
  tasacion: {
    title:    "Tasamos tu propiedad",
    subtitle: "Sin costo, sin compromiso.",
    headline: "Conocé el valor real\nde tu propiedad en Entre Ríos.",
    body:     "Nuestro equipo analiza tu propiedad con datos reales del mercado entrerriano. Con el respaldo adicional de nuestro estudio jurídico para una tasación completa y segura.",
    image:    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=80",
    benefits: [
      { icon: "clock",   text: "Respuesta en 24 horas" },
      { icon: "shield",  text: "Respaldo jurídico propio" },
      { icon: "chart",   text: "Datos del mercado local" },
      { icon: "check",   text: "Sin costo ni compromiso" },
    ],
    formTitle: "Solicitá tu tasación gratuita",
  },

  // ─── PROCESO DE VENTA ─────────────────────────────────────────
  proceso: {
    title:    "Proceso de venta",
    subtitle: "Así trabajamos con vos.",
    headline: "Tu venta, paso a paso,\ncon seguridad jurídica.",
    body:     "La gran diferencia de Giacoboni es que cada operación cuenta con el respaldo de nuestro estudio jurídico. Sin terceros, sin demoras, sin sorpresas.",
    steps: [
      {
        number: "01",
        title:  "Tasación gratuita",
        body:   "Analizamos tu propiedad con datos reales del mercado local para definir el precio óptimo de venta.",
        icon:   "search",
      },
      {
        number: "02",
        title:  "Publicación premium",
        body:   "Fotografía profesional y publicación en los principales portales inmobiliarios de la región.",
        icon:   "camera",
      },
      {
        number: "03",
        title:  "Calificación de interesados",
        body:   "Filtramos y calificamos a cada interesado para que solo recibas visitas de compradores serios.",
        icon:   "users",
      },
      {
        number: "04",
        title:  "Negociación estratégica",
        body:   "Negociamos en tu nombre con experiencia y criterio para obtener las mejores condiciones posibles.",
        icon:   "handshake",
      },
      {
        number: "05",
        title:  "Gestión jurídica completa",
        body:   "Nuestro estudio jurídico propio gestiona toda la documentación legal. Sin intermediarios ni demoras.",
        icon:   "document",
      },
      {
        number: "06",
        title:  "Post-venta",
        body:   "Seguimos disponibles después del cierre para cualquier consulta o gestión adicional.",
        icon:   "star",
      },
    ],
  },

  // ─── SOBRE NOSOTROS ───────────────────────────────────────────
  about: {
    title:    "Sobre nosotros",
    subtitle: "Quiénes somos.",
    headline: "12 años de operaciones\ninmobiliarias con respaldo\njurídico en Entre Ríos.",
    body:     "Giacoboni Negocios Inmobiliarios nació con una propuesta única en la región: combinar la gestión inmobiliaria con un estudio jurídico propio. Esto nos permite ofrecer un servicio completo, ágil y seguro en cada compra, venta o alquiler en Chajarí y toda la provincia.",
    image:    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=80",
    values: [
      { title: "Seguridad jurídica", body: "Estudio jurídico propio en cada operación. Sin terceros, sin demoras." },
      { title: "Conocimiento local",  body: "12 años operando en Entre Ríos nos dan un conocimiento único del mercado regional." },
      { title: "Compromiso",          body: "Acompañamos a cada cliente de principio a fin con dedicación y transparencia." },
    ],
    team: [
      {
        name:  "Daniel Giacoboni",
        role:  "Director & Asesor Jurídico",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
        linkedin: null,
      },
      {
        name:  "Sofía Mendez",
        role:  "Asesora Inmobiliaria",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
        linkedin: null,
      },
      {
        name:  "Tomás Ferreyra",
        role:  "Tasador Matriculado",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
        linkedin: null,
      },
    ],
  },

  // ─── CONTACTO ─────────────────────────────────────────────────
  contact: {
    phone:     "+54 3456 62-2675",
    whatsapp:  "5493456622675",
    email:     "info@giacobonipropiedades.com.ar",
    address:   "Entre Ríos 3210, Chajarí, Entre Ríos",
    hours:     "Lun–Vie 9:00–18:00 / Sáb 10:00–14:00",
    instagram: "https://instagram.com/giacoboninegociosinmobiliarios",
    instagramHandle: "@giacoboninegociosinmobiliarios",
    facebook:  null,
    maps:      "https://goo.gl/maps/example",
    whatsappMessage: "Hola! Me contacto desde su sitio web. Quisiera obtener más información.",
  },

  // ─── FOOTER ───────────────────────────────────────────────────
  footer: {
    tagline:   "Negocios inmobiliarios con respaldo jurídico en Entre Ríos.",
    copyright: `© ${new Date().getFullYear()} Giacoboni Negocios Inmobiliarios. Todos los derechos reservados.`,
  },

  // ─── STATS / COUNT-UP ─────────────────────────────────────────
  stats: [
    { value: 500,  suffix: "+", label: "Propiedades vendidas",   icon: "home"  },
    { value: 12,   suffix: "",  label: "Años en el mercado",     icon: "clock" },
    { value: 98,   suffix: "%", label: "Clientes satisfechos",   icon: "star"  },
    { value: 800,  suffix: "+", label: "Familias asesoradas",    icon: "users" },
  ],

  // ─── TESTIMONIOS ──────────────────────────────────────────────
  testimonials: [
    {
      name: "Paola Ríos",
      role: "Compró en Chajarí",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&q=80",
      rating: 5,
      text: "Lo que más me dio tranquilidad fue saber que el estudio jurídico era parte del mismo equipo. Todo fue claro, rápido y sin complicaciones.",
    },
    {
      name: "Ramiro Casas",
      role: "Vendió en Federación",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80",
      rating: 5,
      text: "Cerramos la venta en 40 días. La gestión de la documentación fue impecable. No tuve que preocuparme por nada.",
    },
    {
      name: "Luciana Pose",
      role: "Alquiló en Chajarí",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&q=80",
      rating: 5,
      text: "El proceso fue muy ágil y profesional. Se nota que conocen el mercado local a la perfección.",
    },
    {
      name: "Hernán Villalba",
      role: "Compró en Concordia",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80",
      rating: 5,
      text: "Nunca pensé que comprar una propiedad podía ser tan simple. El respaldo jurídico incluido en el servicio es una diferencia enorme.",
    },
    {
      name: "Miriam Acosta",
      role: "Vendió en Chajarí",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80",
      rating: 5,
      text: "Excelente atención y resultados. Me acompañaron en cada paso y resolvieron todo sin que yo tuviera que moverme de mi casa.",
    },
  ],

  // ─── TOKKO BROKER ─────────────────────────────────────────────
  tokko: {
    enabled:    false,
    apiKey:     "",
    apiBaseUrl: "/api",
  },

};

export default config;