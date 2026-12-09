"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Download, Check, Copy, ArrowUpRight, MessageSquare } from "lucide-react";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("nileshvispute.1999@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText("+917447304079");
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section id="contact" className="py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
            <MessageSquare size={13} />
            <span>START A CONVERSATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Let&apos;s Connect and Create Impact
          </h2>
          <p className="text-slate-600 text-base leading-relaxed max-w-xl mx-auto">
            Always interested in meaningful conversations around banking transformation, digital lending, FinTech product architecture, and opportunities to create business value.
          </p>
        </div>

        {/* Contact Deck: Clean White Cards */}
        <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-4 sm:gap-6 mb-12">
          {/* Email Card */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <Mail size={22} />
              </div>
              <button
                onClick={copyEmail}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 border border-slate-200/80 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer text-xs font-semibold flex items-center gap-1.5"
                title="Copy Email"
              >
                {copiedEmail ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                <span>{copiedEmail ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <div className="mt-6">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Direct Email
              </div>
              <a
                href="mailto:nileshvispute.1999@gmail.com"
                className="text-base sm:text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-2 group"
              >
                <span className="truncate">nileshvispute.1999@gmail.com</span>
                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
              </a>
            </div>
          </div>

          {/* LinkedIn Card */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <LinkedInIcon width={22} height={22} className="text-[#0A66C2]" />
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200/60">
                Verified Profile
              </span>
            </div>
            <div className="mt-6">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                LinkedIn Network
              </div>
              <a
                href="https://www.linkedin.com/in/nileshvispute"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base sm:text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-2 group"
              >
                <span>linkedin.com/in/nileshvispute</span>
                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
              </a>
            </div>
          </div>

          {/* Phone Card */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <Phone size={22} />
              </div>
              <button
                onClick={copyPhone}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 border border-slate-200/80 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer text-xs font-semibold flex items-center gap-1.5"
                title="Copy Phone"
              >
                {copiedPhone ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                <span>{copiedPhone ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <div className="mt-6">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Direct Phone
              </div>
              <a
                href="tel:+917447304079"
                className="text-base sm:text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-2 group"
              >
                <span>+91 7447304079</span>
                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
              </a>
            </div>
          </div>

          {/* Location Card */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
                <MapPin size={22} />
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                Maharashtra, India
              </span>
            </div>
            <div className="mt-6">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Primary Location
              </div>
              <div className="text-base sm:text-lg font-bold text-slate-900">
                Navi Mumbai / Mumbai, India
              </div>
            </div>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3.5 text-center">
          <a
            href="/Nilesh_Vispute_Resume.pdf"
            download="Nilesh_Vispute_Resume.pdf"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2"
          >
            <Download size={16} />
            <span>Download Verified Resume</span>
          </a>
          <a
            href="mailto:nileshvispute.1999@gmail.com"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-2xs transition-all flex items-center justify-center gap-2"
          >
            <Mail size={16} className="text-blue-600" />
            <span>Send Direct Email</span>
          </a>
        </div>
      </div>
    </section>
  );
}
