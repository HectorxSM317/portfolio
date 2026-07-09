'use client';
import { useProjectStore } from "../../store/useProjectStore";
import { PROJECTS_DATA } from "@/constants/projects";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

export function ProjectButton({ id, title, status }: { id: keyof typeof PROJECTS_DATA, title: string, status?: string }) {
    const { projectActive, setProjectActive } = useProjectStore();
    const isActive = projectActive === id;

    return (
        <Button
            onClick={() => setProjectActive(id)}
            className={cn(
                "group flex items-center justify-between w-full p-3 rounded-xl transition-all cursor-pointer",
                isActive 
                    ? "bg-zinc-800 border-blue-500 ring-1 ring-blue-500" 
                    : "bg-zinc-900 border-zinc-800 hover:border-zinc-700"
            )}
        >
            <span className={cn(
                "text-xs font-medium transition-colors",
                isActive ? "text-blue-400" : "text-zinc-300"
            )}>{title}</span>
            {status === 'En desarrollo' && <Badge variant="outline" className="text-xs bg-amber-400/20 text-shadow-amber-500-500 border-amber-500">{status}</Badge>}
            <svg className="w-4 h-4 text-zinc-500 group-hover:text-zinc-100 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
        </Button>
    );
}