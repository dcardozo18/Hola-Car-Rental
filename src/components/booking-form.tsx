"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { format } from "date-fns";
import { CalendarIcon, MapPin, Search, Check, DollarSign, Languages } from "lucide-react";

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
import { Checkbox } from "./ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

const formSchema = z.object({
  pickupLocation: z.string().min(2, {
    message: "Location must be at least 2 characters.",
  }),
  pickupDate: z.date({
    required_error: "A pick-up date is required.",
  }),
  pickupTime: z.string({
    required_error: "A pick-up time is required.",
  }),
  dropoffDate: z.date({
    required_error: "A drop-off date is required.",
  }),
  dropoffTime: z.string({
    required_error: "A drop-off time is required.",
  }),
  returnInOtherCity: z.boolean().default(false),
  dropoffLocation: z.string().optional(),
}).refine(data => {
  if (data.returnInOtherCity) {
    return !!data.dropoffLocation && data.dropoffLocation.length >= 2;
  }
  return true;
}, {
  message: "Drop-off location must be at least 2 characters.",
  path: ["dropoffLocation"],
});

const timeOptions = Array.from({ length: 24 }, (_, i) => {
    const hour = i.toString().padStart(2, '0');
    return `${hour}:00`;
});

export function BookingForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pickupLocation: "Miami International Airport",
      pickupDate: new Date(),
      pickupTime: "10:00",
      dropoffDate: new Date(new Date().setDate(new Date().getDate() + 3)),
      dropoffTime: "10:00",
      returnInOtherCity: false,
      dropoffLocation: "",
    },
  });

  const returnInOtherCity = form.watch("returnInOtherCity");

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Searching for cars...",
      description: "This is a demo. No actual search will be performed.",
    });
    console.log(values);
  }

  return (
    <div className="rounded-lg border border-border/20 bg-background/80 p-4 shadow-2xl backdrop-blur-sm md:p-6">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-1 items-end gap-4"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-[1fr,1fr,auto]">
            <FormField
              control={form.control}
              name="pickupLocation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white/80">Pick-up Location</FormLabel>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <FormControl>
                      <Input placeholder="City, airport, or address" {...field} className="pl-9" />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
             {returnInOtherCity && (
              <FormField
                control={form.control}
                name="dropoffLocation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/80">Drop-off Location</FormLabel>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <FormControl>
                        <Input placeholder="Return city, airport, or address" {...field} className="pl-9" />
                      </FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            <FormField
                control={form.control}
                name="returnInOtherCity"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center space-x-2 space-y-0 pt-6">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="border-white text-white"
                      />
                    </FormControl>
                    <FormLabel className="text-white/80">Return in another city</FormLabel>
                  </FormItem>
                )}
              />
          </div>
          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-2 lg:grid-cols-[1fr,100px,1fr,100px,auto]">
            <FormField
              control={form.control}
              name="pickupDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-white/80">Pick-up Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
                control={form.control}
                name="pickupTime"
                render={({ field }) => (
                  <FormItem>
                     <FormLabel className="text-white/80">Time</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {timeOptions.map(time => <SelectItem key={time} value={time}>{time}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
            />
            <FormField
              control={form.control}
              name="dropoffDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-white/80">Drop-off Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < form.getValues("pickupDate")}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
                control={form.control}
                name="dropoffTime"
                render={({ field }) => (
                  <FormItem>
                     <FormLabel className="text-white/80">Time</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {timeOptions.map(time => <SelectItem key={time} value={time}>{time}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
            />
            <Button type="submit" size="lg" className="w-full h-10 bg-accent hover:bg-accent/90 text-accent-foreground text-base">
              <Search className="h-5 w-5 mr-2" />
              Search
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
