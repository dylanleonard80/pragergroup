"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { FileUpload } from "@/components/ui/file-upload";
import { FormField } from "@/components/forms/form-field";
import {
  loanApplicationSchema,
  type LoanApplicationData,
  propertyTypes,
  projectTypes,
  projectTimelines,
  exitStrategies,
  experienceLevels,
} from "@/lib/validations/loan-application-schema";

const steps = [
  { id: 1, title: "Contact Information" },
  { id: 2, title: "Project Details" },
  { id: 3, title: "Loan Request" },
  { id: 4, title: "Experience & Documents" },
];

export function LoanApplicationForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    getValues,
  } = useForm<LoanApplicationData>({
    resolver: zodResolver(loanApplicationSchema),
    mode: "onChange",
  });

  const validateStep = async () => {
    let fieldsToValidate: (keyof LoanApplicationData)[] = [];

    switch (currentStep) {
      case 1:
        fieldsToValidate = ["fullName", "email", "phone"];
        break;
      case 2:
        fieldsToValidate = [
          "propertyAddress",
          "propertyType",
          "projectType",
          "projectDescription",
        ];
        break;
      case 3:
        fieldsToValidate = ["loanAmount", "projectTimeline", "exitStrategy"];
        break;
      case 4:
        fieldsToValidate = ["projectsCompleted"];
        break;
    }

    return await trigger(fieldsToValidate);
  };

  const nextStep = async () => {
    const isValid = await validateStep();
    if (isValid && currentStep < steps.length) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const onSubmit = async (data: LoanApplicationData) => {
    setIsSubmitting(true);

    try {
      const formData = new FormData();

      // Add form fields
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, String(value));
        }
      });

      // Add files
      files.forEach((file) => {
        formData.append("documents", file);
      });

      const response = await fetch("/api/loan-application", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to submit application");
      }

      const result = await response.json();
      router.push(`/lending/apply/success?id=${result.applicationId}`);
    } catch (error) {
      console.error("Error submitting application:", error);
      alert("There was an error submitting your application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${
                    currentStep >= step.id
                      ? "bg-gold-500 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {step.id}
                </div>
                <span className="hidden sm:block text-xs mt-2 text-gray-600 text-center max-w-[80px]">
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-12 sm:w-20 h-1 mx-2 ${
                    currentStep > step.id ? "bg-gold-500" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg shadow-gray-200/50">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Step 1: Contact Information */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-navy-900 mb-6">
                    Contact Information
                  </h2>

                  <FormField
                    label="Full Name"
                    htmlFor="fullName"
                    error={errors.fullName?.message}
                    required
                  >
                    <Input
                      id="fullName"
                      placeholder="John Smith"
                      error={!!errors.fullName}
                      {...register("fullName")}
                    />
                  </FormField>

                  <FormField
                    label="Email Address"
                    htmlFor="email"
                    error={errors.email?.message}
                    required
                  >
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      error={!!errors.email}
                      {...register("email")}
                    />
                  </FormField>

                  <FormField
                    label="Phone Number"
                    htmlFor="phone"
                    error={errors.phone?.message}
                    required
                  >
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(555) 123-4567"
                      error={!!errors.phone}
                      {...register("phone")}
                    />
                  </FormField>

                  <FormField
                    label="Company Name"
                    htmlFor="companyName"
                    error={errors.companyName?.message}
                  >
                    <Input
                      id="companyName"
                      placeholder="Optional"
                      {...register("companyName")}
                    />
                  </FormField>
                </div>
              )}

              {/* Step 2: Project Details */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-navy-900 mb-6">
                    Project Details
                  </h2>

                  <FormField
                    label="Property Address"
                    htmlFor="propertyAddress"
                    error={errors.propertyAddress?.message}
                    required
                  >
                    <Input
                      id="propertyAddress"
                      placeholder="123 Main St, City, State, ZIP"
                      error={!!errors.propertyAddress}
                      {...register("propertyAddress")}
                    />
                  </FormField>

                  <FormField
                    label="Property Type"
                    htmlFor="propertyType"
                    error={errors.propertyType?.message}
                    required
                  >
                    <Select
                      id="propertyType"
                      options={propertyTypes}
                      placeholder="Select property type"
                      error={!!errors.propertyType}
                      {...register("propertyType")}
                    />
                  </FormField>

                  <FormField
                    label="Project Type"
                    htmlFor="projectType"
                    error={errors.projectType?.message}
                    required
                  >
                    <Select
                      id="projectType"
                      options={projectTypes}
                      placeholder="Select project type"
                      error={!!errors.projectType}
                      {...register("projectType")}
                    />
                  </FormField>

                  <FormField
                    label="Project Description"
                    htmlFor="projectDescription"
                    error={errors.projectDescription?.message}
                    required
                  >
                    <Textarea
                      id="projectDescription"
                      placeholder="Describe your project, including scope of work, expected outcomes, etc."
                      error={!!errors.projectDescription}
                      {...register("projectDescription")}
                    />
                  </FormField>
                </div>
              )}

              {/* Step 3: Loan Request */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-navy-900 mb-6">
                    Loan Request
                  </h2>

                  <FormField
                    label="Loan Amount Requested"
                    htmlFor="loanAmount"
                    error={errors.loanAmount?.message}
                    required
                  >
                    <Input
                      id="loanAmount"
                      placeholder="$500,000"
                      error={!!errors.loanAmount}
                      {...register("loanAmount")}
                    />
                  </FormField>

                  <FormField
                    label="Estimated Project Timeline"
                    htmlFor="projectTimeline"
                    error={errors.projectTimeline?.message}
                    required
                  >
                    <Select
                      id="projectTimeline"
                      options={projectTimelines}
                      placeholder="Select timeline"
                      error={!!errors.projectTimeline}
                      {...register("projectTimeline")}
                    />
                  </FormField>

                  <FormField
                    label="Exit Strategy"
                    htmlFor="exitStrategy"
                    error={errors.exitStrategy?.message}
                    required
                  >
                    <Select
                      id="exitStrategy"
                      options={exitStrategies}
                      placeholder="Select exit strategy"
                      error={!!errors.exitStrategy}
                      {...register("exitStrategy")}
                    />
                  </FormField>
                </div>
              )}

              {/* Step 4: Experience & Documents */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-navy-900 mb-6">
                    Experience & Documents
                  </h2>

                  <FormField
                    label="Similar Projects Completed"
                    htmlFor="projectsCompleted"
                    error={errors.projectsCompleted?.message}
                    required
                  >
                    <Select
                      id="projectsCompleted"
                      options={experienceLevels}
                      placeholder="Select experience level"
                      error={!!errors.projectsCompleted}
                      {...register("projectsCompleted")}
                    />
                  </FormField>

                  <FormField
                    label="Brief Background"
                    htmlFor="background"
                    error={errors.background?.message}
                  >
                    <Textarea
                      id="background"
                      placeholder="Optional: Tell us about your real estate experience and background"
                      {...register("background")}
                    />
                  </FormField>

                  <FormField label="Project Documents">
                    <FileUpload
                      onFilesChange={setFiles}
                      accept=".pdf,.jpg,.jpeg,.png"
                      maxFiles={5}
                      maxSizeInMB={10}
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      Upload any relevant documents such as project plans,
                      property photos, or financial statements.
                    </p>
                  </FormField>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="ghost"
              onClick={prevStep}
              disabled={currentStep === 1}
              className={currentStep === 1 ? "invisible" : ""}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>

            {currentStep < steps.length ? (
              <Button type="button" onClick={nextStep}>
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Application
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
