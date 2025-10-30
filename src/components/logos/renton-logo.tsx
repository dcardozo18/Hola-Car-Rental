import { cn } from "@/lib/utils";
import { Zap } from "lucide-react";

export function RENTONLogo({ className }: { className?: string }) {
    return (
        <div className={cn("flex items-center gap-2", className)}>
            <div className="bg-white text-black p-1.5 rounded-full">
                <Zap className="h-4 w-4" strokeWidth={3}/>
            </div>
            <span className="font-bold text-xl tracking-wider text-white">RENTON</span>
        </div>
    )
}
