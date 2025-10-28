"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Bot, Car, Loader2, Map, Sparkles, Wand2 } from "lucide-react";
import {
  generateRentalPlans,
  getRentalRecommendations,
} from "@/app/actions";
import type {
  RentalPlansOutput,
  RentalRecommendationOutput,
} from "@/app/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Textarea } from "./ui/textarea";

const formSchema = z.object({
  priceRange: z.string().min(1, "Price range is required."),
  comfortLevel: z.string().min(1, "Comfort level is required."),
  stylePreference: z.string().min(1, "Style preference is required."),
  interests: z.string().min(2, "Please describe your interests."),
  durationDays: z.coerce.number().min(1, "Duration must be at least 1 day.").max(30),
});

const recommendationSchema = z.object({
  preferences: z.string().min(10, "Please describe your preferences in more detail."),
});

export function AiRecommendationsSection() {
  const { toast } = useToast();
  const [rentalPlan, setRentalPlan] = useState<RentalPlansOutput | null>(null);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  
  const [recommendation, setRecommendation] = useState<RentalRecommendationOutput | null>(null);
  const [isGeneratingRec, setIsGeneratingRec] = useState(false);

  const planForm = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { interests: "Beaches, fine dining", durationDays: 3 },
  });

  const recForm = useForm<z.infer<typeof recommendationSchema>>({
    resolver: zodResolver(recommendationSchema),
    defaultValues: { preferences: "" },
  });

  async function onPlanSubmit(values: z.infer<typeof formSchema>) {
    setIsGeneratingPlan(true);
    setRentalPlan(null);
    try {
      const result = await generateRentalPlans(values);
      setRentalPlan(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error Generating Plan",
        description: "Could not generate a rental plan. Please try again.",
      });
    } finally {
      setIsGeneratingPlan(false);
    }
  }

  async function onRecSubmit(values: z.infer<typeof recommendationSchema>) {
    setIsGeneratingRec(true);
    setRecommendation(null);
    try {
      const result = await getRentalRecommendations({preferences: values.preferences});
      setRecommendation(result);
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Error Generating Recommendation",
        description: "Could not generate recommendations. Please try again.",
      });
    } finally {
      setIsGeneratingRec(false);
    }
  }

  return (
    <section id="ai-recommendations" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold tracking-tight inline-flex items-center gap-2">
                <Sparkles className="h-8 w-8 text-primary" />
                Let AI Plan Your Trip
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
                Get a custom-tailored rental plan or recommendations in seconds.
            </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Structured Plan Generator */}
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="inline-flex items-center gap-2"><Wand2 className="text-accent"/> Generate a Detailed Plan</CardTitle>
                    <CardDescription>Tell us your preferences for a complete itinerary.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...planForm}>
                        <form onSubmit={planForm.handleSubmit(onPlanSubmit)} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <FormField control={planForm.control} name="priceRange" render={({ field }) => (<FormItem><FormLabel>Price Range</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="e.g., Economy" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Economy">Economy</SelectItem><SelectItem value="Mid-Range">Mid-Range</SelectItem><SelectItem value="Luxury">Luxury</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                                <FormField control={planForm.control} name="comfortLevel" render={({ field }) => (<FormItem><FormLabel>Comfort Level</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="e.g., Comfortable" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Basic">Basic</SelectItem><SelectItem value="Comfortable">Comfortable</SelectItem><SelectItem value="Premium">Premium</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                                <FormField control={planForm.control} name="stylePreference" render={({ field }) => (<FormItem><FormLabel>Style Preference</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="e.g., SUV" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Sedan">Sedan</SelectItem><SelectItem value="SUV">SUV</SelectItem><SelectItem value="Convertible">Convertible</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                                <FormField control={planForm.control} name="durationDays" render={({ field }) => (<FormItem><FormLabel>Duration (Days)</FormLabel><FormControl><Input type="number" placeholder="e.g., 3" {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </div>
                            <FormField control={planForm.control} name="interests" render={({ field }) => (<FormItem><FormLabel>Interests & Activities</FormLabel><FormControl><Input placeholder="e.g., Beaches, nightlife, family activities" {...field} /></FormControl><FormMessage /></FormItem>)} />
                            <Button type="submit" disabled={isGeneratingPlan} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                                {isGeneratingPlan ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                                Generate Plan
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            {/* Free-form Recommendations */}
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="inline-flex items-center gap-2"><Bot className="text-accent" /> Get Quick Recommendations</CardTitle>
                    <CardDescription>Just tell us what you're looking for.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...recForm}>
                         <form onSubmit={recForm.handleSubmit(onRecSubmit)} className="space-y-4">
                            <FormField control={recForm.control} name="preferences" render={({ field }) => (<FormItem><FormLabel>Your Preferences</FormLabel><FormControl><Textarea placeholder="e.g., 'I need a family-friendly car for a weekend trip to the Keys. Something with good mileage.'" {...field} className="min-h-[168px]"/></FormControl><FormMessage /></FormItem>)} />
                            <Button type="submit" disabled={isGeneratingRec} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                                {isGeneratingRec ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                                Get Recommendations
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>

        {/* Results Display */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {isGeneratingPlan && <Card className="p-6 flex items-center justify-center min-h-[200px]"><Loader2 className="h-8 w-8 animate-spin text-primary" /></Card>}
            {rentalPlan && (
                <Card className="shadow-lg animate-fade-in-up">
                    <CardHeader>
                        <CardTitle>Your Personalized Rental Plan</CardTitle>
                        <CardDescription>Estimated Cost: <span className="font-bold text-primary">${rentalPlan.rentalPlan.estimatedCost}</span></CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h4 className="font-semibold inline-flex items-center gap-2"><Car size={16}/> Suggested Car</h4>
                            <p className="text-muted-foreground">{rentalPlan.rentalPlan.suggestedCar}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold inline-flex items-center gap-2"><Map size={16}/> Locations to Visit</h4>
                            <ul className="list-disc list-inside text-muted-foreground">{rentalPlan.rentalPlan.locationsToVisit.map((loc, i) => <li key={i}>{loc}</li>)}</ul>
                        </div>
                        <div>
                            <h4 className="font-semibold inline-flex items-center gap-2"><Sparkles size={16}/> Points of Interest</h4>
                            <ul className="list-disc list-inside text-muted-foreground">{rentalPlan.rentalPlan.pointsOfInterest.map((poi, i) => <li key={i}>{poi}</li>)}</ul>
                        </div>
                    </CardContent>
                </Card>
            )}

            {isGeneratingRec && <Card className="p-6 flex items-center justify-center min-h-[200px]"><Loader2 className="h-8 w-8 animate-spin text-primary" /></Card>}
            {recommendation && (
                <Card className="shadow-lg animate-fade-in-up">
                    <CardHeader>
                        <CardTitle>AI Recommendations</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div>
                            <h4 className="font-semibold">Car Recommendations</h4>
                            <p className="text-muted-foreground">{recommendation.recommendations}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold">Suggested Itinerary</h4>
                            <p className="text-muted-foreground">{recommendation.rentalPlan}</p>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
      </div>
    </section>
  );
}
