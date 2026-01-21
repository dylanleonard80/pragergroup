import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSplit() {
  return (
    <section className="relative min-h-screen pt-24">
      {/* Video Background */}
      <div className="absolute inset-0 overflow-hidden bg-navy-950">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="/images/hero-poster.jpg"
        >
          <source src="/images/hero-video.webm" type="video/webm" />
        </video>
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-navy-950/70" />
        {/* Gradient Overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/30 via-transparent to-navy-950/80" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-8">
          <div className="h-[1px] w-12 bg-gold-500" />
          <span className="text-sm font-medium tracking-[0.2em] uppercase text-gold-400">
            Est. 2008
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-display text-cream-50 leading-[0.95] mb-8">
          Investing in
          <br />
          <span className="text-gold-gradient">Tomorrow&apos;s</span>
          <br />
          Growth
        </h1>

        {/* Subtitle */}
        <p className="text-lg lg:text-xl text-cream-200/90 max-w-xl mb-16 leading-relaxed">
          A private equity firm and construction lending platform dedicated to
          building lasting value through strategic partnerships.
        </p>

        {/* Split Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Private Equity Card */}
          <Link
            href="/private-equity"
            className="group relative block overflow-hidden bg-navy-950 text-cream-50 p-8 lg:p-12 min-h-[360px] hover-lift"
          >
            {/* Corner Accent */}
            <div className="absolute top-0 right-0 w-24 h-24">
              <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-l from-gold-500 to-transparent" />
              <div className="absolute top-0 right-0 h-full w-[1px] bg-gradient-to-b from-gold-500 to-transparent" />
            </div>

            {/* Number */}
            <span className="block text-gold-500/30 text-[120px] font-display leading-none absolute -bottom-8 -right-4">
              01
            </span>

            {/* Content */}
            <div className="relative z-10">
              <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-gold-400 mb-6">
                Investment Platform
              </span>

              <h2 className="text-3xl lg:text-4xl font-display mb-4">
                Private Equity
              </h2>

              <p className="text-cream-200/80 text-lg leading-relaxed mb-8 max-w-sm">
                Strategic investments in established companies with proven
                potential and experienced management teams.
              </p>

              <div className="flex items-center gap-3 text-gold-400 font-medium">
                <span>Explore Investments</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" />
              </div>
            </div>

            {/* Hover Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-navy-800/0 to-navy-800/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </Link>

          {/* Construction Lending Card */}
          <Link
            href="/lending"
            className="group relative block overflow-hidden bg-cream-100 border border-cream-200 text-navy-950 p-8 lg:p-12 min-h-[360px] hover-lift"
          >
            {/* Corner Accent */}
            <div className="absolute top-0 right-0 w-24 h-24">
              <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-l from-gold-500 to-transparent" />
              <div className="absolute top-0 right-0 h-full w-[1px] bg-gradient-to-b from-gold-500 to-transparent" />
            </div>

            {/* Number */}
            <span className="block text-navy-900/[0.06] text-[120px] font-display leading-none absolute -bottom-8 -right-4">
              02
            </span>

            {/* Content */}
            <div className="relative z-10">
              <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-gold-600 mb-6">
                Financing Solutions
              </span>

              <h2 className="text-3xl lg:text-4xl font-display mb-4">
                Construction Lending
              </h2>

              <p className="text-navy-600 text-lg leading-relaxed mb-8 max-w-sm">
                Flexible financing for ground-up construction, bridge loans,
                and renovation projects.
              </p>

              <div className="flex items-center gap-3 text-gold-600 font-medium">
                <span>View Loan Programs</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" />
              </div>
            </div>

            {/* Hover Background */}
            <div className="absolute inset-0 bg-cream-200/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </Link>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs font-medium tracking-[0.15em] uppercase text-cream-300">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-gold-500 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
