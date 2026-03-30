'use client';
import { useEffect, useRef } from 'react';
import { useProjectStore } from '@/store/useProjectStore';

export function ProjectScrollHandler() {
    const { nextProject, prevProject } = useProjectStore();
    const lastScrollTime = useRef(0);
    const scrollThreshold = 800; // milisegundos entre cambios de proyecto

    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            // Solo actuar en Desktop
            if (window.innerWidth < 768) return;

            // Bloquear el scroll nativo del navegador
            e.preventDefault();

            const now = Date.now();
            if (now - lastScrollTime.current < scrollThreshold) return;

            // Detectar dirección del scroll vertical
            if (Math.abs(e.deltaY) > 10) { 
                if (e.deltaY > 0) {
                    nextProject();
                } else {
                    prevProject();
                }
                lastScrollTime.current = now;
            }
        };

        // Importante: passive: false para poder usar preventDefault()
        window.addEventListener('wheel', handleWheel, { passive: false });
        return () => window.removeEventListener('wheel', handleWheel);
    }, [nextProject, prevProject]);

    return null; // Este componente no renderiza nada visual
}
