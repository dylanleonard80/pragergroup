interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

interface StatsBarProps {
  stats?: Stat[];
}

const defaultStats: Stat[] = [
  { value: "$500", suffix: "M+", label: "Assets Under Management" },
  { value: "25", suffix: "+", label: "Portfolio Companies" },
  { value: "15", suffix: "+", label: "Years of Excellence" },
  { value: "98", suffix: "%", label: "Client Satisfaction" },
];

export function StatsBar({ stats = defaultStats }: StatsBarProps) {
  return (
    <section className="relative bg-navy-950 py-20 lg:py-28 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 noise-overlay" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

      {/* Geometric Accents */}
      <div className="absolute top-8 left-8 w-20 h-20 border border-gold-500/10" />
      <div className="absolute bottom-8 right-8 w-20 h-20 border border-gold-500/10" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="relative text-center group"
            >
              {/* Divider (except first item) */}
              {index > 0 && (
                <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-[1px] h-16 bg-gradient-to-b from-transparent via-gold-500/30 to-transparent" />
              )}

              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl md:text-5xl lg:text-6xl font-display text-cream-50">
                  {stat.value}
                </span>
                {stat.suffix && (
                  <span className="text-2xl md:text-3xl font-display text-gold-500">
                    {stat.suffix}
                  </span>
                )}
              </div>

              <div className="mt-3 text-sm md:text-base text-cream-200/60 tracking-wide">
                {stat.label}
              </div>

              {/* Hover underline */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gold-500 transition-all duration-300 group-hover:w-12" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
