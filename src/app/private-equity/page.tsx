"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Target,
  TrendingUp,
  Users,
  Shield,
  Briefcase,
  BarChart3,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { FeatureCards } from "@/components/sections/feature-cards";
import { TeamGrid, type TeamMember } from "@/components/sections/team-grid";
import { CTASection } from "@/components/sections/cta-section";
import { Button } from "@/components/ui/button";

const investmentPhilosophy = [
  {
    title: "Value Creation",
    description:
      "We partner with management teams to drive operational improvements and strategic growth initiatives.",
    icon: TrendingUp,
  },
  {
    title: "Long-Term Focus",
    description:
      "Our patient capital approach allows portfolio companies to pursue sustainable growth without short-term pressures.",
    icon: Target,
  },
  {
    title: "Active Partnership",
    description:
      "We work collaboratively with founders and executives, providing strategic guidance and resources.",
    icon: Users,
  },
  {
    title: "Risk Management",
    description:
      "Disciplined underwriting and thorough due diligence help protect capital while identifying opportunities.",
    icon: Shield,
  },
];

const investmentCriteria = [
  "Revenue between $10M - $100M",
  "Established market position",
  "Experienced management team",
  "Clear path to growth",
  "Defensible competitive advantage",
  "Strong unit economics",
];

const sectors = [
  "Business Services",
  "Healthcare Services",
  "Technology & Software",
  "Industrial Services",
  "Consumer Services",
  "Financial Services",
];

const teamMembers: TeamMember[] = [
  {
    name: "Michael Prager",
    role: "Managing Partner",
    bio: "Over 25 years of experience in private equity and investment banking. Previously led investments at a major PE firm.",
    email: "michael@pragergroup.com",
    linkedin: "#",
  },
  {
    name: "Sarah Chen",
    role: "Partner",
    bio: "Former investment banker with expertise in healthcare and technology sectors. MBA from Wharton.",
    email: "sarah@pragergroup.com",
    linkedin: "#",
  },
  {
    name: "David Rodriguez",
    role: "Principal",
    bio: "Background in operations and management consulting. Specializes in portfolio company value creation.",
    email: "david@pragergroup.com",
    linkedin: "#",
  },
];

const portfolioCompanies = [
  { name: "TechFlow Solutions", sector: "Technology", status: "Current" },
  { name: "MedServe Healthcare", sector: "Healthcare", status: "Current" },
  { name: "BuildRight Services", sector: "Industrial", status: "Current" },
  { name: "DataPro Analytics", sector: "Technology", status: "Realized" },
  { name: "ServiceFirst Corp", sector: "Business Services", status: "Realized" },
  { name: "GreenEnergy Systems", sector: "Industrial", status: "Realized" },
];

export default function PrivateEquityPage() {
  return (
    <>
      {/* Hero */}
      <PageHeader
        title="Private Equity"
        subtitle="Strategic investments in growing companies with proven potential and experienced management teams. We partner with businesses to drive value creation and sustainable growth."
        variant="navy"
      />

      {/* Investment Philosophy */}
      <SectionWrapper variant="cream">
        <FeatureCards
          title="Investment Philosophy"
          subtitle="Our approach combines disciplined investing with hands-on partnership to create lasting value."
          features={investmentPhilosophy}
          columns={4}
        />
      </SectionWrapper>

      {/* Investment Criteria */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
              Investment Criteria
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              We seek established businesses with strong fundamentals and clear
              growth opportunities. Our ideal partners share our commitment to
              building lasting value.
            </p>
            <ul className="space-y-3">
              {investmentCriteria.map((criteria) => (
                <li key={criteria} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold-500 flex-shrink-0" />
                  <span className="text-gray-700">{criteria}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
              Target Sectors
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              We have deep expertise across a range of industries, with a
              particular focus on sectors where we can add meaningful operational
              value.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {sectors.map((sector) => (
                <div
                  key={sector}
                  className="bg-gray-50 rounded-lg p-4 flex items-center gap-3"
                >
                  <Briefcase className="w-5 h-5 text-gold-600" />
                  <span className="font-medium text-navy-900">{sector}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Portfolio */}
      <SectionWrapper variant="cream">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            Portfolio & Track Record
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A selection of current and former portfolio companies representing
            our investment approach across various sectors.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioCompanies.map((company, index) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-6 shadow-lg shadow-gray-200/50"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-navy-900/10 flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-navy-900" />
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    company.status === "Current"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {company.status}
                </span>
              </div>
              <h3 className="text-lg font-bold text-navy-900 mb-1">
                {company.name}
              </h3>
              <p className="text-gray-500 text-sm">{company.sector}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Team */}
      <SectionWrapper>
        <TeamGrid
          title="Our Team"
          subtitle="Experienced professionals dedicated to building successful partnerships with our portfolio companies."
          members={teamMembers}
        />
      </SectionWrapper>

      {/* CTA */}
      <CTASection
        title="Interested in Partnering With Us?"
        description="Whether you're a business owner exploring options or an intermediary with a potential opportunity, we'd love to hear from you."
        primaryAction={{
          label: "Contact Us",
          href: "/contact",
        }}
        secondaryAction={{
          label: "Learn More About Us",
          href: "/about",
        }}
        variant="navy"
      />
    </>
  );
}
