'use client';
import { useState, useEffect } from 'react';
import { useProjectStore } from '@/store/useProjectStore';
import { PROJECTS_DATA } from '@/constants/projects';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export function CentralStage() {
    const { projectActive } = useProjectStore();
    const project = PROJECTS_DATA[projectActive];
    const [currentWebIndex, setCurrentWebIndex] = useState(0);

    useEffect(() => {
        setCurrentWebIndex(0);
    }, [projectActive]);

    if (!project) return null;

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (project.webGallery) {
            setCurrentWebIndex((prev) => (prev + 1) % project.webGallery!.length);
        }
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (project.webGallery) {
            setCurrentWebIndex((prev) => (prev - 1 + project.webGallery!.length) % project.webGallery!.length);
        }
    };

    return (
        <div key={projectActive} className="h-full flex flex-col animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="mb-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500">
                    {project.category}
                </span>
                <h2 className="text-4xl font-bold text-white mt-1">{project.title}</h2>
                <p className="text-zinc-400 mt-4 text-sm leading-relaxed max-w-xl">
                    {project.description}
                </p>
            </div>

            <div className="relative w-full flex-1 bg-zinc-900/50 rounded-xl border border-zinc-800 overflow-hidden group">
                <div className={`absolute inset-0 md:p-2 flex items-center justify-center transition-opacity duration-500 ${(project.mobileGallery || project.webGallery) ? 'group-hover:opacity-0' : ''}`}>
                    <Image
                        src={project.imageWeb}
                        alt={project.title}
                        width={1920}
                        height={1080}
                        priority={true}
                    />
                    {/* <img
                        src={project.imageWeb}
                        alt={project.title}
                        className="w-full h-full object-contain opacity-80 rounded-xl drop-shadow-2xl"
                    /> */}
                    {project.imageMobile && (
                        <div className="absolute md:bottom-6 md:right-8 bottom-2 right-2 w-28 md:w-32 aspect-9/19 bg-zinc-950 rounded-3xl border-4 border-zinc-800 shadow-[0_20px_50px_rgba(0,0,0,0.7)] overflow-hidden transition-transform duration-500 group-hover:translate-y-10 group-hover:opacity-0">
                            <img src={project.imageMobile} alt="Mobile version" className="w-full h-full object-cover" />
                        </div>
                    )}
                </div>

                {project.mobileGallery && project.mobileGallery.length > 0 && (
                    <div className="absolute inset-0 bg-zinc-950/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                        <div className="relative w-full h-full max-w-2xl mx-auto flex items-center justify-center">
                            {project.mobileGallery.slice(0, 5).map((img, index) => {
                                const rotation = (index - 2) * 12;
                                const isCenter = index === 2;

                                return (
                                    <div
                                        key={img}
                                        className={`absolute w-1/3 md:w-[22%] aspect-9/19 rounded-lg border border-zinc-700 shadow-2xl bg-zinc-900 overflow-hidden transition-all duration-700 ease-out`}
                                        style={{
                                            transform: `translateY(40px) scale(0.8)`,
                                            opacity: 0,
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

                {project.webGallery && project.webGallery.length > 0 && (
                    <div className="absolute inset-0 bg-zinc-950/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-4 md:p-8">
                        <div className="relative w-full h-full flex items-center justify-center">
                            {project.webGallery.map((img, index) => (
                                <img
                                    key={img}
                                    src={img}
                                    alt={`${project.title} screenshot ${index + 1}`}
                                    className={`absolute max-w-full max-h-full object-contain rounded-lg shadow-2xl transition-all duration-500 ease-in-out ${index === currentWebIndex ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-95 translate-x-4 pointer-events-none'}`}
                                />
                            ))}

                            {project.webGallery.length > 1 && (
                                <>
                                    <button
                                        onClick={prevImage}
                                        className="absolute left-0 p-2 rounded-full bg-zinc-900/50 border border-zinc-800 text-white hover:bg-zinc-800 transition-colors"
                                    >
                                        <ChevronLeft className="w-6 h-6" />
                                    </button>
                                    <button
                                        onClick={nextImage}
                                        className="absolute right-0 p-2 rounded-full bg-zinc-900/50 border border-zinc-800 text-white hover:bg-zinc-800 transition-colors"
                                    >
                                        <ChevronRight className="w-6 h-6" />
                                    </button>

                                    <div className="absolute bottom-0 flex gap-2 pb-4">
                                        {project.webGallery.map((_, index) => (
                                            <button
                                                key={index}
                                                onClick={(e) => { e.stopPropagation(); setCurrentWebIndex(index); }}
                                                className={`w-2 h-2 rounded-full transition-all ${index === currentWebIndex ? 'bg-blue-500 w-4' : 'bg-zinc-700'}`}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                )}

                <style dangerouslySetInnerHTML={{
                    __html: `
                    .group:hover .group-hover\\:opacity-100 > div > div {
                        transform: var(--hover-transform) !important;
                        opacity: 1 !important;
                    }
                `}} />

            </div>

            <div className="flex items-center justify-between mt-4 gap-4">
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