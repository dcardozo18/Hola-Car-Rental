import { Car, Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/20">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="mb-4 flex items-center space-x-2">
              <Car className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">
                RENTON
              </span>
            </Link>
            <p className="max-w-xs text-muted-foreground">
              Your key to exploring the world with style and comfort.
            </p>
          </div>
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#featured-cars" className="text-muted-foreground hover:text-primary">
                  Featured Cars
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-muted-foreground hover:text-primary">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#ai-recommendations" className="text-muted-foreground hover:text-primary">
                  AI Planner
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Facebook />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Twitter />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Instagram />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} RENTON. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
