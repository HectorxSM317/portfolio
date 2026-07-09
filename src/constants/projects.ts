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
    sac_web: {
        id: 'sac-web',
        title: 'SAC | Web',
        category: 'SaaS Multi-tenant • Web',
        description: 'Panel administrativo para la gestión de citas, diseñado para administradores de servicios profesionales con dashboard de analíticas.',
        techStack: ['Next.js', 'TanStack Query', 'Tailwind CSS'],
        concepts: [
            { label: 'Push Notifications', description: 'Alertas nativas con FCM y Expo Notifications' },
            { label: 'Multi-tenant', description: 'Datos aislados por negocio en infraestructura compartida' },
            { label: 'REST API', description: 'Backend propio en Go Fiber sin depender de BaaS' },],
        imageWeb: '/projects/sac/sac_1.webp',
        webGallery: ['/projects/sac/sac_1.webp', /* otros screenshots web */],
        link: 'https://peluquera-demo.saltus.cl',
    },
    sac_app: {
        id: 'sac-app',
        title: 'SAC | App',
        category: 'SaaS Multi-tenant • Mobile',
        description: 'Aplicación nativa para la gestión de citas en tiempo real, enfocada en la experiencia del usuario final y notificaciones push.',
        techStack: ['Expo', 'React Native', 'FCM'],
        concepts: [
            { label: 'Push Notifications', description: 'Alertas nativas con FCM y Expo Notifications' },
            { label: 'Multi-tenant', description: 'Datos aislados por negocio en infraestructura compartida' },
            { label: 'REST API', description: 'Backend propio en Go Fiber sin depender de BaaS' },],
        imageWeb: '/projects/sac/dashboard.webp', // Quizás quieras un mockup diferente aquí
        imageMobile: '/projects/sac/dashboard.webp',
        mobileGallery: ['/projects/sac/login.webp', '/projects/sac/registro.webp', /* ... */],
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