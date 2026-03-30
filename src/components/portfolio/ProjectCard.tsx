'use client';
import { useProjectStore } from '@/store/useProjectStore';
import { PROJECTS_DATA } from '@/constants/projects';

interface ProjectCardProps {
    id: keyof typeof PROJECTS_DATA;
    status?: 'live' | 'en-desarrollo';
}

export default function ProjectCard({ id, status = 'en-desarrollo' }: ProjectCardProps) {
    const { projectActive, setProjectActive } = useProjectStore();
    const project = PROJECTS_DATA[id];
    const isActive = projectActive === id;

    if (!project) return null;

    return (
        <div
            onClick={() => setProjectActive(id)}
            className={`
                relative flex flex-col h-full rounded-xl overflow-hidden
                cursor-pointer border transition-all duration-300
                ${isActive
                    ? 'border-zinc-500 bg-zinc-900'         // estilo cuando está seleccionada
                    : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700'  // estilo normal
                }
            `}
        >
            {/* Imagen del proyecto */}
            <div className="relative flex-1 overflow-hidden">
                <img
                    src={project.imageWeb}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-50"
                />
                {/* Gradiente sobre la imagen para que el texto sea legible */}
                <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
            </div>

            {/* Info del proyecto — encima de la imagen gracias al gradiente */}
            <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-xs font-semibold text-zinc-200 truncate">{project.title}</p>
                <p className="text-[10px] text-zinc-500 truncate">{project.category}</p>
            </div>

            {/* Badge de estado */}
            <div className="absolute top-2 right-2">
                <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full
                    ${status === 'live'
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }
                `}>
                    {status === 'live' ? 'Live' : 'En desarrollo'}
                </span>
            </div>
        </div>
    );
}