import Link from "next/link";
import { HeroSplit } from "@/components/sections/hero-split";
import { StatsBar } from "@/components/sections/stats-bar";
import { ArrowRight, Award, Handshake, TrendingUp } from "lucide-react";

const differentiators = [
  {
    icon: Award,
    title: "Experienced Leadership",
    description:
      "Decades of combined experience across private equity, real estate, and finance guide our strategic decisions.",
  },
  {
    icon: Handshake,
    title: "Partnership Approach",
    description:
      "We build lasting relationships, working alongside our portfolio companies and borrowers as true partners.",
  },
  {
    icon: TrendingUp,
    title: "Value Creation Focus",
    description:
      "Every investment and loan is structured with a clear path to creating meaningful, sustainable value.",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSplit />
      <StatsBar />

      {/* About Section */}
      <section className="relative py-24 lg:py-32 bg-cream-50 overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-cream-100 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column - Text */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[1px] w-8 bg-gold-500" />
                <span className="text-sm font-medium tracking-[0.15em] uppercase text-gold-600">
                  Our Approach
                </span>
              </div>

              <h2 className="text-4xl lg:text-5xl font-display text-navy-950 leading-tight mb-6">
                Building Value Through
                <span className="block text-gold-gradient">Strategic Partnerships</span>
              </h2>

              <p className="text-lg text-navy-600 leading-relaxed mb-6">
                The Prager Group combines the expertise of seasoned investors
                with innovative financing solutions. Whether you&apos;re
                seeking growth capital or construction financing, we bring the
                resources and relationships to help you succeed.
              </p>

              <p className="text-navy-500 leading-relaxed mb-8">
                Our dual focus on private equity investments and construction
                lending allows us to serve a diverse range of clients, from
                established businesses seeking growth capital to developers
                bringing new projects to life.
              </p>

              <Link
                href="/about"
                className="group inline-flex items-center gap-3 text-navy-900 font-medium"
              >
                <span className="relative">
                  Learn more about us
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Right Column - Cards */}
            <div className="lg:col-span-7 lg:pl-8">
              <div className="space-y-6">
                {differentiators.map((item) => (
                  <div
                    key={item.title}
                    className="group relative bg-white border border-cream-200 p-6 lg:p-8 hover-lift"
                  >
                    {/* Left Border Accent */}
                    <div className="absolute left-0 top-0 w-[3px] h-0 bg-gold-500 transition-all duration-300 group-hover:h-full" />

                    <div className="flex gap-5">
                      <div className="flex-shrink-0 w-12 h-12 bg-navy-950 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-gold-500" />
                      </div>

                      <div>
                        <h3 className="text-lg font-display text-navy-950 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-navy-500 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 lg:py-32 bg-navy-950 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 noise-overlay" />

        {/* Corner Decorations */}
        <div className="absolute top-0 left-0 w-32 h-32">
          <div className="absolute top-8 left-8 w-24 h-24 border border-gold-500/20" />
        </div>
        <div className="absolute bottom-0 right-0 w-32 h-32">
          <div className="absolute bottom-8 right-8 w-24 h-24 border border-gold-500/20" />
        </div>

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <span className="inline-block text-sm font-medium tracking-[0.2em] uppercase text-gold-400 mb-6">
            Start a Conversation
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-cream-50 mb-6">
            Ready to explore what&apos;s possible?
          </h2>

          <p className="text-lg text-cream-200/70 max-w-2xl mx-auto mb-10">
            Whether you&apos;re seeking investment capital or construction
            financing, we&apos;d love to learn about your goals.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-500 text-navy-950 font-medium tracking-wide hover:bg-gold-400 transition-colors shimmer"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/lending/apply"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-cream-200/30 text-cream-50 font-medium tracking-wide hover:bg-cream-50/10 transition-colors"
            >
              Apply for a Loan
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
