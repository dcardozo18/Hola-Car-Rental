import { AiRecommendationsSection } from '@/components/ai-recommendations-section';
import { FeaturedCarsSection } from '@/components/featured-cars-section';
import { HeroSection } from '@/components/hero-section';
import { TestimonialsSection } from '@/components/testimonials-section';

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedCarsSection />
      <TestimonialsSection />
      <AiRecommendationsSection />
    </>
  );
}
