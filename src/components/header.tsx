import Link from "next/link";
import { Car } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/20 bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex flex-1">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Car className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold">RENTON</span>
          </Link>
        </div>
        <div className="flex items-center justify-end space-x-2">
          <ThemeToggle />
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
            <Link href="#booking-form">Book Now</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
