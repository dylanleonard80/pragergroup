import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  title: string;
  description?: string;
  primaryAction: {
    label: string;
    href: string;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
  variant?: "default" | "navy";
  className?: string;
}

export function CTASection({
  title,
  description,
  primaryAction,
  secondaryAction,
  variant = "default",
  className,
}: CTASectionProps) {
  const variants = {
    default: {
      bg: "bg-cream-100",
      title: "text-navy-900",
      description: "text-navy-600",
    },
    navy: {
      bg: "bg-navy-950",
      title: "text-cream-50",
      description: "text-cream-200/70",
    },
  };

  const styles = variants[variant];

  return (
    <section className={cn("py-16 lg:py-24", styles.bg, className)}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className={cn("text-3xl md:text-4xl font-display mb-4", styles.title)}>
          {title}
        </h2>
        {description && (
          <p className={cn("text-lg mb-8 max-w-2xl mx-auto", styles.description)}>
            {description}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link href={primaryAction.href}>
              {primaryAction.label}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
          {secondaryAction && (
            <Button asChild variant="outline" size="lg">
              <Link href={secondaryAction.href}>{secondaryAction.label}</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
