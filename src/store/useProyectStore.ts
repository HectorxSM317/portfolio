import { create } from 'zustand'
import { PROJECTS_DATA } from '@/constants/projects'

// keyof typeof PROJECTS_DATA nos da automáticamente los IDs de los proyectos
// Así no tenemos que mantener este tipo manualmente cada vez que agregamos un proyecto
type ProyectActive = keyof typeof PROJECTS_DATA | 'none'

interface ProyectStore {
    proyectActive: ProyectActive
    setProyectActive: (proyectActive: ProyectActive) => void
}

export const useProyectStore = create<ProyectStore>((set) => ({
    proyectActive: 'saltus', // proyecto por defecto al cargar la página
    setProyectActive: (proyectActive) => {
        set({ proyectActive })
    }
}))