"use client";
import { useState } from "react";

export function useClipboard() {
    const [hasCopied, setHasCopied] = useState(false);

    const copyToClipboard = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setHasCopied(true);
            setTimeout(() => setHasCopied(false), 2000); // Reset tras 2s
        } catch (err) {
            console.error("Error al copiar:", err);
        }
    };

    return { hasCopied, copyToClipboard };
}