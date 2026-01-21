"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Mail, Phone, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionWrapper } from "@/components/layout/section-wrapper";

function SuccessContent() {
  const searchParams = useSearchParams();
  const applicationId = searchParams.get("id");

  return (
    <div className="max-w-2xl mx-auto text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6"
      >
        <CheckCircle2 className="w-10 h-10 text-green-600" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-3xl md:text-4xl font-bold text-navy-900 mb-4"
      >
        Application Submitted Successfully
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-gray-600 text-lg mb-8"
      >
        Thank you for submitting your loan application. Our team will review
        your request and contact you within 48 hours.
      </motion.p>

      {applicationId && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-50 rounded-lg p-4 mb-8"
        >
          <p className="text-sm text-gray-500">Your Application ID</p>
          <p className="text-lg font-mono font-semibold text-navy-900">
            {applicationId}
          </p>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl p-6 shadow-lg shadow-gray-200/50 mb-8"
      >
        <h2 className="font-semibold text-navy-900 mb-4">What Happens Next?</h2>
        <ol className="text-left space-y-3">
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gold-500 text-white text-sm font-bold flex items-center justify-center">
              1
            </span>
            <span className="text-gray-600">
              Our team will review your application and supporting documents.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gold-500 text-white text-sm font-bold flex items-center justify-center">
              2
            </span>
            <span className="text-gray-600">
              We&apos;ll contact you within 48 hours to discuss next steps.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gold-500 text-white text-sm font-bold flex items-center justify-center">
              3
            </span>
            <span className="text-gray-600">
              If approved, you&apos;ll receive a term sheet outlining the loan
              structure.
            </span>
          </li>
        </ol>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
      >
        <Button asChild>
          <Link href="/">
            Return Home
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/lending">View Loan Programs</Link>
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="text-sm text-gray-500"
      >
        <p>Questions? Contact us:</p>
        <div className="flex items-center justify-center gap-6 mt-2">
          <a
            href="mailto:lending@pragergroup.com"
            className="flex items-center gap-2 hover:text-navy-900 transition-colors"
          >
            <Mail className="w-4 h-4" />
            lending@pragergroup.com
          </a>
          <a
            href="tel:+15551234567"
            className="flex items-center gap-2 hover:text-navy-900 transition-colors"
          >
            <Phone className="w-4 h-4" />
            (555) 123-4567
          </a>
        </div>
      </motion.div>
    </div>
  );
}

function LoadingFallback() {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-6">
        <Loader2 className="w-10 h-10 text-gray-400 animate-spin" />
      </div>
      <p className="text-gray-500">Loading...</p>
    </div>
  );
}

export default function LoanApplicationSuccessPage() {
  return (
    <SectionWrapper size="lg">
      <Suspense fallback={<LoadingFallback />}>
        <SuccessContent />
      </Suspense>
    </SectionWrapper>
  );
}
