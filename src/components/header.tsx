import Link from "next/link";
import { Car } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Car className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold">Miami Wheels</span>
          </Link>
          <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
            <Link
              href="#featured-cars"
              className="text-foreground/60 transition-colors hover:text-foreground/80"
            >
              Featured
            </Link>
            <Link
              href="#testimonials"
              className="text-foreground/60 transition-colors hover:text-foreground/80"
            >
              Testimonials
            </Link>
            <Link
              href="#ai-recommendations"
              className="text-foreground/60 transition-colors hover:text-foreground/80"
            >
              AI Planner
            </Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <ThemeToggle />
          <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="#booking-form">Book Now</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
