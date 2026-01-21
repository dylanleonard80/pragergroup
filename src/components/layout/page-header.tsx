import { cn } from "@/lib/utils";

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  variant?: "default" | "centered" | "navy";
  className?: string;
}

export function PageHeader({
  title,
  subtitle,
  eyebrow,
  variant = "default",
  className,
}: PageHeaderProps) {
  const isNavy = variant === "navy";
  const isCentered = variant === "centered";

  return (
    <section
      className={cn(
        "relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden",
        isNavy ? "bg-navy-950" : "bg-cream-50",
        className
      )}
    >
      {/* Background Pattern */}
      {isNavy && (
        <div className="absolute inset-0 noise-overlay" />
      )}

      {/* Decorative Corner */}
      <div
        className={cn(
          "absolute top-8 right-8 w-24 h-24 border hidden lg:block",
          isNavy ? "border-gold-500/10" : "border-navy-950/5"
        )}
      />

      {/* Decorative Line */}
      <div
        className={cn(
          "absolute bottom-0 left-0 right-0 h-[1px]",
          isNavy
            ? "bg-gradient-to-r from-transparent via-gold-500/30 to-transparent"
            : "bg-gradient-to-r from-transparent via-navy-950/10 to-transparent"
        )}
      />

      <div
        className={cn(
          "relative max-w-7xl mx-auto px-6 lg:px-8",
          isCentered && "text-center"
        )}
      >
        {/* Eyebrow */}
        <div
          className={cn(
            "flex items-center gap-3 mb-6",
            isCentered && "justify-center"
          )}
        >
          {!isCentered && (
            <div
              className={cn(
                "h-[1px] w-8",
                isNavy ? "bg-gold-500" : "bg-gold-500"
              )}
            />
          )}
          <span
            className={cn(
              "text-sm font-medium tracking-[0.15em] uppercase",
              isNavy ? "text-gold-400" : "text-gold-600"
            )}
          >
            {eyebrow || "The Prager Group"}
          </span>
        </div>

        {/* Title */}
        <h1
          className={cn(
            "text-4xl md:text-5xl lg:text-6xl font-display leading-[1.1]",
            isNavy ? "text-cream-50" : "text-navy-950",
            isCentered ? "max-w-4xl mx-auto" : "max-w-3xl"
          )}
        >
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p
            className={cn(
              "mt-6 text-lg lg:text-xl leading-relaxed",
              isNavy ? "text-cream-200/70" : "text-navy-600",
              isCentered ? "max-w-2xl mx-auto" : "max-w-2xl"
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
