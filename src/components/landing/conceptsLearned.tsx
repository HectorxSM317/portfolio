'use client';
import { useProyectStore } from '@/store/useProyectStore';
import { PROJECTS_DATA } from '@/constants/projects';

export default function ConceptsLearned() {
    const activeId = useProyectStore((state) => state.proyectActive);
    const project = PROJECTS_DATA[activeId];

    if (!project) return null;

    return (
        <div className="flex flex-col gap-3 h-full">
            {/* Encabezado */}
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                Conceptos aprendidos
            </span>

            {/* Lista de conceptos */}
            <div className="flex gap-2 flex-wrap content-start">
                {project.concepts.map((concept) => (
                    <div
                        key={concept.label}
                        className="flex flex-col gap-1 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 max-w-[200px]"
                    >
                        <span className="text-xs font-semibold text-zinc-200">
                            {concept.label}
                        </span>
                        <span className="text-[11px] text-zinc-500 leading-relaxed">
                            {concept.description}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}