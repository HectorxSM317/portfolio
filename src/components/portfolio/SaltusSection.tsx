'use client'
import Image from "next/image"
import { Badge } from "../ui/badge"
import { ProjectButton } from "./ProjectButton"

export default function SaltusSection() {
    return (
        <>
            <div className="flex flex-col h-full gap-4">
                {/* Parte Superior: Marca */}
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 bg-zinc-100 rounded-lg flex items-center justify-center">
                            {/* Aquí iría tu logo de Saltus */}
                            <Image src="/projects/sac/logo_oficial.svg" alt="Logo" width={24} height={24} />
                        </div>
                        <h3 className="text-xl font-bold text-zinc-100 tracking-tight">Saltus</h3>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                        Estudio de desarrollo especializado en crear aplicaciones escalables y de alto rendimiento.
                    </p>
                </div>

                {/* Parte Media: Tags de lo que hace Saltus */}
                <div className="flex flex-wrap gap-2 my-4">
                    {['Fullstack', 'SaaS', 'Mobile', 'Web'].map((tag) => (
                        <span key={tag} className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-zinc-500">
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Parte Inferior: Link Externo */}
                <div className="hidden md:flex flex-col gap-2 w-full">
                    <ProjectButton id="saltus" title="Saltus" status="En desarrollo" />
                    <ProjectButton id="sac" title="SAC | Sistema de agendamiento de citas" />
                </div>
            </div>
        </>
    )
}