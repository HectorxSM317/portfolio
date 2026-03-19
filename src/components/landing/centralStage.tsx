'use client';
import { useProyectStore } from '@/store/useProyectStore';
import { PROJECTS_DATA } from '@/constants/projects';

export function CentralStage() {
    const activeId = useProyectStore((state) => state.proyectActive);
    const project = PROJECTS_DATA[activeId];

    if (!project) return null;

    return (
        <div key={activeId} className="h-full flex flex-col animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="mb-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500">
                    {project.category}
                </span>
                <h2 className="text-4xl font-bold text-white mt-1">{project.title}</h2>
                <p className="text-zinc-400 mt-4 text-sm leading-relaxed max-w-xl">
                    {project.description}
                </p>
            </div>

            {/* Contenedor de imágenes */}
            <div className="relative w-full flex-1 bg-zinc-900/50 rounded-xl border border-zinc-800 overflow-hidden group">

                {/* 1. Imagen Principal Web (Se oculta al hacer hover) */}
                <div className="absolute inset-0 md:p-2 flex items-center justify-center transition-opacity duration-500 group-hover:opacity-0">
                    <img
                        src={project.imageWeb}
                        alt={project.title}
                        // Cambiamos a object-contain (para no recortar la imagen original) y añadimos border-radius y sombra
                        className="w-full h-full object-contain opacity-80 rounded-xl drop-shadow-2xl"
                    />

                    {/* El mockup mobile */}
                    {project.imageMobile && (
                        // Aumentamos tamaño a md:w-40, ajustamos posición a bottom-6 right-8 y hacemos un borde más grueso
                        <div className="absolute md:bottom-6 md:right-8 bottom-2 right-2 w-28 md:w-32 aspect-9/19 bg-zinc-950 rounded-3xl border-4 border-zinc-800 shadow-[0_20px_50px_rgba(0,0,0,0.7)] overflow-hidden transition-transform duration-500 group-hover:translate-y-10 group-hover:opacity-0">
                            <img src={project.imageMobile} alt="Mobile version" className="w-full h-full object-cover" />
                        </div>
                    )}
                </div>


                {/* 2. Galería Hover (Aparece al hacer hover) */}
                {project.mobileGallery && project.mobileGallery.length > 0 && (
                    <div className="absolute inset-0 bg-zinc-950/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center p-4">
                        <div className="relative w-full h-full max-w-2xl mx-auto flex items-center justify-center">
                            {/* Tomamos máximo 5 imágenes para no saturar */}
                            {project.mobileGallery.slice(0, 5).map((img, index) => {
                                // Matemáticas simples para hacer un efecto de abanico/dispersión
                                const rotation = (index - 2) * 12; // -16, -8, 0, 8, 16 grados
                                const isCenter = index === 2;

                                return (
                                    <div
                                        key={img}
                                        className={`absolute w-1/3 md:w-[22%] aspect-9/19 rounded-lg border border-zinc-700 shadow-2xl bg-zinc-900 overflow-hidden transition-all duration-700 ease-out`}
                                        style={{
                                            transform: `translateY(40px) scale(0.8)`,
                                            opacity: 0,
                                            // 2. Aumentamos la distancia de traslación horizontal a 110px (antes 60)
                                            // 3. Agrandamos un poco más la imagen central (1.15)
                                            '--hover-transform': `rotate(${rotation}deg) translateX(${(index - 2) * 110}px) scale(${isCenter ? 1.15 : 0.95})`,
                                            zIndex: isCenter ? 10 : 5
                                        } as React.CSSProperties}
                                    >
                                        <img src={img} alt={`App screen ${index + 1}`} className="w-full h-full object-cover" />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Estilo mágico en línea para manejar la animación compleja de los hijos en hover */}
                <style dangerouslySetInnerHTML={{
                    __html: `
                    .group:hover .group-hover\\:opacity-100 > div > div {
                        transform: var(--hover-transform) !important;
                        opacity: 1 !important;
                    }
                `}} />

            </div>

            {/* Footer: TechStack + CTA */}
            <div className="flex items-center justify-between mt-4 gap-4">

                {/* Badges de tecnologías */}
                <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                        <span
                            key={tech}
                            className="text-[10px] font-medium uppercase tracking-wider px-2 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Botón CTA — solo si el proyecto tiene link */}
                {project.link && (
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-zinc-950 text-xs font-bold hover:bg-zinc-200 transition-colors shrink-0"
                    >
                        Visitar proyecto
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                )}
            </div>
        </div>
    );
}