"use client";

import { Button } from "@/components/ui/button";
import { UseFormReturn } from "react-hook-form";
import { BookingSchema } from "@/lib/schemas/bookingSchema";

interface Props { next: () => void; prev: () => void; form: UseFormReturn<BookingSchema>; }

const mockUsers = [
  { id: "u1", name: "John Doe" },
  { id: "u2", name: "Sarah Smith" },
  { id: "u3", name: "Manan Patel" },
];

export default function StepUserSelect({ next, prev, form }: Props) {
  const { setValue, watch } = form;
  const selected = watch("userId");

  return (
    <div className="space-y-4">
      {mockUsers.map((u) => (
        <Button
          key={u.id}
          variant={selected === u.id ? "default" : "outline"}
          className="w-full"
          onClick={() => setValue("userId", u.id)}
        >
          {u.name}
        </Button>
      ))}

      <div className="flex gap-3">
        <Button variant="outline" onClick={prev}>Back</Button>
        <Button onClick={next} disabled={!selected}>Next</Button>
      </div>
    </div>
  );
}
