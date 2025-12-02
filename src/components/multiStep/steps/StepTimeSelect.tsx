"use client";

import { Button } from "@/components/ui/button";
import { UseFormReturn } from "react-hook-form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BookingSchema } from "@/lib/schemas/bookingSchema";

interface Props { next: () => void; prev: () => void; form: UseFormReturn<BookingSchema>; }

export default function StepTimeSelect({ next, prev, form }: Props) {
  const { setValue, watch } = form;
  const startTime = watch("startTime");

  const onSelect = (v: string) => {
    setValue("startTime", v);
    const [h] = v.split(":").map(Number);
    const endHour = (h + 1) % 24;
    setValue("endTime", `${String(endHour).padStart(2, "0")}:00`);
  };

  const times = Array.from({ length: 24 }).map((_, h) => `${String(h).padStart(2, "0")}:00`);

  return (
    <div className="space-y-4">
      <Select value={startTime} onValueChange={onSelect}>
        <SelectTrigger><SelectValue placeholder="Select start time" /></SelectTrigger>
        <SelectContent>
          {times.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
        </SelectContent>
      </Select>

      <div>End Time: <b>{watch("endTime")}</b></div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={prev}>Back</Button>
        <Button onClick={next} disabled={!startTime}>Next</Button>
      </div>
    </div>
  );
}
