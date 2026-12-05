"use client";

import React from "react";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import SectionWrapper from "../ui/section-wrapper";
import { Mail } from "lucide-react";

const ContactSection = () => {
  return (
    <SectionWrapper id="contact" className="py-24 max-w-4xl mx-auto px-6 z-[2]">
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium tracking-wide uppercase bg-amber-50 text-amber-900 border border-amber-200/80 mb-3">
          <Mail className="w-3.5 h-3.5 text-amber-700" />
          Direct Inquiries
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 font-sans">
          Let&apos;s Connect
        </h2>
        <p className="mt-3 text-zinc-600 max-w-lg text-sm md:text-base font-sans">
          Interested in autonomous agent architectures, security evaluations, or collaboration? Reach out directly.
        </p>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl p-7 md:p-10 shadow-sm max-w-xl mx-auto">
        <div className="mb-6 pb-4 border-b border-zinc-100">
          <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-1">Direct Channel</p>
          <a
            href={`mailto:${config.email}`}
            className="text-sm font-mono font-semibold text-amber-800 hover:text-amber-900 transition-colors"
          >
            {config.email}
          </a>
        </div>

        <ContactForm />
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
