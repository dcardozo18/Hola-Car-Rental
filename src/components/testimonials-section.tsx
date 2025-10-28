import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star } from 'lucide-react';

const testimonialData = [
  {
    id: 'avatar1',
    name: 'Jessica M.',
    handle: '@jessicam',
    rating: 5,
    testimonial: 'The booking process was seamless, and the car was immaculate. Miami Wheels made our trip unforgettable. Highly recommend their service!',
  },
  {
    id: 'avatar2',
    name: 'David L.',
    handle: '@davidl',
    rating: 5,
    testimonial: 'Absolutely fantastic experience! The convertible was a dream to drive down Ocean Drive. Customer service was top-notch.',
  },
  {
    id: 'avatar3',
    name: 'Sarah K.',
    handle: '@sarahk',
    rating: 5,
    testimonial: 'I rented an SUV for a family trip, and it was perfect. The car was clean, spacious, and modern. Will definitely use Miami Wheels again.',
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${i < rating ? 'text-accent fill-accent' : 'text-muted-foreground/50'}`}
      />
    ))}
  </div>
);

export function TestimonialsSection() {
    const testimonials = testimonialData.map(t => {
        const placeholder = PlaceHolderImages.find(p => p.id === t.id);
        return { ...t, ...placeholder };
    });

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold tracking-tight">What Our Clients Say</h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Real stories from our satisfied luxury renters.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map(testimonial => (
            <Card key={testimonial.id} className="transform transition-transform duration-300 hover:-translate-y-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar>
                        {testimonial.imageUrl && (
                            <AvatarImage src={testimonial.imageUrl} alt={testimonial.name} data-ai-hint={testimonial.imageHint}/>
                        )}
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.handle}</p>
                    </div>
                  </div>
                  <StarRating rating={testimonial.rating} />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{testimonial.testimonial}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
