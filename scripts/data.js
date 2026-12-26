export const PROFILE = {
  name: 'Samael',
  handle: '@Tanquex',
  location: 'Dolores Hidalgo, Guanajuato',
  memberSince: '2022',
  publicRepos: 40,
  githubUrl: 'https://github.com/Tanquex',
  avatarUrl: 'https://avatars.githubusercontent.com/u/114451376?v=4',
  role: 'Desarrollador Full-Stack, Móvil, IA & Videojuegos',
  availability: 'Disponible para nuevos proyectos y colaboraciones',
  bio: 'Me gusta construir software que de verdad sirva a las personas: desde plataformas comunitarias y apps móviles hasta sistemas seguros en la nube y videojuegos hechos con mucho cariño desde Dolores Hidalgo.',
};

export const HUELLITAS_SPOTLIGHT = {
  title: 'Huellitas Unidas DH',
  kicker: 'Mi proyecto favorito · Dolores Hidalgo, Gto.',
  image: 'assets/project-huellitas.jpg',
  imageAlt: 'Ilustración de una huella luminosa esmeralda y ámbar sobre un mapa estilizado de Dolores Hidalgo al anochecer representando rescate y adopción responsable',
  story: 'Es el proyecto al que más corazón le he puesto. Nació al ver cómo los reportes de perritos y gatitos perdidos o en adopción se perdían entre publicaciones desordenadas en redes sociales en Dolores Hidalgo. Quise crear un lugar real y cercano donde la comunidad pueda publicar con fotos, comentar, coordinarse por mensajería directa dentro de la app, recibir alertas al momento y darle seguimiento a cada adopción a los 7, 30 y 90 días.',
  stats: [
    { value: 'PWA', label: 'Instalable en celular' },
    { value: 'Chat + Push', label: 'Mensajería y alertas' },
    { value: 'OWASP', label: 'Login JWT y roles' },
    { value: '7·30·90d', label: 'Seguimiento real' },
  ],
  highlights: [
    'Muro comunitario con publicaciones, fotos, comentarios, reacciones, mensajería directa dentro de la app y notificaciones que te llevan directo al reporte o chat.',
    'Adopción responsable con verificación de adoptantes en 3 niveles, seguimiento post-adopción a 7, 30 y 90 días, avistamientos en cascada (<300 m) para animales heridos y grupos de cuidado compartido.',
    'PWA instalable en Angular 22 + Signals + Web Push, conectada a una API modular de 17 módulos en NestJS 11 + PostgreSQL/Supabase con seguridad OWASP (JWT + refresh tokens revocables, bcrypt, RBAC, protección IDOR, rate limiting y bitácora inmutable).',
  ],
  liveUrl: 'https://huellitas-unidas-dh.vercel.app',
  liveNote: 'Frontend en Vercel activo. La API gratuita en Render puede estar en pausa temporal por límite mensual de horas.',
  frontendUrl: 'https://github.com/HuellitasUnidasDH/FrontHuellitas',
  orgUrl: 'https://github.com/HuellitasUnidasDH',
  v1Url: 'https://github.com/Tanquex/Huellitas-DH',
};

export const CATEGORIES = [
  'Todos',
  'Full-Stack Web',
  'Mobile & Wear OS',
  'IA & Datos',
  'Videojuegos',
];

