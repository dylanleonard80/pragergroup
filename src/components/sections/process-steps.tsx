import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
  icon?: LucideIcon;
}

interface ProcessStepsProps {
  title: string;
  subtitle?: string;
  steps: ProcessStep[];
  className?: string;
}

export function ProcessSteps({
  title,
  subtitle,
  steps,
  className,
}: ProcessStepsProps) {
  return (
    <div className={cn("", className)}>
      <div className="text-center mb-12 lg:mb-16">
        <h2 className="text-3xl md:text-4xl font-display text-navy-900 mb-4">
          {title}
        </h2>
        {subtitle && (
          <p className="text-navy-600 text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <div key={step.number} className="relative">
            {/* Connector line */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-8 left-1/2 w-full h-[1px] bg-cream-300" />
            )}

            <div className="relative bg-white border border-cream-200 p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-navy-950 text-gold-500 text-2xl font-display mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-display text-navy-900 mb-2">
                {step.title}
              </h3>
              <p className="text-navy-600">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
