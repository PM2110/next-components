export default function Stepper({ currentStep, steps }: { currentStep: number; steps: string[] }) {
  return (
    <div className="flex justify-between mb-6">
      {steps.map((_, i) => (
        <div
          key={i}
          className={`w-8 h-8 flex items-center justify-center rounded-full text-white ${i <= currentStep ? "bg-black" : "bg-gray-300"}`}
        >
          {i + 1}
        </div>
      ))}
    </div>
  );
}
