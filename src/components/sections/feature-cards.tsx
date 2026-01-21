import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

interface FeatureCardsProps {
  title?: string;
  subtitle?: string;
  features: Feature[];
  columns?: 2 | 3 | 4;
  className?: string;
}

export function FeatureCards({
  title,
  subtitle,
  features,
  columns = 3,
  className,
}: FeatureCardsProps) {
  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div className={cn("", className)}>
      {(title || subtitle) && (
        <div className="text-center mb-12 lg:mb-16">
          {title && (
            <h2 className="text-3xl md:text-4xl font-display text-navy-900 mb-4">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-navy-600 text-lg max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div className={cn("grid grid-cols-1 gap-8", gridCols[columns])}>
        {features.map((feature) => (
          <div
            key={feature.title}
            className="bg-white border border-cream-200 p-6 lg:p-8 hover-lift"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 bg-navy-950 mb-4">
              <feature.icon className="w-6 h-6 text-gold-500" />
            </div>
            <h3 className="text-xl font-display text-navy-900 mb-2">
              {feature.title}
            </h3>
            <p className="text-navy-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
