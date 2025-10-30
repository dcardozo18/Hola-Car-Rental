"use client";

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from './ui/button';
import { Check, Zap } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const dealsData = [
    {
        id: 'deal1',
        title: "Experience the holidays with our festive promotions",
        discount: "40%",
        validity: "Valid Only On 12 - 19 March 2025",
    },
    {
        id: 'deal2',
        title: "Unlock Online-Only Discount Booking Experience",
        discount: "65%",
        validity: null,
    },
]

export function DealsSection() {
    const deals = dealsData.map(deal => {
        const placeholder = PlaceHolderImages.find(p => p.id === deal.id);
        return { ...deal, ...placeholder };
    });

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <Carousel
          opts={{
            align: 'start',
          }}
          className="w-full"
        >
            <div className="flex justify-between items-center mb-8">
                 <h2 className="text-4xl font-bold tracking-tight">Enjoy Extra Miles With <br/>Our Best Deal</h2>
                 <div className="flex gap-2">
                    <CarouselPrevious className="relative -left-0 top-0 -translate-y-0 bg-card border-border/50 hover:bg-primary/10 hover:text-primary" />
                    <CarouselNext className="relative -right-0 top-0 -translate-y-0 bg-primary border-primary hover:bg-primary/90 text-black" />
                 </div>
            </div>
          <CarouselContent>
            {deals.map((deal) => (
              <CarouselItem key={deal.id} className="md:basis-1/2">
                <Card className="p-0 border-none overflow-hidden">
                  <CardContent className="relative flex aspect-[4/3] md:aspect-video items-end justify-center p-6 text-white">
                    {deal.imageUrl && (
                        <Image
                            src={deal.imageUrl}
                            alt={deal.description || deal.title}
                            fill
                            className="object-cover"
                            data-ai-hint={deal.imageHint}
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
                    <div className="relative w-full z-10">
                        <div className='flex justify-between items-start'>
                            <Button variant="outline" size="sm" className='bg-white/10 border-white/20 backdrop-blur-sm text-white hover:bg-white/20'>
                                Get Offer <Zap className='ml-2 fill-primary text-primary' size={16}/>
                            </Button>
                            {deal.validity && <div className="text-xs bg-white/10 border border-white/20 backdrop-blur-sm rounded-md px-2 py-1">{deal.validity}</div>}
                        </div>

                        <div className='mt-8 text-left'>
                            <h3 className='text-2xl font-semibold max-w-sm'>{deal.title}</h3>
                            <p className='text-7xl font-bold text-primary mt-2'>{deal.discount}</p>
                            <div className='flex items-center gap-2 mt-4 text-white/70'>
                                <Check size={16} className='bg-white/20 text-white rounded-full p-0.5'/>
                                <span className='text-sm'>With terms and condition</span>
                            </div>
                        </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
