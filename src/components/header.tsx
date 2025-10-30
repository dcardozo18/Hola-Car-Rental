"use client";

import Link from "next/link";
import { Car, Globe, DollarSign, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { RENTONLogo } from "./logos/renton-logo";

export function Header() {

  return (
    <header className="sticky top-0 z-50 w-full border-b border-transparent bg-background/30 backdrop-blur-sm">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <RENTONLogo className="h-8 w-auto text-white" />
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
           <div className="hidden md:flex items-center space-x-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white">
                        <Globe className="h-5 w-5" />
                        <span className="sr-only">Change language</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem>English</DropdownMenuItem>
                    <DropdownMenuItem>Español</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white">
                        <DollarSign className="h-5 w-5" />
                        <span className="sr-only">Change currency</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem>USD</DropdownMenuItem>
                    <DropdownMenuItem>EUR</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <ThemeToggle />
          </div>

          <Button asChild className="hidden md:inline-flex bg-primary hover:bg-primary/90 text-black font-bold">
            <Link href="#booking-form">Book Now</Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-white/10 hover:text-white">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background/80 backdrop-blur-lg border-l-border/20">
                <nav className="flex flex-col gap-4 mt-8">
                    <Link href="#featured-cars" className="block px-2 py-1 text-lg text-foreground hover:text-primary">Featured</Link>
                    <Link href="#testimonials" className="block px-2 py-1 text-lg text-foreground hover:text-primary">Testimonials</Link>
                    <Link href="#ai-recommendations" className="block px-2 py-1 text-lg text-foreground hover:text-primary">AI Planner</Link>
                </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
