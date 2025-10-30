import { cn } from "@/lib/utils";

export function TeslaLogo({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" className={cn("text-black dark:text-white", className)}>
            <path fill="currentColor" d="M256 32C132.3 32 32 132.3 32 256s100.3 224 224 224 224-100.3 224-224S379.7 32 256 32zm51.4 253.9c-46.2 39.5-84.8 33.3-91.3 32.1-6.5-1.2-40-7.6-40-91.3 0-109.2 88.8-93.5 93.5-92.4 4.7 1.2 35.8 8.7 35.8 89.2.1 68.6 2.3 63.6 2 62.4z"/>
            <path fill="currentColor" d="M256 32C132.3 32 32 132.3 32 256s100.3 224 224 224 224-100.3 224-224S379.7 32 256 32zm-35.8 73.1c-4.7-1.2-88.8 15.6-88.8 124.8s82.9 125.9 88.8 124.8c5.8-1.2 85.9-46.2 85.9-124.8S226-28.6 220.2 105.1z"/>
        </svg>
    )
}