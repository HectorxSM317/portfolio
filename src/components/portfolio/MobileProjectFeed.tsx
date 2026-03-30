import { PROJECTS_DATA } from '@/constants/projects';

export default function MobileProjectFeed() {
    // Convertimos el diccionario/objeto de proyectos en un arreglo para poder hacerle un .map()
    const projects = Object.values(PROJECTS_DATA).filter((p) =>
        p.id !== 'saltus' && !p.id.includes('project')
    );

    return (
        <div className="flex flex-col gap-8 w-full">
            {projects.map((project) => (
                <div key={project.id} className="flex flex-col gap-4 p-5 rounded-3xl bg-zinc-900 border border-zinc-800 shadow-xl">

                    {/* Header: Categoría y Título */}
                    <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500">
                            {project.category}
                        </span>
                        <h3 className="text-2xl font-bold mt-1 text-zinc-100">{project.title}</h3>
                        <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                            {project.description}
                        </p>
                    </div>

                    {/* Imagen principal (Mostramos la web con object-cover) */}
                    <div className="w-full p-2 aspect-video rounded-xl bg-zinc-950 border border-zinc-800 relative">
                        <img
                            src={project.imageWeb}
                            alt={project.title}
                            // Te sugiero object-contain aquí también, para evitar recortes raros en móvil
                            className="w-full h-full object-contain opacity-80"
                        />
                    </div>

                    {/* NUEVO: Galería Mobile con Scroll Horizontal */}
                    {project.mobileGallery && project.mobileGallery.length > 0 && (
                        <div className="w-full mt-2">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-3 block pl-1">
                                📱 App Mobile
                            </span>
                            {/* Flex con overflow-x-auto permite deslizar hacia los lados */}
                            {/* Ocultamos la barra de scroll nativa con clases CSS directamente (para que se vea más limpio) */}
                            <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                                {project.mobileGallery.map((img, idx) => (
                                    <div
                                        key={img}
                                        // shrink-0 es vital para que las imágenes no se aplasten para caber en la pantalla
                                        // w-[140px] le da un ancho fijo a cada celular
                                        className="shrink-0 w-[140px] aspect-9/19 rounded-2xl overflow-hidden border border-zinc-800 snap-center bg-zinc-950 shadow-lg"
                                    >
                                        <img
                                            src={img}
                                            alt={`App Screenshot ${idx + 1}`}
                                            className="w-full h-full object-cover opacity-90"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}


                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mt-2">
                        {project.techStack.map(tech => (
                            <span key={tech} className="text-[10px] font-semibold uppercase px-2 py-1 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-400">
                                {tech}
                            </span>
                        ))}
                    </div>

                    {/* Conceptos Aprendidos */}
                    {project.concepts.length > 0 && (
                        <div className="mt-2 p-4 rounded-2xl bg-zinc-950 border border-zinc-800/80">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-3 block">
                                🧠 Conceptos Aprendidos
                            </span>
                            <div className="flex flex-col gap-3">
                                {project.concepts.map(concept => (
                                    <div key={concept.label} className="flex flex-col">
                                        <span className="text-xs font-bold text-zinc-300">
                                            {concept.label}
                                        </span>
                                        <span className="text-[11px] mt-1 text-zinc-500 leading-relaxed">
                                            {concept.description}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Botón CTA - Ancho completo en móvil para que sea un objetivo táctil fácil */}
                    {project.link && (
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 flex justify-center items-center gap-2 w-full py-3 rounded-xl bg-white text-zinc-950 font-bold text-sm shadow-md hover:bg-zinc-200 transition-colors"
                        >
                            Visitar proyecto
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </a>
                    )}
                </div>
            ))}
        </div>
    );
}
