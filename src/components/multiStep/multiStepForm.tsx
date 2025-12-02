"use client";

import { useState } from "react";
import { bookingSchema, BookingSchema } from "@/lib/schemas/bookingSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Stepper from "./Stepper";
import StepServiceSelect from "./steps/StepServiceSelect";
import StepTimeSelect from "./steps/StepTimeSelect";
import StepUserSelect from "./steps/StepUserSelect";
import StepPayment from "./steps/StepPayment";

const steps = ["Service", "Time", "User", "Payment"];

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(0);

  const form = useForm<BookingSchema>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      service: undefined,
      startTime: "",
      endTime: "",
      userId: "",
      totalAmount: 0
    }
  });

  const next = () => setCurrentStep((s) => Math.min(s + 1, steps.length - 1));
  const prev = () => setCurrentStep((s) => Math.max(s - 1, 0));

  const onSubmit = (data: BookingSchema) => {
    console.log("Final Submission: ", data);
  };

  return (
    <div className="p-6 max-w-lg mx-auto border shadow-lg rounded-xl">
      <Stepper currentStep={currentStep} steps={steps} />

      <form onSubmit={form.handleSubmit(onSubmit)}>
        {currentStep === 0 && <StepServiceSelect next={next} form={form} />}
        {currentStep === 1 && <StepTimeSelect next={next} prev={prev} form={form} />}
        {currentStep === 2 && <StepUserSelect next={next} prev={prev} form={form} />}
        {currentStep === 3 && <StepPayment prev={prev} form={form} />}
      </form>
    </div>
  );
}
