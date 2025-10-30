
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { format } from "date-fns";
import { CalendarIcon, MapPin } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const formSchema = z.object({
  filter: z.enum(["with-driver", "without-driver"]).default("without-driver"),
  roundTrip: z.boolean().default(true),
  departureLocation: z.string().min(2, "Departure location is required."),
  returnLocation: z.string().min(2, "Return location is required."),
  pickupDate: z.date({ required_error: "A pick-up date is required." }),
  returnDate: z.date({ required_error: "A return date is required." }),
});

export function BookingForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      filter: "without-driver",
      roundTrip: true,
      departureLocation: "Miami, FL",
      returnLocation: "Miami, FL",
      pickupDate: new Date(),
      returnDate: new Date(new Date().setDate(new Date().getDate() + 3)),
    },
  });

  const roundTrip = form.watch("roundTrip");
  
  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Searching for cars...",
      description: "This is a demo. No actual search will be performed.",
    });
    console.log(values);
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-black/50 p-6 shadow-2xl backdrop-blur-lg">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <FormField
              control={form.control}
              name="filter"
              render={({ field }) => (
                <FormItem className="flex items-center gap-4 space-y-0">
                  <FormLabel className="text-sm font-medium text-white/80">Filter:</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex items-center gap-2"
                    >
                      <FormItem className="relative">
                        <FormControl>
                          <RadioGroupItem value="with-driver" id="with-driver" className="sr-only"/>
                        </FormControl>
                        <FormLabel htmlFor="with-driver"
                          className={cn("cursor-pointer rounded-full border border-primary/50 px-4 py-1.5 text-sm transition-colors",
                          field.value === 'with-driver' ? 'bg-primary text-black font-semibold' : 'text-white/80 hover:bg-white/10')}>
                          With Driver
                        </FormLabel>
                      </FormItem>
                      <FormItem>
                        <FormControl>
                          <RadioGroupItem value="without-driver" id="without-driver" className="sr-only"/>
                        </FormControl>
                        <FormLabel htmlFor="without-driver"
                          className={cn("cursor-pointer rounded-full border border-transparent px-4 py-1.5 text-sm transition-colors",
                          field.value === 'without-driver' ? 'bg-primary text-black font-semibold' : 'text-white/80 hover:bg-white/10')}>
                          Without Driver
                        </FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="roundTrip"
              render={({ field }) => (
                <FormItem className="flex items-center gap-3 space-y-0">
                  <FormLabel htmlFor="round-trip" className="text-sm font-medium text-white/80">Round-Trip</FormLabel>
                  <FormControl>
                    <Switch
                      id="round-trip"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-2 lg:grid-cols-5">
            <FormField
              control={form.control}
              name="departureLocation"
              render={({ field }) => (
                <FormItem className="lg:col-span-1">
                  <FormLabel className="text-white/80">Departure</FormLabel>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                    <FormControl>
                      <Input placeholder="City, Place" {...field} className="pl-9 bg-white/5 border-white/20 text-white placeholder:text-white/40 h-12" />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="returnLocation"
              render={({ field }) => (
                <FormItem className="lg:col-span-1">
                  <FormLabel className="text-white/80">Return Location</FormLabel>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                    <FormControl>
                      <Input placeholder="City, Place" {...field} className="pl-9 bg-white/5 border-white/20 text-white placeholder:text-white/40 h-12" disabled={roundTrip}/>
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="pickupDate"
              render={({ field }) => (
                <FormItem className="lg:col-span-1">
                  <FormLabel className="text-white/80">Pick-Up Time</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white h-12", !field.value && "text-white/40")}>
                          <CalendarIcon className="mr-2 h-4 w-4 text-primary" />
                          {field.value ? format(field.value, "dd MMM yyyy") : <span>Pick a date</span>}
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))} initialFocus />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="returnDate"
              render={({ field }) => (
                <FormItem className="lg:col-span-1">
                  <FormLabel className="text-white/80">Return Time</FormLabel>
                   <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white h-12", !field.value && "text-white/40")}>
                          <CalendarIcon className="mr-2 h-4 w-4 text-primary" />
                          {field.value ? format(field.value, "dd MMM yyyy") : <span>Pick a date</span>}
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < form.getValues("pickupDate")} initialFocus />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="w-full h-12 bg-primary hover:bg-primary/90 text-black text-base font-bold shadow-[0_4px_20px_hsl(var(--primary)/0.4)] lg:col-span-1">
              Book Now
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}

    