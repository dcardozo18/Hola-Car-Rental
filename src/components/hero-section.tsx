import { BookingForm } from "@/components/booking-form";

export function HeroSection() {
  return (
    <section className="relative h-[85vh] w-full overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute left-0 top-0 z-0 h-full w-full object-cover"
        poster="https://picsum.photos/seed/miami-drive/1920/1080"
        data-ai-hint="miami driving"
      >
        <source
          src="https://videos.pexels.com/video-files/3217234/3217234-hd_1920_1080_25fps.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
      <div className="absolute left-0 top-0 z-10 h-full w-full bg-black/60"></div>
      <div className="relative z-20 flex h-full flex-col items-center justify-center p-4 text-center text-white">
        <div className="mb-4 inline-block animate-fade-in-up rounded-full border-2 border-accent/50 bg-accent/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm md:text-base">
          Líderes Mundiales en Alquiler de Autos – 45% OFF
        </div>
        <h1 className="animate-fade-in-up text-5xl font-bold tracking-tight text-primary-foreground drop-shadow-lg md:text-7xl [animation-delay:100ms]">
          Luxury Rides in <span className="text-accent">Miami</span>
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
