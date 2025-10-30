"use client";

import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, Star } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { BmwLogo, FordLogo, MercedesLogo, TeslaLogo } from './logos';

const carData = [
  {
    id: 'car5',
    name: 'Tesla Model X White',
    price: 259,
    seats: 5,
    rating: 4.9,
    category: 'Luxury',
    logo: <TeslaLogo className="h-8 w-8" />,
  },
  {
    id: 'car6',
    name: 'Ford Mustang GT',
    price: 259,
    seats: 5,
    rating: 4.9,
    category: 'Supercar',
    logo: <FordLogo className="h-8 w-8" />,
  },
  {
    id: 'car7',
    name: 'BMW I8 Sports Car',
    price: 259,
    seats: 5,
    rating: 4.9,
    category: 'Luxury',
    logo: <BmwLogo className="h-8 w-8" />,
  },
  {
    id: 'car8',
    name: 'BMW M2 Luxury',
    price: 259,
    seats: 5,
    rating: 4.9,
    category: 'Luxury',
    logo: <BmwLogo className="h-8 w-8" />,
  },
  {
    id: 'car9',
    name: 'Mercedes-Benz GLC-Class',
    price: 259,
    seats: 5,
    rating: 4.9,
    category: 'SUV',
    logo: <MercedesLogo className="h-8 w-8" />,
  },
  {
    id: 'car10',
    name: 'Mercedes-Benz Classe CLA',
    price: 259,
    seats: 5,
    rating: 4.9,
    category: 'Coupe',
    logo: <MercedesLogo className="h-8 w-8" />,
  },
];

const categories = ['All', 'Luxury', 'Coupe', 'Supercar', 'Hypercar', 'SUV'];

export function FeaturedCarsSection() {
  const [activeCategory, setActiveCategory] = useState('Luxury');
  
  const cars = carData.map(car => {
    const placeholder = PlaceHolderImages.find(p => p.id === car.id);
    return { ...car, ...placeholder };
  });

  const filteredCars = activeCategory === 'All' 
    ? cars 
    : cars.filter(car => car.category === activeCategory);

  return (
    <section id="featured-cars" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center mb-12 gap-4">
            <div>
                 <h2 className="text-4xl font-bold tracking-tight">Our Vehicle Fleet</h2>
            </div>
            <div>
                 <p className="text-muted-foreground">
                    We provide our customers with the most incredible driving emotions. That's why we have only world-class cars in our fleet.
                 </p>
            </div>
        </div>

        <div className="mb-12 flex flex-wrap items-center gap-2">
            {categories.map(category => (
                <Button 
                    key={category} 
                    variant="outline" 
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                        "rounded-full border text-base font-normal h-10 px-6",
                        activeCategory === category 
                            ? 'bg-primary/10 border-primary text-primary hover:bg-primary/20' 
                            : 'border-border bg-transparent hover:bg-white/5'
                    )}
                >
                    {category}
                </Button>
            ))}
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCars.slice(0,6).map(car => (
            <Card key={car.id} className="flex flex-col overflow-hidden rounded-2xl bg-card border border-white/10 p-5 group">
                {/* Card Header */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        {car.logo}
                        <h3 className="font-semibold text-lg">{car.name}</h3>
                    </div>
                    <Button variant="ghost" size="icon" className="rounded-full bg-white/5 h-9 w-9 group-hover:bg-primary group-hover:text-black transition-colors">
                        <ArrowUpRight size={16} />
                    </Button>
                </div>

              <CardContent className="p-0 flex-grow space-y-4">
                 <div className="relative h-48 w-full rounded-lg overflow-hidden">
                  {car.imageUrl && (
                    <Image
                      src={car.imageUrl}
                      alt={car.description || car.name}
                      fill
                      className="object-cover"
                      data-ai-hint={car.imageHint}
                    />
                  )}
                  <div className="absolute top-2 right-2 flex">
                    <div className="relative h-8 w-8 rounded-full overflow-hidden border-2 border-background bg-muted-foreground">
                        <Image src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="car view" layout="fill" objectFit="cover"/>
                    </div>
                    <div className="relative h-8 w-8 -ml-3 rounded-full overflow-hidden border-2 border-background bg-muted-foreground">
                        <Image src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="car view" layout="fill" objectFit="cover"/>
                    </div>
                    <div className="relative h-8 w-8 -ml-3 rounded-full overflow-hidden border-2 border-background bg-black/50 flex items-center justify-center text-xs font-bold text-white">
                        +4
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-4">
                    <div>
                        <p className="text-sm text-muted-foreground">Start from</p>
                         <div className="text-xl font-bold text-foreground">
                            ${car.price}<span className="text-sm font-normal text-muted-foreground">/Day</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 text-muted-foreground">
                        <div className="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sofa"><path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 11h20"/><path d="M3 11v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"/><path d="M4 18v-2"/><path d="M20 18v-2"/></svg>
                            <span className="text-sm">{car.seats}</span>
                        </div>
                         <div className="flex items-center gap-1">
                            <Star size={16} className="text-primary fill-primary"/>
                            <span className="text-sm">{car.rating}</span>
                        </div>
                    </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
            <Button variant="outline" className="rounded-full border-primary/50 text-base h-12 px-8 hover:bg-primary/10 hover:text-primary">
                Explore Now <ArrowUpRight size={16} className="ml-2 -mr-2" />
            </Button>
        </div>
      </div>
    </section>
  );
}
