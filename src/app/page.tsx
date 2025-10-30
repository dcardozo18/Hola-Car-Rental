import { AiRecommendationsSection } from '@/components/ai-recommendations-section';
import { DealsSection } from '@/components/deals-section';
import { FeaturedCarsSection } from '@/components/featured-cars-section';
import { HeroSection } from '@/components/hero-section';
import { PartnersSection } from '@/components/partners-section';
import { TestimonialsSection } from '@/components/testimonials-section';

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedCarsSection />
      <DealsSection />
      <PartnersSection />
      <TestimonialsSection />
      <AiRecommendationsSection />
    </>
  );
}
