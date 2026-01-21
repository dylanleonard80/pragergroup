import {
  Target,
  Eye,
  Heart,
  Award,
  TrendingUp,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { TeamGrid, type TeamMember } from "@/components/sections/team-grid";
import { CTASection } from "@/components/sections/cta-section";

const values = [
  {
    icon: Target,
    title: "Excellence",
    description:
      "We hold ourselves to the highest standards in everything we do, from deal execution to client service.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description:
      "Trust is the foundation of our relationships. We operate with transparency and honesty in all dealings.",
  },
  {
    icon: Users,
    title: "Partnership",
    description:
      "We work collaboratively with our portfolio companies, borrowers, and partners to achieve mutual success.",
  },
  {
    icon: TrendingUp,
    title: "Innovation",
    description:
      "We embrace creative solutions and new approaches to drive value and solve complex challenges.",
  },
];

const milestones = [
  { year: "2008", event: "Founded The Prager Group" },
  { year: "2012", event: "Launched construction lending division" },
  { year: "2015", event: "Reached $100M in AUM" },
  { year: "2018", event: "Expanded to multi-state lending operations" },
  { year: "2021", event: "Surpassed $500M in total capital deployed" },
  { year: "2024", event: "Continued growth and platform expansion" },
];

const leadershipTeam: TeamMember[] = [
  {
    name: "Michael Prager",
    role: "Founder & CEO",
    bio: "Michael founded The Prager Group with a vision to build a differentiated investment platform. With over 30 years of experience in private equity and real estate finance, he leads the firm's strategic direction and investment activities.",
    email: "michael@pragergroup.com",
  },
  {
    name: "Rebecca Williams",
    role: "President & COO",
    bio: "Rebecca oversees the firm's day-to-day operations and leads our construction lending platform. She brings 20+ years of experience in commercial real estate and structured finance.",
    email: "rebecca@pragergroup.com",
  },
  {
    name: "James Chen",
    role: "Managing Director, Investments",
    bio: "James leads the private equity investment team, managing deal sourcing, due diligence, and portfolio management. Previously, he held senior roles at leading PE firms.",
    email: "james@pragergroup.com",
  },
  {
    name: "Sarah Martinez",
    role: "Managing Director, Lending",
    bio: "Sarah heads the lending origination team and manages key borrower relationships. She has structured over $1 billion in construction and bridge loans throughout her career.",
    email: "sarah@pragergroup.com",
  },
  {
    name: "David Park",
    role: "CFO",
    bio: "David manages the firm's financial operations, reporting, and investor relations. He brings expertise from his prior roles at major financial institutions.",
    email: "david@pragergroup.com",
  },
  {
    name: "Emily Johnson",
    role: "General Counsel",
    bio: "Emily oversees all legal matters and ensures compliance across the organization. She previously practiced at a top law firm specializing in investment funds.",
    email: "emily@pragergroup.com",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About The Prager Group"
        subtitle="A private equity firm and construction lending platform built on experience, integrity, and a commitment to creating value for our partners."
        variant="navy"
      />

      {/* Mission & Vision */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <div className="inline-flex items-center justify-center w-12 h-12 bg-navy-950 mb-4">
              <Target className="w-6 h-6 text-gold-500" />
            </div>
            <h2 className="text-2xl font-display text-navy-900 mb-4">Our Mission</h2>
            <p className="text-navy-600 text-lg">
              To be a trusted partner for businesses seeking growth capital and
              developers pursuing construction financing. We combine disciplined
              investing with hands-on support to help our partners achieve their
              goals.
            </p>
          </div>

          <div>
            <div className="inline-flex items-center justify-center w-12 h-12 bg-navy-950 mb-4">
              <Eye className="w-6 h-6 text-gold-500" />
            </div>
            <h2 className="text-2xl font-display text-navy-900 mb-4">Our Vision</h2>
            <p className="text-navy-600 text-lg">
              To build lasting partnerships that create value for all
              stakeholders. We envision a future where our portfolio companies
              thrive and our borrowers successfully complete their projects,
              contributing to economic growth in the communities we serve.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* Our Story */}
      <SectionWrapper variant="cream">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-display text-navy-900 mb-6">
              Our Story
            </h2>
            <p className="text-navy-600 text-lg mb-4">
              The Prager Group was founded in 2008 with a clear vision: to build
              an investment platform that combines the best practices of private
              equity with the flexibility and responsiveness of a boutique firm.
            </p>
            <p className="text-navy-600 text-lg mb-4">
              What started as a small team making targeted investments has grown
              into a diversified platform serving both private equity investors
              and real estate developers. Our construction lending division,
              launched in 2012, has become a leading provider of financing for
              residential and commercial projects.
            </p>
            <p className="text-navy-600 text-lg">
              Today, we manage over $500 million in assets and have helped
              countless businesses and developers achieve their objectives. Our
              success is built on the relationships we&apos;ve developed and the
              trust our partners place in us.
            </p>
          </div>

          <div className="bg-white border border-cream-200 p-6">
            <h3 className="text-lg font-display text-navy-900 mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-gold-500" />
              Key Milestones
            </h3>
            <div className="space-y-4">
              {milestones.map((milestone) => (
                <div
                  key={milestone.year}
                  className="flex gap-4 items-start"
                >
                  <span className="flex-shrink-0 w-16 text-gold-600 font-display">
                    {milestone.year}
                  </span>
                  <span className="text-navy-600">{milestone.event}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Values */}
      <SectionWrapper>
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display text-navy-900 mb-4">
              Our Values
            </h2>
            <p className="text-navy-600 text-lg max-w-2xl mx-auto">
              These core principles guide our decisions and shape our culture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-navy-950 mb-4">
                  <value.icon className="w-7 h-7 text-gold-500" />
                </div>
                <h3 className="text-xl font-display text-navy-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-navy-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Leadership Team */}
      <SectionWrapper variant="cream">
        <TeamGrid
          title="Leadership Team"
          subtitle="Our experienced leadership team brings together decades of expertise in private equity, real estate, and finance."
          members={leadershipTeam}
        />
      </SectionWrapper>

      {/* CTA */}
      <CTASection
        title="Ready to Work With Us?"
        description="Whether you're exploring investment opportunities or need construction financing, we'd love to start a conversation."
        primaryAction={{
          label: "Contact Us",
          href: "/contact",
        }}
        secondaryAction={{
          label: "View Our Services",
          href: "/private-equity",
        }}
        variant="navy"
      />
    </>
  );
}
