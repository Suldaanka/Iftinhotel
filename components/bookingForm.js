"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectGroup, SelectLabel } from "./ui/select";
import { Button } from "./ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";

// Validation schema
const bookingSchema = z.object({
  checkIn: z.string().min(1, "Check-in date is required"),
  checkOut: z.string().min(1, "Check-out date is required"),
  guest: z.string().min(1, "Number of guests is required"),
  roomId: z.string().min(1, "Room is required"),
});

export default function BookingForm() {
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      checkIn: "",
      checkOut: "",
      guest: "",
      roomId: "",
    },
  });

  // Static rooms data
  const roomsData = [
    { id: "1", number: "101", type: "Single Room", price: 100, status: "AVAILABLE" },
    { id: "2", number: "102", type: "Double Room", price: 150, status: "AVAILABLE" },
    { id: "3", number: "201", type: "Family Suite", price: 250, status: "AVAILABLE" },
  ];

  const onSubmit = (values) => {
    toast.success("Booking Request Received", {
      description: "This is a demo. No actual booking was made.",
    });
    form.reset();
  };


  return (
    <div className="w-full max-w-5xl rounded-lg bg-card p-6 shadow-lg">
      <h2 className="mb-4 text-center text-2xl font-bold">Book Your Stay</h2>
      <Tabs defaultValue="reservation" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="reservation">Reservation</TabsTrigger>
          <TabsTrigger value="availability">Check Availability</TabsTrigger>
        </TabsList>

        {/* Reservation Tab */}
        <TabsContent value="reservation" className="mt-4">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex flex-col md:flex-row gap-4"
            >
              {/* Check In */}
              <FormField
                control={form.control}
                name="checkIn"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Check In</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Check Out */}
              <FormField
                control={form.control}
                name="checkOut"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Check Out</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Guests */}
              <FormField
                control={form.control}
                name="guest"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Guests</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select guests" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Guests</SelectLabel>
                            {[1, 2, 3, 4, 5].map((num) => (
                              <SelectItem key={num} value={num.toString()}>
                                {num} Guest{num > 1 && "s"}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Room ID */}
              <FormField
                control={form.control}
                name="roomId"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Room</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a room" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Available Rooms</SelectLabel>
                            {roomsData.map((room) => (
                              <SelectItem key={room.id} value={room.id}>
                                {room.type} (${room.price})
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Submit */}
              <div className="flex items-end">
                <Button
                  type="submit"
                  className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Book Now
                </Button>
              </div>
            </form>
          </Form>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Best rate guaranteed. No reservation fees.
          </p>
        </TabsContent>

        {/* Availability Tab */}
        <TabsContent value="availability" className="mt-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input type="date" placeholder="Check In" />
            </div>
            <div className="flex-1">
              <Input type="date" placeholder="Check Out" />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={() => toast.info("Availability check is demo only.")}>
              Check Availability
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
