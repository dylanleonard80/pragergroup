import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { LoanApplicationForm } from "@/components/forms/loan-application";

export const metadata: Metadata = {
  title: "Apply for a Loan",
  description:
    "Submit your loan application to The Prager Group. Fast decisions and competitive rates for construction financing.",
};

export default function LoanApplyPage() {
  return (
    <>
      <PageHeader
        title="Loan Application"
        subtitle="Complete the form below to submit your loan application. Our team will review your request and respond within 48 hours."
        variant="centered"
      />

      <SectionWrapper variant="cream">
        <LoanApplicationForm />
      </SectionWrapper>
    </>
  );
}
