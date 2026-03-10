import { Copy, GithubIcon, LinkedinIcon, LocationEditIcon, MailIcon, MapPin, PhoneIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CopyEmail } from "./copyEmail";

export default function Profile() {
    return (
        <section className="md:col-span-3 md:row-span-3 border-zinc-800 rounded-2xl p-4 flex flex-col justify-center h-full">
            <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>HS</AvatarFallback>
                </Avatar>
                <div>
                    <div className="flex items-center gap-2">
                        <p className="md:text-lg text-sm font-semibold">Hector Salgado</p>
                        <Badge variant="outline" className="text-xs bg-green-500/20 text-green-500 border-green-500/20 animate-pulse">Disponible</Badge>
                    </div>
                    <p className="text-sm text-zinc-400">Desarrollador de Software</p>
                </div>
            </div>
            <div className="flex flex-col gap-2 mt-4">
                <p className="flex items-center gap-2 text-sm text-zinc-400"><MapPin className="w-4 h-4" /> Concepción, Chile</p>
                <p className="flex items-center gap-2 text-sm text-zinc-400"><PhoneIcon className="w-4 h-4" /> +569 40736348</p>
                <CopyEmail />
                <div className="flex items-center gap-2 group cursor-pointer">
                    <LinkedinIcon className="w-4 h-4 text-zinc-400 transition-colors group-hover:text-zinc-200" />
                    <a target="_blank" href="https://www.linkedin.com/in/hectorsalgadom" className="text-sm text-zinc-400 transition-colors group-hover:text-zinc-200">
                        linkedin.com/in/hectorsalgadom</a>
                </div>
                <div className="flex items-center gap-2 cursor-pointer group mt-2">
                    <GithubIcon className="w-4 h-4 text-zinc-400 group-hover:text-zinc-200" />
                    <a target="_blank" href="https://github.com/hectorsalgadom" className="text-sm text-zinc-400 transition-colors group-hover:text-zinc-200">github.com/hectorsalgadom</a>
                </div>
            </div>

        </section>
    )
}