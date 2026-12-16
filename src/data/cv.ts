/**
 * ============================================================================
 *  FUENTE ÚNICA DE VERDAD DEL CURRÍCULUM
 *  Edita este archivo para actualizar cualquier dato de la web.
 * ============================================================================
 */

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Job {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  description: string;
  bullets?: string[];
  highlight?: string;
  tech?: string[];
  link?: { label: string; href: string };
}

export interface EducationItem {
  badge: string;
  title: string;
  place: string;
  year?: string;
}

export interface CertGroup {
  title: string;
  items: string[];
}

export interface Project {
  title: string;
  description: string;
  status: string;
  tone: 'progress' | 'done' | 'support';
  context: string;
  period: string;
  tech: string[];
}

export interface Cv {
  firstName: string;
  lastName: string;
  fullName: string;
  role: string;
  status: string;
  location: string;
  address: string;
  email: string;
  phone: string;
  /** Número de WhatsApp en formato internacional sin signos: 591 + 8 dígitos */
  whatsapp: string;
  /** Mensaje que se precarga en el chat de WhatsApp */
  whatsappMessage: string;
  heroLead: string;
  profile: string;
  focus: string[];
  skills: SkillGroup[];
  experience: Job[];
  education: EducationItem[];
  certGroups: CertGroup[];
  projects: Project[];
  contactIntro: string;
  meta: { title: string; description: string };
}

