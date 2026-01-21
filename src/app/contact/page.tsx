import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with The Prager Group. Contact us for private equity inquiries, construction lending questions, or partnership opportunities.",
};

const contactInfo = [
  {
    icon: MapPin,
    label: "Office Address",
    value: "123 Financial District\nSuite 500\nNew York, NY 10004",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "(555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@pragergroup.com",
    href: "mailto:info@pragergroup.com",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Monday - Friday\n9:00 AM - 6:00 PM EST",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Have questions about our services? We'd love to hear from you. Reach out using the form below or contact us directly."
        variant="centered"
      />

      <SectionWrapper variant="cream">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold text-navy-900 mb-6">
              Get in Touch
            </h2>
            <div className="space-y-6">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold-500/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-gold-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-navy-900 hover:text-gold-600 transition-colors whitespace-pre-line"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-navy-900 whitespace-pre-line">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-navy-900 rounded-xl text-white">
              <h3 className="font-semibold mb-2">Quick Response</h3>
              <p className="text-gray-300 text-sm">
                We strive to respond to all inquiries within one business day.
                For urgent matters, please call us directly.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
