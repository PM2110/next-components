import { z } from "zod";

export const bookingSchema = z.object({
  service: z.enum(["Automatic", "Manual", "Rent"]),
  startTime: z.string(),
  endTime: z.string(),
  userId: z.string(),
  totalAmount: z.number()
});

export type BookingSchema = z.infer<typeof bookingSchema>;
