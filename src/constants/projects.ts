export interface Project {
    id: string;
    title: string;
    category: string;
    description: string;
    techStack: string[];
    concepts: { label: string; description: string }[];
    imageWeb: string;
    imageMobile?: string;
    mobileGallery?: string[];
    webGallery?: string[];
    link?: string;
    github?: string;
}

export const PROJECTS_DATA: Record<string, Project> = {
    saltus: {
        id: 'saltus',
        title: 'Saltus',
        category: 'SaaS Multi-tenant • Web & Mobile',
        description: 'Sistema integral de gestión de citas diseñado para optimizar el flujo de trabajo de servicios profesionales. Incluye panel administrativo, reserva de clientes y sincronización en tiempo real.',
        techStack: ['Expo', 'Next.js', 'Go', 'TanStack Query', 'Tailwind CSS'],
        concepts: [
            { label: 'Push Notifications', description: 'Alertas nativas con FCM y Expo Notifications' },
            { label: 'Multi-tenant', description: 'Datos aislados por negocio en infraestructura compartida' },
            { label: 'REST API', description: 'Backend propio en Go Fiber sin depender de BaaS' },],
        imageWeb: '/sac_1.png',
        imageMobile: '/sac_2.png',
        link: 'https://sac-demo.com',
    },
    sac: {
        id: 'sac',
        title: 'SAC',
        category: 'SaaS Multi-tenant • Web & Mobile',
        description: 'Sistema integral de gestión de citas diseñado para optimizar el flujo de trabajo de servicios profesionales. Incluye panel administrativo, reserva de clientes y sincronización en tiempo real.',
        techStack: ['Expo', 'Next.js', 'Go', 'TanStack Query', 'Tailwind CSS'],
        concepts: [
            { label: 'Push Notifications', description: 'Alertas nativas con FCM y Expo Notifications' },
            { label: 'Multi-tenant', description: 'Datos aislados por negocio en infraestructura compartida' },
            { label: 'REST API', description: 'Consumo de backend propio en Go' },],
        imageWeb: '/projects/sac/sac_1.png',
        imageMobile: '/projects/sac/dashboard.png',
        mobileGallery: ['/projects/sac/login.png', '/projects/sac/registro.png', '/projects/sac/agenda.png', '/projects/sac/cita_rapida.png', '/projects/sac/servicios.png', '/projects/sac/config.png'],
        link: 'https://peluquera-demo.saltus.cl',
    },
    // Aquí añadirás los otros 3 de la derecha conforme los tengas
    vigia: {
        id: 'vigia',
        title: 'Vigía School',
        category: 'EdTech Platform',
        description: 'Gestión académica y comunicación en tiempo real para instituciones educativas.',
        techStack: ['Next.js', 'Supabase', 'Tailwind CSS'],
        concepts: [
            { label: 'AbortController', description: 'Cancela fetch en curso cuando el componente se desmonta' },
            { label: 'Server Actions', description: 'Mutaciones directas al servidor' },
            { label: 'Server Components', description: 'HTML generado en servidor' },],
        imageWeb: '/projects/vigia-school/dashboard.png',
        link: 'https://vigia-school.vercel.app',
        webGallery: ['/projects/vigia-school/dashboard.png', '/projects/vigia-school/alumnList.png', '/projects/vigia-school/attendance.png'],
    },
    project3: {
        id: 'project3',
        title: 'Project 3',
        category: 'Category 3',
        description: 'Description 3',
        techStack: ['Tech 3'],
        concepts: [{ label: 'Concept 3', description: 'Description 3' }],
        imageWeb: '/projects/project3-desktop.png',
    },
    project4: {
        id: 'project4',
        title: 'Project 4',
        category: 'Category 4',
        description: 'Description 4',
        techStack: ['Tech 4'],
        concepts: [{ label: 'Concept 4', description: 'Description 4' }],
        imageWeb: '/projects/project4-desktop.png',
    },
};