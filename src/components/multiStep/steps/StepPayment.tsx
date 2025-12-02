"use client";

import { Button } from "@/components/ui/button";
import { UseFormReturn } from "react-hook-form";
import { BookingSchema } from "@/lib/schemas/bookingSchema";

interface Props { prev: () => void; form: UseFormReturn<BookingSchema>; }

export default function StepPayment({ prev, form }: Props) {
  const { watch, setValue } = form;

  const calculate = () => {
    setValue("totalAmount", 100);
  };

  calculate();

  return (
    <div className="space-y-4">
      <p><b>Total Amount:</b> ₹{watch("totalAmount")}</p>

      <div className="flex gap-3">
        <Button variant="outline" onClick={prev}>Back</Button>
        <Button type="submit">Submit</Button>
      </div>
    </div>
  );
}
