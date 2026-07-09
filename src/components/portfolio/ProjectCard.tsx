'use client';
import { useProjectStore } from '@/store/useProjectStore';
import { PROJECTS_DATA } from '@/constants/projects';
import Image from 'next/image';

interface ProjectCardProps {
    id: keyof typeof PROJECTS_DATA;
    status?: 'live' | 'working';
}

export default function ProjectCard({ id, status = 'working' }: ProjectCardProps) {
    const { projectActive, setProjectActive } = useProjectStore();
    const project = PROJECTS_DATA[id];
    const isActive = projectActive === id;

    if (!project) return null;

    return (
        <div
            onClick={() => setProjectActive(id)}
            className={`
                group relative flex flex-col h-full rounded-xl overflow-hidden
                cursor-pointer border transition-all duration-300
                ${isActive
                    ? 'border-zinc-500 bg-zinc-900 border-2'
                    : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700'
                }
            `}
        >
            {/* Imagen del proyecto */}
            <div className="relative flex-1 overflow-hidden">
                <Image
                    src={project.card_image}
                    alt={project.title}
                    fill
                    className='object-contain object-top scale-[1.2] origin-top'
                />
                <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/70 to-transparent group-hover:via-zinc-950/30 transition-colors duration-300" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-xl font-semibold text-zinc-200 truncate">{project.title}</p>
                <p className="text-sm text-zinc-500 truncate">{project.acronym_def}</p>
                <p className="text-sm text-zinc-500 truncate">{project.category}</p>
            </div>


        </div>
    );
}