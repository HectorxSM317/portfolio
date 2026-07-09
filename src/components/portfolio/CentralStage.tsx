'use client';
import { useCallback, useEffect } from 'react';
// import useEmblaCarousel from 'embla-carousel-react';
import { useProjectStore } from '@/store/useProjectStore';
import { PROJECTS_DATA } from '@/constants/projects';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export function CentralStage() {
    const { projectActive } = useProjectStore();
    const project = PROJECTS_DATA[projectActive];

    const isMobileApp = project?.category.includes('Mobile');

    // const [emblaRef, emblaApi] = useEmblaCarousel({
    //     loop: true,
    //     align: 'center',
    //     // containScroll evita que el carousel quede en blanco al llegar al final
    //     containScroll: 'trimSnaps',
    // });

    // const scrollPrev = useCallback(
    //     (e: React.MouseEvent) => { e.stopPropagation(); emblaApi?.scrollPrev(); },
    //     [emblaApi]
    // );

    // const scrollNext = useCallback(
    //     (e: React.MouseEvent) => { e.stopPropagation(); emblaApi?.scrollNext(); },
    //     [emblaApi]
    // );

    // // Al cambiar de proyecto, Embla necesita recalcular dimensiones y resetear al slide 0
    // useEffect(() => {
    //     if (emblaApi) emblaApi.reInit();
    // }, [projectActive, emblaApi]);

    if (!project) return null;

    const images = project.gallery ?? [];
    const hasMultiple = images.length > 1;

    return (
        <div
            key={projectActive}
            className="h-full flex flex-col animate-in fade-in slide-in-from-bottom-2 duration-500"
        >
            {/* ── Encabezado ── */}
            <div className="mb-4 shrink-0">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500">
                    {project.category}
                </span>
                <h2 className="text-3xl font-bold text-white mt-1">{project.title}</h2>
                <p className="text-zinc-400 mt-2 text-sm leading-relaxed max-w-xl line-clamp-3">
                    {project.description}
                </p>
            </div>

            {/* ── Carousel ── */}

            <div className="relative flex-1 min-h-0 bg-zinc-900/50 rounded-xl border border-zinc-800 overflow-hidden">

                {/* Viewport de Embla: toma todo el espacio disponible */}
                {/* ** AGREGAR HREF ** */}
                <div className="overflow-hidden h-full w-full">

                    {/* Track: fila de slides, no se wrappea */}
                    <div className="flex h-full items-center">

                        {images.map((img, index) => (
                            /*
                              Cada slide ocupa el 100% del ancho del viewport.
                              flex-[0_0_100%] = flex-grow:0, flex-shrink:0, flex-basis:100%
                              Esto garantiza que cada slide tenga exactamente el ancho del contenedor.
                              min-w-0 previene que el contenido desborde.
                            */
                            <div
                                key={`${projectActive}-${index}`}
                                className="flex-[0_0_100%] min-w-0 h-full flex items-center justify-center py-6 px-4"
                            >
                                {isMobileApp ? (
                                    /*
                                      Para apps móviles usamos un contenedor con aspect-ratio de celular (9:19.5).
                                      La altura máxima se limita para que no salga del contenedor padre.
                                      position: relative es OBLIGATORIO para que Image fill funcione.
                                    */
                                    <div className="relative h-full max-h-[380px] aspect-9/19 rounded-2xl overflow-hidden border border-zinc-700 shadow-2xl shadow-black/50">
                                        <Image
                                            src={img}
                                            alt={`${project.title} — pantalla ${index + 1}`}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 768px) 50vw, 200px"
                                            priority={index === 0}
                                        />
                                    </div>
                                ) : (
                                    /*
                                      Para proyectos web usamos aspect-ratio landscape (16:10).
                                      Se adapta al ancho disponible con un máximo razonable.
                                    */
                                    <div className="relative w-full max-w-[640px] aspect-16/10 rounded-xl overflow-hidden border border-zinc-700 shadow-2xl shadow-black/50">
                                        <Image
                                            src={img}
                                            alt={`${project.title} — vista ${index + 1}`}
                                            fill
                                            className="object-cover object-top"
                                            sizes="(max-width: 768px) 90vw, 640px"
                                            priority={index === 0}
                                        />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Botones de navegación — solo si hay más de 1 imagen */}
                {hasMultiple && (
                    <>
                        <button
                            // onClick={scrollPrev}
                            aria-label="Imagen anterior"
                            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-zinc-900/80 border border-zinc-700 text-white hover:bg-zinc-800 transition-all hover:scale-110"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            // onClick={scrollNext}
                            aria-label="Siguiente imagen"
                            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-zinc-900/80 border border-zinc-700 text-white hover:bg-zinc-800 transition-all hover:scale-110"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>

                        {/* Contador discreto en la esquina */}
                        <div className="absolute bottom-3 right-4 z-10 text-[10px] text-zinc-500 font-mono">
                            {images.length} capturas
                        </div>
                    </>
                )}
            </div>

            {/* ── Footer: tech stack + CTA ── */}
            <div className="flex items-center justify-between mt-3 gap-4 shrink-0">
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

                {project.link && (
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-zinc-950 text-xs font-bold hover:bg-zinc-200 transition-colors shrink-0"
                    >
                        Visitar proyecto
                        <ChevronRight className="w-3 h-3" strokeWidth={2.5} />
                    </a>
                )}
            </div>
        </div>
    );
}