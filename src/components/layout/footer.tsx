"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const footerLinks = {
  services: [
    { name: "Private Equity", href: "/private-equity" },
    { name: "Construction Lending", href: "/lending" },
    { name: "Apply for a Loan", href: "/lending/apply" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-navy-950 text-cream-50 overflow-hidden">
      {/* Top Border */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

      {/* Decorative Elements */}
      <div className="absolute top-12 right-12 w-32 h-32 border border-gold-500/10 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/images/logo.webp"
                alt="The Prager Group"
                width={180}
                height={50}
                className="h-10 w-auto brightness-0 invert opacity-90"
              />
            </Link>

            <p className="text-cream-200/60 leading-relaxed max-w-sm mb-8">
              A private equity firm and construction lending platform dedicated
              to creating value through strategic investments and flexible
              financing solutions.
            </p>

            {/* Contact CTA */}
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-gold-400 font-medium"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              {/* Services */}
              <div>
                <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-gold-500 mb-5">
                  Services
                </h3>
                <ul className="space-y-3">
                  {footerLinks.services.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-cream-200/70 hover:text-cream-50 transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div>
                <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-gold-500 mb-5">
                  Company
                </h3>
                <ul className="space-y-3">
                  {footerLinks.company.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-cream-200/70 hover:text-cream-50 transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-gold-500 mb-5">
                  Contact
                </h3>
                <ul className="space-y-3 text-cream-200/70">
                  <li>
                    <a
                      href="mailto:info@pragergroup.com"
                      className="hover:text-cream-50 transition-colors"
                    >
                      info@pragergroup.com
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:+15551234567"
                      className="hover:text-cream-50 transition-colors"
                    >
                      (555) 123-4567
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-navy-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-cream-200/50 text-sm">
              &copy; {currentYear} The Prager Group. All rights reserved.
            </p>

            <div className="flex items-center gap-8">
              <Link
                href="/privacy"
                className="text-sm text-cream-200/50 hover:text-cream-50 transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="text-sm text-cream-200/50 hover:text-cream-50 transition-colors"
              >
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
