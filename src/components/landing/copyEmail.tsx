"use client";
import { Check, Copy, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useClipboard } from "@/hooks/useClipboard";

export function CopyEmail() {
    const email = "hectorsalgadomedina@gmail.com";
    const { hasCopied, copyToClipboard } = useClipboard();

    return (
        <div className="group flex items-center">
            <div className="flex items-center text-zinc-400 group-hover:text-zinc-200">
                <Mail size={14} />
            </div>
            <Button
                variant="ghost"
                size="sm"
                className="h-8 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 cursor-pointer"
                onClick={() => copyToClipboard(email)}
            >
                <span className="text-xs font-mono">{hasCopied ? "Copiado!" : email}</span>
                {hasCopied ? (
                    <Check size={14} className="text-emerald-500" />
                ) : (
                    <Copy size={14} className="group-hover:scale-110 transition-transform" />
                )}
            </Button>
        </div>
    );
}