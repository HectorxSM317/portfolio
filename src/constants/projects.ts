export interface Project {
    id: string;
    title: string;
    category: string;
    platform: 'web' | 'mobile';
    acronym_def?: string;
    description: string;
    techStack: string[];
    gallery: string[];
    card_image: string;
    link?: string;
    github?: string;
}

export const PROJECTS_DATA: Record<string, Project> = {
    sac_web: {
        id: 'sac-web',
        title: 'SAC | Web',
        acronym_def: 'Sistema de agendamiento de citas',
        platform: "web",
        category: 'SaaS Multi-tenant • Web',
        description: 'Panel administrativo para la gestión de citas, diseñado para administradores de servicios profesionales con dashboard de analíticas.',
        techStack: ['Next.js', 'TanStack Query', 'Tailwind CSS'],
        gallery: ['/projects/sac/web/sac_1.webp'],
        card_image: '/projects/sac/web/sac_1.webp',
        link: 'https://peluquera-demo.saltus.cl',
    },
    sac_app: {
        id: 'sac-app',
        title: 'SAC | App',
        acronym_def: 'Sistema de agendamiento de citas',
        category: 'SaaS Multi-tenant • Mobile',
        platform: "mobile",
        description: 'Aplicación nativa para la gestión de citas en tiempo real, enfocada en la experiencia del usuario final y notificaciones push.',
        techStack: ['Expo', 'React Native', 'FCM'],
        gallery: [
            '/projects/sac/mobile/login.webp',
            '/projects/sac/mobile/registro.webp',
            '/projects/sac/mobile/dashboard.webp',
            '/projects/sac/mobile/agenda.webp',
            '/projects/sac/mobile/cita_rapida.webp',
            '/projects/sac/mobile/servicios.webp',
            '/projects/sac/mobile/workers.webp',
            '/projects/sac/mobile/config.webp'
        ],
        card_image: '/projects/sac/mobile/login.webp',
        link: 'https://peluquera-demo.saltus.cl',
    },
    // Aquí añadirás los otros 3 de la derecha conforme los tengas
    vigia: {
        id: 'vigia',
        title: 'Vigía School',
        category: 'EdTech Platform',
        platform: "web",
        description: 'Gestión académica y comunicación en tiempo real para instituciones educativas.',
        techStack: ['Next.js', 'Supabase', 'Tailwind CSS'],
        gallery: ['/projects/vigia-school/dashboard.png', '/projects/vigia-school/alumnList.png', '/projects/vigia-school/attendance.png'],
        card_image: '/projects/vigia-school/dashboard.png',
        link: 'https://vigia-school.vercel.app',
    },
    sam: {
        id: 'sam',
        title: 'SAM | Web',
        acronym_def: 'Sistema de autoatención de mesas',
        category: 'SaaS • Web',
        platform: 'web',
        description: 'Description 4',
        techStack: ['Tech 4'],
        gallery: [],
        card_image: '/projects/sac/web/sac_1.webp',
    },
};