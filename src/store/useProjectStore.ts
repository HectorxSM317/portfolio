import { create } from 'zustand'
import { PROJECTS_DATA } from '@/constants/projects'

// keyof typeof PROJECTS_DATA nos da automáticamente los IDs de los proyectos
export type ProjectId = keyof typeof PROJECTS_DATA

interface ProjectStore {
    projectActive: ProjectId
    setProjectActive: (id: ProjectId) => void
    nextProject: () => void
    prevProject: () => void
}

const projectIds = Object.keys(PROJECTS_DATA) as ProjectId[]

export const useProjectStore = create<ProjectStore>((set) => ({
    projectActive: 'sac', // Proyecto por defecto
    setProjectActive: (id) => set({ projectActive: id }),
    nextProject: () => set((state) => {
        const currentIndex = projectIds.indexOf(state.projectActive);
        const nextIndex = (currentIndex + 1) % projectIds.length;
        return { projectActive: projectIds[nextIndex] };
    }),
    prevProject: () => set((state) => {
        const currentIndex = projectIds.indexOf(state.projectActive);
        const prevIndex = (currentIndex - 1 + projectIds.length) % projectIds.length;
        return { projectActive: projectIds[prevIndex] };
    }),
}))