export const cv: Cv = {
  firstName: 'Marco Antonio',
  lastName: 'Mamani Mamani',
  fullName: 'Marco Antonio Mamani Mamani',
  role: 'Desarrollador Full Stack',
  status: 'Disponible para nuevos proyectos',
  location: 'La Paz, Bolivia',
  address: 'Entre Av. Satélite y Tarapacá, El Alto',
  email: 'sheldoners2@gmail.com',
  phone: '+591 606 59447',
  whatsapp: '59160659447',
  whatsappMessage: 'Hola, vi tu CV y quiero tener una reunión contigo',

  heroLead:
    'Construyo aplicaciones web empresariales de punta a punta con Angular, NestJS, TypeScript y PostgreSQL.',

  profile:
    'Desarrollador Full Stack, con experiencia en el desarrollo de aplicaciones web utilizando Angular, NestJS, TypeScript, Prisma ORM y PostgreSQL, participando en el análisis, diseño, desarrollo e implementación de soluciones empresariales. Cuento con experiencia en el desarrollo de sistemas de gestión, integración entre frontend y backend, diseño de APIs REST y administración de bases de datos relacionales. Complemento mi formación con conocimientos en Docker, Kubernetes, CI/CD y arquitectura de software, fortaleciendo mis habilidades para el despliegue y mantenimiento de aplicaciones modernas. Mi enfoque combina buenas prácticas de ingeniería con una mentalidad orientada a resultados, resolución de problemas complejos y trabajo en equipo.',

  focus: [
    'Angular',
    'NestJS',
    'TypeScript',
    'Prisma ORM',
    'PostgreSQL',
    'APIs REST',
    'Docker',
    'Kubernetes',
    'CI/CD',
  ],

  skills: [
    { title: 'Lenguajes de programación', items: ['Python', 'Java', 'C++', 'JavaScript'] },
    { title: 'Desarrollo web', items: ['HTML', 'CSS', 'React', 'Node.js'] },
    { title: 'Bases de datos', items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
    { title: 'Sistemas operativos', items: ['Linux', 'Windows Server'] },
    { title: 'Redes y seguridad informática', items: [] },
    { title: 'Virtualización', items: ['VMware', 'VirtualBox'] },
    { title: 'Testing y control de calidad', items: ['Unit Testing', 'Selenium'] },
    { title: 'Gestión de proyectos', items: ['Scrum', 'Kanban', 'Jira', 'Trello'] },
    { title: 'Edición', items: ['Photoshop', 'Filmora'] },
    { title: 'Mantenimiento de hardware y software', items: [] },
  ],

  experience: [
    {
      role: 'Desarrollador Full Stack',
      company: 'HELTASTECH',
      location: 'La Paz',
      period: 'Sep 2025 – Actualidad',
      current: true,
      description:
        'Participación en el desarrollo de aplicaciones empresariales utilizando tecnologías modernas para frontend y backend.',
      highlight: 'Actualmente concluyendo el desarrollo de un Sistema de Reservas.',
      tech: ['Angular 20', 'TypeScript', 'SCSS', 'NestJS', 'Prisma ORM', 'Git'],
    },
    {
      role: 'Técnico de mantenimiento',
      company: 'Caminos y Telecomunicaciones',
      location: 'La Paz',
      period: 'Mar 2025 – Jul 2025',
      description:
        'Empresa privada que trabaja con Tigo realizando instalaciones y servicios de telecomunicaciones en el área de cable coaxial HFC y fibra óptica FTTH.',
    },
    {
      role: 'Área de Sistemas Informáticos',
      company: 'UMSA',
      location: 'La Paz',
      period: 'Abr 2024 – Dic 2024',
      description: 'Mantenimiento, edición y soporte técnico de la plataforma DPLAN.',
      bullets: [
        'División de Desarrollo Organizacional',
        'División de Planificación Estratégica',
        'División de Evaluación y Acreditación',
      ],
      link: { label: 'planificacion.umsa.bo', href: 'https://planificacion.umsa.bo/' },
    },
    {
      role: 'Desarrollador',
      company: 'Centro Médico',
      location: 'El Alto',
      period: 'Jun 2024 – Nov 2024',
      description:
        'Implementación de software para la administración de historiales clínicos.',
      tech: ['Angular 20', 'Java', 'PostgreSQL'],
    },
  ],

  education: [
    {
      badge: 'Grado',
      title: 'Licenciatura en Informática: Ingeniería de Sistemas',
      place: 'UMSA',
      year: '2025',
    },
    {
      badge: 'Postgrado',
      title: 'Diplomado en Arquitectura Web Full Stack',
      place: 'Postgrado',
    },
  ],

  certGroups: [
    {
      title: 'Cursos y talleres',
      items: [
        'Certificado de participación física a puertas abiertas',
        'Certificado de Gestión Agile de proyectos con Scrum',
        'Certificado de Digital Marketing Mastery 2023 with Dekker Fraser, MBA',
        'Certificado de Transformaciones digitales con PETI',
        'Certificado de Creación de modelos de negocio Early Adopter',
        'Certificado de Arduino Básico',
        'Certificado de Electrónica Básica',
        'Certificado en exploración y análisis de datos con Python',
        'Certificado de descripción de la informática en la nube',
        'Compilación de videojuegos con GitHub y Python',
        'Curso de programación con Python desde cero',
        'Curso completo de aprender inglés desde cero',
        'Analista en Optimización de motores de búsqueda (SEO)',
        'Certificado en Edición de video en Premiere desde cero',
        'Certificado de Google: IA Práctica para Marketing',
        'Certificado en manejo de Power BI',
      ],
    },
    {
      title: 'Desarrollador Full Stack · Frontend',
      items: [
        'Certificado de Desarrollador Front-End',
        'Certificado de JavaScript 8 Módulos',
        'Certificado de Cómo crear enlaces en imágenes HTML',
        'Certificado en Creación y reproductor de videos con HTML',
        'Certificado de creación de Páginas Web en WordPress',
        'Certificado en Angular FireStore Workshop',
        'Automatizaciones con IA en Angular',
      ],
    },
    {
      title: 'Desarrollador Full Stack · Backend',
      items: [
        'Certificado de Desarrollador Back-End',
        'Certificado de Desarrollador PHP (Orientado a Objetos)',
        'Certificado de Desarrollo de aplicaciones web',
        'Certificado de Desarrollo de un sistema tipo Instagram con Laravel 9',
        'Certificado de JSB-001 Desarrollo de Aplicaciones web con Spring Boot',
        'Configure and Troubleshoot Conversión API Gateway',
      ],
    },
    {
      title: 'Desarrollador Full Stack · Python / IA',
      items: [
        'Curso con Python: desarrollo inteligente con IA',
        'Python II: Arquitecto en soluciones',
        'Certificado de Desarrollo con IA de BIG School',
        'Certificado de Iniciación al Desarrollo con IA',
      ],
    },
    {
      title: 'Desarrollador Full Stack · DevOps',
      items: [
        'Curso completo de DevOps-SRE 109Hrs Udemy',
        'Administración de Servidores',
        'Virtualización con Proxmox',
        'Docker Virtualization and Containerization Fundamentals',
        'Kubernetes Management and Container Orchestration',
      ],
    },
  ],

  projects: [
    {
      title: 'Sistema de Reservas',
      description:
        'Aplicación de gestión de reservas desarrollada de punta a punta como parte de mi trabajo en HELTASTECH; actualmente en etapa de conclusión.',
      status: 'En desarrollo',
      tone: 'progress',
      context: 'HELTASTECH',
      period: '2025 – Actualidad',
      tech: ['Angular 20', 'TypeScript', 'SCSS', 'NestJS', 'Prisma ORM', 'PostgreSQL'],
    },
    {
      title: 'Historiales Clínicos',
      description:
        'Software para la administración de historiales clínicos en un centro médico, desde el modelado de datos hasta la interfaz de usuario.',
      status: 'Implementado',
      tone: 'done',
      context: 'Centro Médico · El Alto',
      period: '2024',
      tech: ['Angular 20', 'Java', 'PostgreSQL'],
    },
    {
      title: 'Plataforma DPLAN',
      description:
        'Mantenimiento, edición y soporte técnico de la plataforma DPLAN para las divisiones de Desarrollo Organizacional, Planificación Estratégica y Evaluación y Acreditación.',
      status: 'Soporte y mejora continua',
      tone: 'support',
      context: 'UMSA · La Paz',
      period: '2024',
      tech: ['Soporte técnico', 'Mantenimiento', 'Edición'],
    },
  ],

  contactIntro:
    '¿Tienes un proyecto o una vacante como Desarrollador Full Stack? Puedes contactarme por correo o teléfono.',

  meta: {
    title: 'Marco Antonio Mamani Mamani — Desarrollador Full Stack',
    description:
      'Currículum de Marco Antonio Mamani Mamani, Desarrollador Full Stack con experiencia en Angular, NestJS, TypeScript, Prisma ORM y PostgreSQL. Experiencia, proyectos, formación y certificaciones.',
  },
};
