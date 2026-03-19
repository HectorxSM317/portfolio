import Image from "next/image";
import { ReactIcon } from "../icons/reactIcon";
import { NextIcon } from "../icons/nextIcon";
import { TypescriptIcon } from "../icons/typescriptIcon";
import { AxiosIcon } from "../icons/axiosIcon";
import { TailwindIcon } from "../icons/tailwindIcon";
import { TanstackIcon } from "../icons/tanstackIcon";
import { ExpoIcon } from "../icons/expoIcon";

export default function CurrentStack() {
    const icons = [
        <ReactIcon key="react" className="w-8 h-8 text-zinc-500 hover:text-[#61DAFB] transition-colors" />,
        <NextIcon key="next" className="w-8 h-8 text-zinc-500 hover:text-white transition-colors" />,
        <TypescriptIcon key="ts" className="w-8 h-8 text-zinc-500 hover:text-[#3178C6] transition-colors" />,
        <TailwindIcon key="tw" className="w-8 h-8 text-zinc-500 hover:text-[#06B6D4] transition-colors" />,
        <TanstackIcon key="tan" className="w-8 h-8 text-zinc-500 hover:text-[#FF4154] transition-colors" />,
        <ExpoIcon key="expo" className="w-8 h-8 text-zinc-500 hover:text-white transition-colors" />,
    ];

    return (
        <div className="relative flex w-full items-center overflow-hidden">
            {/* Gradientes (Asegúrate que el color coincida con tu fondo, ej: zinc-950) */}
            <div className="absolute inset-y-0 left-0 z-20 w-12 pointer-events-none bg-linear-to-r from-zinc-950 to-transparent" />
            <div className="absolute inset-y-0 right-0 z-20 w-12 pointer-events-none bg-linear-to-l from-zinc-950 to-transparent" />

            <div className="flex w-max animate-scroll">
                {/* Generamos 2 o 3 copias automáticamente */}
                {[...Array(3)].map((_, index) => (
                    <div key={index} className="flex gap-12 px-6 items-center">
                        {icons}
                    </div>
                ))}
            </div>
        </div>
    );
}