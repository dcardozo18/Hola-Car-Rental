import { BookingForm } from "@/components/booking-form";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Luxury car"
          fill
          className="object-cover"
          data-ai-hint="luxury sports car"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      <div className="relative z-20 flex h-full flex-col items-center justify-center p-4 text-center text-primary-foreground">
        <h1 className="animate-fade-in-up text-4xl font-bold tracking-tight text-white drop-shadow-lg md:text-6xl [animation-delay:100ms]">
          Having Luxury Car For <br/> Every Journey!
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80 [animation-delay:300ms] animate-fade-in-up md:text-xl">
          Experience the Magic City in style. Unforgettable journeys start here.
        </p>
        <div id="booking-form" className="mt-8 w-full max-w-5xl [animation-delay:500ms] animate-fade-in-up">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
