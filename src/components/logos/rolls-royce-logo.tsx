import { cn } from "@/lib/utils";

export function RollsRoyceLogo({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" className={cn(className)}>
            <rect width="512" height="512" fill="#000" rx="60"/>
            <path d="M129 128h254v256H129z" fill="#fff"/>
            <path d="M129 256h254M256 128v256" stroke="#000" strokeWidth="20"/>
        </svg>
    )
}
