import Link from "next/link";
import { RENTONLogo } from "./logos/renton-logo";
import { Youtube, Instagram, Facebook, Linkedin } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Footer() {

    const footerImage = PlaceHolderImages.find(p => p.id === 'footer-car');

  return (
    <footer className="bg-background py-12">
        <div className="container">
            <div className="bg-card text-card-foreground rounded-3xl p-8 md:p-12">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
                    <div className="col-span-1 md:col-span-4">
                        <Link href="/" className="mb-6 flex items-center space-x-2">
                            <RENTONLogo className="h-8 w-auto" />
                        </Link>
                        <h3 className="mt-8 mb-4 font-semibold text-foreground">Get Updates</h3>
                        <div className="flex w-full max-w-sm items-center space-x-2">
                            <Input type="email" placeholder="Enter Your Email" className="bg-background/50 border-border/50" />
                            <Button type="submit" className="bg-primary hover:bg-primary/90 text-black font-bold">Subscribe</Button>
                        </div>
                    </div>

                    <div className="col-span-1 md:col-span-2">
                        <h3 className="mb-4 font-semibold text-foreground">Quick Link</h3>
                        <ul className="space-y-2">
                        <li><a href="#" className="text-muted-foreground hover:text-primary">About</a></li>
                        <li><a href="#" className="text-muted-foreground hover:text-primary">Car Rent</a></li>
                        <li><a href="#" className="text-muted-foreground hover:text-primary">Blog</a></li>
                        </ul>
                    </div>

                    <div className="col-span-1 md:col-span-2">
                        <h3 className="mb-4 font-semibold text-foreground">Support</h3>
                        <ul className="space-y-2">
                        <li><a href="#" className="text-muted-foreground hover:text-primary">Contact</a></li>
                        <li><a href="#" className="text-muted-foreground hover:text-primary">Return</a></li>
                        <li><a href="#" className="text-muted-foreground hover:text-primary">FAQ</a></li>
                        </ul>
                    </div>

                    <div className="col-span-1 md:col-span-4">
                        {footerImage?.imageUrl && (
                             <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                                <Image
                                    src={footerImage.imageUrl}
                                    alt={footerImage.description || 'Featured Car'}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={footerImage.imageHint}
                                />
                             </div>
                        )}
                    </div>
                </div>

                <div className="mt-12 border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground text-center md:text-left">
                        &copy; {new Date().getFullYear()} Renton. All Rights Reserved.
                    </p>
                    <div className="flex space-x-4">
                        <a href="#" className="text-primary hover:text-primary/80"><Youtube /></a>
                        <a href="#" className="text-muted-foreground hover:text-primary"><Instagram /></a>
                        <a href="#" className="text-muted-foreground hover:text-primary"><Facebook /></a>
                        <a href="#" className="text-muted-foreground hover:text-primary"><Linkedin /></a>
                    </div>
                </div>
            </div>
      </div>
    </footer>
  );
}