export const PROJECTS = [
  {
    slug: 'huellitas-unidas',
    title: 'Huellitas Unidas DH',
    year: '2026',
    categories: ['Full-Stack Web', 'Mobile & Wear OS'],
    featured: true,
    primaryLang: 'Angular 22 / NestJS',
    tone: 'emerald',
    image: 'assets/project-huellitas.jpg',
    imageAlt: 'Ilustración de una huella luminosa esmeralda y ámbar sobre un mapa estilizado de Dolores Hidalgo al anochecer representando rescate y adopción responsable',
    summary: 'Mi proyecto con más propósito: una app comunitaria tipo red social e instalable como PWA para publicar rescates, chatear directo entre vecinos y rescatistas, recibir notificaciones y acompañar adopciones responsables en Dolores Hidalgo.',
    architecture: 'Pensada primero para las personas y respaldada por ingeniería sólida: Frontend PWA en Angular 22 (Standalone Components, Signals, Tailwind CSS v4, Vitest) desplegado en Vercel. API RESTful privada en NestJS 11 con 17 módulos (auth, pets, adoptions, lost-pets, messages, notifications, push, moderation, groups, medical-records, audit-log y más), TypeORM, PostgreSQL en Supabase, Docker Multi-Stage y seguridad OWASP.',
    highlights: [
      'Comunidad real: muro de publicaciones con fotos y galería sin lag, comentarios optimistas en 0ms, reacciones y mensajería directa dentro de la app.',
      'Rescate y adopción con corazón: verificación de adoptantes en 3 niveles, seguimiento post-adopción a los 7, 30 y 90 días, avistamientos en cascada (<300 m) para animales heridos y moderación automática ante 3 denuncias.',
      'Experiencia tipo app nativa (PWA): instalable en celular, notificaciones Web Push con deep-linking directo al reporte o comentario, códigos QR y alertas transaccionales.',
      'Seguridad de producción (OWASP): login con JWT + refresh tokens revocables, bcrypt (12 rondas), Helmet, CORS estricto, Rate Limiting, RBAC, protección IDOR y bitácora de auditoría inmutable.',
    ],
    stack: ['Angular 22', 'NestJS 11', 'TypeScript', 'PWA', 'Web Push', 'Signals', 'Tailwind v4', 'PostgreSQL', 'Supabase', 'Docker'],
    liveUrl: 'https://huellitas-unidas-dh.vercel.app',
    liveNote: 'El frontend está desplegado y activo en Vercel; la API gratuita en Render puede estar temporalmente pausada por límite mensual de horas.',
    repoUrl: 'https://github.com/HuellitasUnidasDH/FrontHuellitas',
    secondaryRepoUrl: 'https://github.com/Tanquex/Huellitas-DH',
    secondaryRepoLabel: 'Versión v1 (Flask)',
  },
  {
    slug: 'gestopago',
    title: 'GestoPago Ecosystem',
    year: '2026',
    categories: ['Full-Stack Web', 'Mobile & Wear OS'],
    featured: true,
    primaryLang: 'Java 21',
    tone: 'emerald',
    image: 'assets/project-gestopago.jpg',
    imageAlt: 'Composición isométrica minimalista representando el ecosistema de pagos digitales GestoPago con tarjeta de cristal y escudo biométrico',
    summary: 'Un ecosistema de comercio digital que construí de punta a punta (Web + Flutter + Spring Boot) sobre las APIs REST de PuntoRed / GestoPago, priorizando seguridad bancaria.',
    architecture: 'Microservicio en Spring Boot 3.3.6 con Keycloak RS256, validación JWT dedicada, sesión única concurrente y cifrado AES-256-CBC anti-replay. Cliente móvil en Flutter con Clean Architecture (BLoC/Cubit) y portal web en React + TypeScript.',
    highlights: [
      'Seguridad Keycloak RS256 + Spring Security con paquete jwt/ modular y sesión única concurrente.',
      'Autenticación reforzada con 2FA (TOTP), Face ID nativo (local_auth) y Face ID Web.',
      'Cifrado AES-256-CBC en código con protección Anti-Replay en cada transacción.',
      'Stack híbrido con PostgreSQL 16, MongoDB 7 y Keycloak 26 en Docker Compose.',
    ],
    stack: ['Java 21', 'Spring Boot 3.3', 'Keycloak RS256', 'AES-256-CBC', 'Flutter', 'React', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Docker'],
    repoUrl: 'https://github.com/Tanquex/gestopago',
    liveUrl: 'https://webapp-bay-delta.vercel.app',
  },
  {
    slug: 'caminos-guanajuato',
    title: 'Caminos de Guanajuato 2D',
    year: '2026',
    categories: ['Videojuegos'],
    featured: true,
    primaryLang: 'C# / Unity 6',
    tone: 'amber',
    image: 'assets/project-guanajuato.jpg',
    imageAlt: 'Arte conceptual estilizado de Dolores Hidalgo, Guanajuato en 1810 al anochecer con torres coloniales, faroles cálidos y plaza empedrada',
    summary: 'Un videojuego 2D de acción y defensa táctica inspirado en mi ciudad: Dolores Hidalgo, Guanajuato, en 1810. Combina Tower Defense con control directo del personaje.',
    architecture: 'Creado en Unity 6000.0+ con C# y shaders propios en ShaderLab. Organizado con flujo de ramas develop/main y preparado para PC, Windows y WebGL.',
    highlights: [
      'Ambientación histórica original en la cuna de la Independencia de México (1810).',
      'Fusión de mecánicas Tower Defense tácticas con control directo en tiempo real.',
      'Efectos visuales personalizados en ShaderLab y compilación WebGL lista para navegador.',
    ],
    stack: ['Unity 6', 'C#', 'ShaderLab', '2D Game Design', 'Windows', 'WebGL'],
    repoUrl: 'https://github.com/Tanquex/CaminosGuanajuato2D',
  },
  {
    slug: 'vetregistro',
    title: 'VetRegistro (MisMascotas)',
    year: '2026',
    categories: ['Full-Stack Web'],
    featured: false,
    primaryLang: 'TypeScript',
    tone: 'teal',
    image: null,
    motifCode: 'Angular 22 SPA  <-->  NestJS 11 REST API  <-->  PostgreSQL (Supabase)',
    summary: 'La base clínica que también impulsó mi amor por el bienestar animal: SPA en Angular para expedientes y carnets digitales con API RESTful en NestJS, RBAC y auditoría inmutable.',
    architecture: 'Frontend en Angular 22 desplegado en Vercel consumiendo una API modular en NestJS 11 con Docker Multi-Stage en Render, respaldada por TypeORM y PostgreSQL en Supabase.',
    highlights: [
      'Carnets digitales de salud, perfiles de dueños y panel de supervisión veterinaria.',
      'Control de acceso por roles (RBAC) con trazabilidad y auditoría inmutable.',
      'Contenedores Docker Multi-Stage y despliegue continuo en Vercel y Render.',
    ],
    stack: ['Angular 22', 'NestJS 11', 'TypeScript', 'TypeORM', 'PostgreSQL', 'Supabase', 'Docker', 'Vercel', 'Render'],
    repoUrl: 'https://github.com/Tanquex/MisMascotasFront',
    secondaryRepoUrl: 'https://github.com/Tanquex/MisMascotasBack',
    secondaryRepoLabel: 'Backend API',
    liveUrl: 'https://mis-mascotas-front.vercel.app',
  },
  {
    slug: 'labcontrol-wear',
    title: 'LabControl Smart & Wear OS',
    year: '2026',
    categories: ['Mobile & Wear OS'],
    featured: false,
    primaryLang: 'Flutter / Dart',
    tone: 'emerald',
    image: null,
    motifCode: 'PageView (Perfil | QR Activo | Préstamo 1-tap) -> Riverpod',
    summary: 'Un ecosistema móvil y para relojes inteligentes (Wear OS) que diseñé para agilizar los préstamos de equipos de laboratorio universitario directo desde la muñeca.',
    architecture: 'Comparte modelos y estado reactivo con Riverpod entre la app móvil principal y el cliente Wear OS, optimizado para pantallas circulares y gestos rápidos.',
    highlights: [
      'Chips de acceso rápido para evitar escribir en pantallas pequeñas.',
      'Navegación táctil horizontal con PageView: Perfil, Reservas Activas y Préstamo Rápido.',
      'Código QR a pantalla completa para validar entregas y devolución automática en 2h.',
    ],
    stack: ['Flutter', 'Dart', 'Riverpod', 'Wear OS', 'Kotlin', 'QR Codes'],
    repoUrl: 'https://github.com/Tanquex/lab_control_wear',
    secondaryRepoUrl: 'https://github.com/Tanquex/lab_control_smart',
    secondaryRepoLabel: 'App Móvil',
  },
  {
    slug: 'smartgym-ai',
    title: 'SmartGym AI',
    year: '2026',
    categories: ['IA & Datos', 'Full-Stack Web'],
    featured: false,
    primaryLang: 'Python / Flask',
    tone: 'amber',
    image: null,
    motifCode: 'Flask 3.0 + OpenAI GPT-4o mini + PostgreSQL 15 + Docker',
    summary: 'Plataforma web de rutinas de entrenamiento personalizadas que construí combinando Flask, PostgreSQL y tres APIs externas para adaptar cada plan al usuario.',
    architecture: 'Backend modular en Python 3.11 + Flask 3.0 integrado con OpenAI GPT-4o mini, persistencia relacional en PostgreSQL 15 y empaquetado con Docker.',
    highlights: [
      'Integración de 3 APIs externas coordinadas para generar planes a medida.',
      'Persistencia relacional con PostgreSQL 15 y estructura ordenada.',
      'Contenedorización lista para desarrollo y despliegue con Docker.',
    ],
    stack: ['Python 3.11', 'Flask 3.0', 'OpenAI GPT-4o mini', 'PostgreSQL 15', 'Docker', 'JavaScript'],
    repoUrl: 'https://github.com/Tanquex/smartGym-By-Tanquex',
  },
  {
    slug: 'kmeans-personality',
    title: 'Análisis No Supervisado K-Means',
    year: '2026',
    categories: ['IA & Datos'],
    featured: false,
    primaryLang: 'Python / ML',
    tone: 'teal',
    image: null,
    motifCode: 'Google Apps Script -> Pandas / Estadística -> K-Means Clustering',
    summary: 'Una aplicación de ciencia de datos que armé para recolectar encuestas, limpiar respuestas, calcular estadística descriptiva propia y descubrir grupos con K-Means.',
    architecture: 'Flujo automatizado desde captura de encuestas con Google Apps Script hasta un tablero interactivo en Streamlit con algoritmos propios y clustering en scikit-learn.',
    highlights: [
      'Limpieza y filtrado categórico sobre datos reales recolectados en encuestas.',
      'Estadística descriptiva implementada paso a paso antes del modelado ML.',
      'Segmentación no supervisada visual e interactiva con scikit-learn K-Means.',
    ],
    stack: ['Python', 'Streamlit', 'scikit-learn', 'K-Means', 'Google Apps Script', 'Data Viz'],
    repoUrl: 'https://github.com/Tanquex/U4_Analisis_No_Supervisado_Kmeans',
  },
  {
    slug: 'unifood',
    title: 'UniFood',
    year: '2025',
    categories: ['Full-Stack Web'],
    featured: false,
    primaryLang: 'TypeScript',
    tone: 'amber',
    image: null,
    motifCode: 'Cliente-Servidor + MVC Core + Microservicios Especializados',
    summary: 'Plataforma de autoservicio universitario pensada para modernizar cafeterías y agilizar pedidos mediante una arquitectura híbrida escalable.',
    architecture: 'Combina un patrón Cliente–Servidor con núcleo MVC para la operación diaria y microservicios desacoplados para tareas especializadas.',
    highlights: [
      'Diseño híbrido MVC + Microservicios enfocado en escalabilidad y mantenimiento.',
      'Interfaz web tipada con TypeScript, HTML5 semántico y SCSS.',
      'Flujo pensado para reducir filas y mejorar la experiencia en cafetería.',
    ],
    stack: ['TypeScript', 'HTML5', 'SCSS', 'MVC', 'Microservicios'],
    repoUrl: 'https://github.com/Tanquex/UniFood',
  },
  {
    slug: 'kmp-compose-suite',
    title: 'KMP & Jetpack Compose Suite',
    year: '2025',
    categories: ['Mobile & Wear OS'],
    featured: false,
    primaryLang: 'Kotlin / KMP',
    tone: 'emerald',
    image: null,
    motifCode: 'Kotlin Multiplatform (Android + iOS) / Compose UI / REST APIs',
    summary: 'Apps nativas y multiplataforma donde exploré el consumo reactivo de APIs y la navegación moderna compartiendo lógica entre Android e iOS con Kotlin Multiplatform.',
    architecture: 'Proyectos enfocados en reutilizar lógica de negocio entre Android y Swift/iOS mediante KMP junto con interfaces declarativas en Jetpack Compose.',
    highlights: [
      'Navegación estructurada multiplataforma con Kotlin Multiplatform.',
      'Consumo de APIs REST e interfaces declarativas con Jetpack Compose.',
      'Bases limpias para compartir código entre Android y Swift/iOS.',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'KMP', 'Swift', 'REST APIs'],
    repoUrl: 'https://github.com/Tanquex/compose-api',
    secondaryRepoUrl: 'https://github.com/Tanquex/ExampleNavegacionKMP_SAmael',
    secondaryRepoLabel: 'Navegación KMP',
  },
];

export const STACK_GROUPS = [
  {
    id: 'backend',
    title: 'Backend & Seguridad',
    icon: 'shield',
    items: ['Java 21', 'Spring Boot 3.3', 'NestJS 11', 'Python / Flask', 'Keycloak RS256', 'AES-256-CBC', '2FA TOTP', 'PostgreSQL', 'MongoDB', 'TypeORM', 'Docker'],
  },
  {
    id: 'frontend',
    title: 'Frontend Moderno',
    icon: 'layout',
    items: ['TypeScript', 'Angular 22', 'Signals', 'React + Vite', 'HTML5 Semántico', 'CSS Moderno', 'Tailwind v4', 'PWA', 'Vercel'],
  },
  {
    id: 'mobile',
    title: 'Mobile & Wearables',
    icon: 'watch',
    items: ['Flutter', 'Dart', 'BLoC / Cubit', 'Riverpod', 'Wear OS', 'Kotlin Multiplatform', 'Jetpack Compose', 'Face ID / Biometría', 'QR Flows'],
  },
  {
    id: 'ai-games',
    title: 'IA, Datos & Videojuegos',
    icon: 'sparkles',
    items: ['OpenAI GPT-4o mini', 'scikit-learn', 'K-Means', 'Streamlit', 'Google Apps Script', 'Unity 6', 'C#', 'ShaderLab', 'WebGL'],
  },
];

export const LANGUAGE_STATS = [
  { name: 'TypeScript / JavaScript', repos: 'Web, PWAs & APIs', percent: 94 },
  { name: 'Java & Spring Boot', repos: 'Fintech & Microservicios', percent: 78 },
  { name: 'Dart / Flutter', repos: 'Mobile & Wear OS', percent: 74 },
  { name: 'Python', repos: 'Flask, IA & K-Means', percent: 72 },
  { name: 'Kotlin & C#', repos: 'KMP, Android & Unity 6', percent: 62 },
];

export const TIMELINE = [
  {
    year: '2022',
    title: 'Empecé a compartir mi código',
    body: 'Abrí mi cuenta @Tanquex en GitHub y comencé a construir mis primeras bases sólidas en programación, bases de datos y desarrollo web.',
  },
  {
    year: '2024 – 2025',
    title: 'Exploré multiplataforma, IoT y arquitecturas',
    body: 'Di el salto a Kotlin Multiplatform, Jetpack Compose, proyectos de IoT con Python y el diseño híbrido MVC + Microservicios de UniFood.',
  },
  {
    year: '2026 · Primera mitad',
    title: 'Proyectos reales en la nube y Wear OS',
    body: 'Publiqué SmartGym AI, el análisis K-Means en Streamlit, LabControl para relojes inteligentes y VetRegistro desplegado en Vercel y Render.',
  },
  {
    year: '2026 · Segunda mitad',
    title: 'Huellitas Unidas DH, Fintech y Unity 6',
    body: 'Llevé mi mayor proyecto de impacto social —Huellitas Unidas DH— a Angular 22 + NestJS 11, además de GestoPago con seguridad bancaria y Caminos de Guanajuato 2D.',
  },
];

export const TERMINAL_COMMANDS = {
  whoami: `Hola, soy Samael (@Tanquex)
Desde   : Dolores Hidalgo, Guanajuato
Enfoque : Full-Stack · Mobile/Wear OS · IA & Datos · Game Dev
GitHub  : https://github.com/Tanquex (40+ repos públicos desde 2022)`,
  huellitas: `Huellitas Unidas DH — Mi proyecto favorito
Propósito : Rescate, adopción responsable y comunidad animal en Dolores Hidalgo.
Funciones : Publicaciones, comentarios, chat directo, alertas push y seguimiento 7·30·90d.
Técnico   : PWA en Angular 22 + Signals | API de 17 módulos en NestJS 11 + Supabase (OWASP).
App web   : https://huellitas-unidas-dh.vercel.app (Render free en pausa temporal)
Código    : https://github.com/HuellitasUnidasDH/FrontHuellitas`,
  stack: `[Backend]   Java 21, Spring Boot 3.3, NestJS 11, Flask, Keycloak, Docker
[Frontend]  TypeScript, Angular 22, React, HTML5, CSS Moderno, Tailwind v4
[Mobile]    Flutter (BLoC/Riverpod), Wear OS, Kotlin Multiplatform, Compose
[IA/Games]  OpenAI GPT-4o mini, scikit-learn (K-Means), Streamlit, Unity 6, C#`,
  repos: `01. HuellitasUnidasDH/FrontHuellitas → Angular 22 PWA / NestJS 11 ★
02. gestopago                        → Java 21 / Flutter / React [Live]
03. CaminosGuanajuato2D              → Unity 6 / C# / ShaderLab
04. MisMascotasFront + Back          → Angular 22 / NestJS 11    [Live]
05. lab_control_wear + smart         → Flutter / Riverpod / Wear OS
06. smartGym-By-Tanquex              → Python / Flask / GPT-4o mini
07. U4_Analisis_No_Supervisado_Kmeans→ Python / Streamlit / scikit-learn
08. UniFood                          → TypeScript / MVC / Microservicios
09. compose-api + KMP                → Kotlin / Jetpack Compose / Swift`,
  help: `Comandos disponibles: whoami · huellitas · stack · repos · help · clear`,
};

export const QUICK_ACTIONS = [
  { id: 'go-huellitas', title: 'Conocer Huellitas Unidas DH', meta: 'Proyecto favorito', type: 'scroll', target: '#huellitas' },
  { id: 'go-projects', title: 'Ir a Proyectos', meta: 'Sección #proyectos', type: 'scroll', target: '#proyectos' },
  { id: 'go-stack', title: 'Ir a Stack y Lenguajes', meta: 'Sección #stack', type: 'scroll', target: '#stack' },
  { id: 'go-timeline', title: 'Ir a Mi historia', meta: 'Sección #trayectoria', type: 'scroll', target: '#trayectoria' },
  { id: 'go-contact', title: 'Ir a Contacto', meta: 'Sección #contacto', type: 'scroll', target: '#contacto' },
  { id: 'toggle-theme', title: 'Cambiar tema claro / oscuro', meta: 'Apariencia', type: 'theme' },
  { id: 'copy-gh', title: 'Copiar mi perfil @Tanquex', meta: 'Portapapeles', type: 'copy', value: 'https://github.com/Tanquex' },
  ...PROJECTS.map((p) => ({
    id: `proj-${p.slug}`,
    title: `Ver arquitectura: ${p.title}`,
    meta: p.primaryLang,
    type: 'project',
    slug: p.slug,
  })),
];
