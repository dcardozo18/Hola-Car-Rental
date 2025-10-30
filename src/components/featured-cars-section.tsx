import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Fuel, Gauge, Users } from 'lucide-react';
import { Badge } from './ui/badge';

const carData = [
  {
    id: 'car1',
    name: 'Luxury Sedan',
    price: 150,
    seats: 5,
    mileage: '25 MPG',
    fuelType: 'Gasoline',
  },
  {
    id: 'car2',
    name: 'Sports Convertible',
    price: 250,
    seats: 2,
    mileage: '18 MPG',
    fuelType: 'Gasoline',
  },
  {
    id: 'car3',
    name: 'Luxury SUV',
    price: 200,
    seats: 7,
    mileage: '22 MPG',
    fuelType: 'Hybrid',
  },
  {
    id: 'car4',
    name: 'Sleek Silver Coupe',
    price: 220,
    seats: 4,
    mileage: '20 MPG',
    fuelType: 'Gasoline',
  },
];

export function FeaturedCarsSection() {
  const cars = carData.map(car => {
    const placeholder = PlaceHolderImages.find(p => p.id === car.id);
    return { ...car, ...placeholder };
  });

  return (
    <section id="featured-cars" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold tracking-tight">Our Vehicle Fleet</h2>
          <p className="mt-2 text-lg text-muted-foreground">
            No matter what you're looking for, we have a car that will suit your needs.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {cars.map(car => (
            <Card key={car.id} className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-primary/20 hover:shadow-lg bg-card border-border/50">
              <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                  {car.imageUrl && (
                    <Image
                      src={car.imageUrl}
                      alt={car.description || car.name}
                      fill
                      className="object-cover"
                      data-ai-hint={car.imageHint}
                    />
                  )}
                </div>
                <div className="p-6">
                    <CardTitle className="text-xl">{car.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <div className="flex justify-between text-muted-foreground">
                    <div className="flex items-center gap-2"><Users size={16} /> <span>{car.seats} Seats</span></div>
                    <div className="flex items-center gap-2"><Fuel size={16} /> <span>{car.fuelType}</span></div>
                    <div className="flex items-center gap-2"><Gauge size={16} /> <span>{car.mileage}</span></div>
                </div>
                <div className="text-3xl font-bold">
                    ${car.price}<span className="text-base font-normal text-muted-foreground">/day</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold">Book Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
