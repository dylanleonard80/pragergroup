import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  variant?: "default" | "cream" | "navy";
  size?: "sm" | "md" | "lg";
}

export const SectionWrapper = forwardRef<HTMLElement, SectionWrapperProps>(
  ({ className, variant = "default", size = "md", children, ...props }, ref) => {
    const variants = {
      default: "bg-cream-50",
      cream: "bg-cream-100",
      navy: "bg-navy-950 text-cream-50",
    };

    const sizes = {
      sm: "py-16 lg:py-20",
      md: "py-20 lg:py-28",
      lg: "py-28 lg:py-36",
    };

    return (
      <section
        ref={ref}
        className={cn(variants[variant], sizes[size], className)}
        {...props}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">{children}</div>
      </section>
    );
  }
);

SectionWrapper.displayName = "SectionWrapper";
