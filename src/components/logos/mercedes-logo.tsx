import { cn } from "@/lib/utils";

export function MercedesLogo({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" className={cn("text-black dark:text-white", className)}>
            <circle cx="256" cy="256" r="246" fill="transparent" stroke="currentColor" strokeWidth="20"/>
            <path fill="currentColor" d="m256 93.5 125.1 216.6H130.9z"/>
            <path fill="currentColor" d="m381.1 309.9-125.1-66-125.1 66 125.1 108.6z"/>
        </svg>
    )
}
