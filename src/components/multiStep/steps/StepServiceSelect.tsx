"use client";

import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { UseFormReturn } from "react-hook-form";
import { BookingSchema } from "@/lib/schemas/bookingSchema";

interface Props { next: () => void; form: UseFormReturn<BookingSchema>; }

export default function StepServiceSelect({ next, form }: Props) {
  const { setValue, watch } = form;
  const selected = watch("service");

  return (
    <div className="space-y-4">
      <RadioGroup
        value={selected}
        onValueChange={(v) => setValue("service", v as BookingSchema["service"])}
      >
        {["meeting", "training", "consulting"].map((item) => (
          <div key={item} className="flex items-center gap-3">
            <RadioGroupItem value={item} id={item} />
            <Label htmlFor={item}>{item}</Label>
          </div>
        ))}
      </RadioGroup>

      <Button onClick={next}>Next</Button>
    </div>
  );
}
