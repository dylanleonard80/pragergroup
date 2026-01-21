"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Building2,
  ArrowLeftRight,
  Hammer,
  Clock,
  DollarSign,
  Users,
  CheckCircle2,
  FileText,
  Handshake,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { ProcessSteps, type ProcessStep } from "@/components/sections/process-steps";
import { FeatureCards, type Feature } from "@/components/sections/feature-cards";
import { CTASection } from "@/components/sections/cta-section";
import { Button } from "@/components/ui/button";

const loanProducts = [
  {
    title: "Ground-Up Construction",
    description:
      "Financing for new construction projects from land acquisition through completion. Competitive rates for residential and commercial developments.",
    icon: Building2,
    features: [
      "Up to 75% LTC",
      "12-24 month terms",
      "Interest-only payments",
      "Flexible draw schedules",
    ],
  },
  {
    title: "Bridge Loans",
    description:
      "Short-term financing to bridge the gap between acquisition and permanent financing. Quick closings for time-sensitive opportunities.",
    icon: ArrowLeftRight,
    features: [
      "Up to 80% LTV",
      "6-18 month terms",
      "Fast closings",
      "Minimal documentation",
    ],
  },
  {
    title: "Renovation & Rehab",
    description:
      "Financing for property renovations and value-add projects. Funds released in stages as work progresses.",
    icon: Hammer,
    features: [
      "Up to 90% of renovation costs",
      "6-18 month terms",
      "Staged disbursements",
      "Experienced borrower programs",
    ],
  },
];

const processSteps: ProcessStep[] = [
  {
    number: 1,
    title: "Submit Application",
    description:
      "Complete our simple online application with basic project and borrower information.",
  },
  {
    number: 2,
    title: "Quick Review",
    description:
      "Our team reviews your application and provides preliminary feedback within 24-48 hours.",
  },
  {
    number: 3,
    title: "Term Sheet",
    description:
      "Receive a detailed term sheet outlining loan structure, rates, and requirements.",
  },
  {
    number: 4,
    title: "Close & Fund",
    description:
      "Complete due diligence, finalize documentation, and receive your funding.",
  },
];

const differentiators: Feature[] = [
  {
    title: "Fast Decisions",
    description:
      "We understand that timing matters. Get preliminary answers within 48 hours of application.",
    icon: Clock,
  },
  {
    title: "Competitive Rates",
    description:
      "Our efficient processes allow us to offer competitive pricing for qualified borrowers.",
    icon: DollarSign,
  },
  {
    title: "Experienced Team",
    description:
      "Work with professionals who understand construction and real estate development.",
    icon: Users,
  },
  {
    title: "Flexible Terms",
    description:
      "We structure loans to meet your project's unique needs, not the other way around.",
    icon: Handshake,
  },
];

export default function LendingPage() {
  return (
    <>
      {/* Hero */}
      <PageHeader
        title="Construction Lending"
        subtitle="Flexible financing solutions for ground-up construction, bridge loans, and renovation projects. Fast decisions, competitive rates, and a team that understands your business."
        variant="navy"
      />

      {/* Loan Products */}
      <SectionWrapper>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            Loan Products
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Choose from our range of financing options designed for real estate
            developers and investors at every stage of their projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {loanProducts.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-8 shadow-lg shadow-gray-200/50 border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gold-500/10 mb-6">
                <product.icon className="w-7 h-7 text-gold-600" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">
                {product.title}
              </h3>
              <p className="text-gray-600 mb-6">{product.description}</p>
              <ul className="space-y-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-500 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* How It Works */}
      <SectionWrapper variant="cream">
        <ProcessSteps
          title="How It Works"
          subtitle="Our streamlined process gets you from application to funding as quickly as possible."
          steps={processSteps}
        />
      </SectionWrapper>

      {/* Why Choose Us */}
      <SectionWrapper>
        <FeatureCards
          title="Why Choose The Prager Group"
          subtitle="We bring the expertise, resources, and commitment to help your projects succeed."
          features={differentiators}
          columns={4}
        />
      </SectionWrapper>

      {/* Loan Amounts */}
      <SectionWrapper variant="cream">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
              Loan Parameters
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              We offer competitive financing for a wide range of project sizes
              and types. Contact us to discuss your specific needs.
            </p>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-700 font-medium">Loan Amounts</span>
                <span className="text-navy-900 font-semibold">$500K - $25M+</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-700 font-medium">Terms</span>
                <span className="text-navy-900 font-semibold">6 - 24 months</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-700 font-medium">Closing Time</span>
                <span className="text-navy-900 font-semibold">2 - 4 weeks</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-700 font-medium">Property Types</span>
                <span className="text-navy-900 font-semibold">
                  Residential & Commercial
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-navy-900 rounded-2xl p-8 lg:p-10 text-white"
          >
            <FileText className="w-12 h-12 text-gold-500 mb-6" />
            <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-gray-300 mb-6">
              Submit your loan application today and receive a preliminary
              response within 48 hours. Our team is ready to help structure the
              right financing for your project.
            </p>
            <Button asChild size="lg">
              <Link href="/lending/apply">
                Apply Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <CTASection
        title="Questions About Our Lending Programs?"
        description="Our team is available to discuss your project and help determine the best financing solution for your needs."
        primaryAction={{
          label: "Start Your Application",
          href: "/lending/apply",
        }}
        secondaryAction={{
          label: "Contact Us",
          href: "/contact",
        }}
        variant="default"
      />
    </>
  );
}
