"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2, Target, Briefcase, Bot, Sparkles, Award } from "lucide-react";

const corePillars = [
  "End-to-end requirement engineering, gap analysis, and BRD/FRD/FSD documentation.",
  "Digital lending workflow optimization across Loan Origination (LOS) & Loan Management (LMS).",
  "Capital markets platform design, equity derivative analytics, and broker trading API integrations.",
  "Rule-based process automation, achieving a verified 50% turnaround time (TAT) reduction.",
  "Cross-functional stakeholder governance connecting Credit Operations, BPEX, QA, and Engineering.",
  "Leveraging structured analytical tools and modern productivity frameworks for accelerated delivery.",
];

const careerAspirations = [
  "Senior Business Analyst",
  "FinTech Product Manager",
  "Digital Lending Transformation Lead",
  "BFSI Delivery Owner",
  "Technology Consultant",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Photo & Identity Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col items-center sm:items-start"
          >
            <div className="relative w-full max-w-sm rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-slate-50 p-2">
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden">
                <Image
                  src="/nilesh-vispute.png"
                  alt="Nilesh Vispute — Senior Business Analyst"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                />
              </div>

              {/* Verified Identity Badge */}
              <div className="p-4 bg-white rounded-2xl mt-2 border border-slate-100 shadow-2xs">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">Nilesh Vispute</h3>
                    <p className="text-xs text-blue-600 font-semibold">Assistant Manager &mdash; Business Analyst</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    BFSI Active
                  </span>
                </div>
                <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                  <span>Mumbai / Navi Mumbai, India</span>
                  <span>B.E. (Pune Univ) &middot; 2020</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Narrative & Philosophy Column */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-semibold mb-4">
              <Briefcase size={13} />
              <span>PROFESSIONAL PROFILE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
              Bridging Ground Realities with <span className="text-blue-600">Digital Execution</span>.
            </h2>

            <div className="space-y-4 text-slate-600 text-base leading-relaxed mb-8">
              <p>
                I am a banking and financial services professional with 4+ years of specialized experience across business analysis, home finance lending operations, fintech capital markets, and automation initiatives.
              </p>
              <p>
                My professional strength lies in synthesizing complex operational workflows into unambiguous, testable technical requirements. By integrating traditional business analysis rigor with modern productivity workflows, I accelerate requirements discovery, uncover hidden edge cases, and ensure clean handoffs between business and engineering.
              </p>
            </div>

            {/* Core Capability Checkmarks */}
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {corePillars.map((pillar, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                  <CheckCircle2 size={16} className="text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-700 font-medium leading-relaxed">{pillar}</span>
                </div>
              ))}
            </div>

            {/* Career Horizons Card */}
            <div className="p-5 rounded-2xl bg-slate-900 text-white">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">
                <Target size={14} />
                <span>Strategic Role Scope</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {careerAspirations.map((role) => (
                  <span
                    key={role}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-white/10 text-slate-200 border border-white/10"
                  >
                    {role}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-slate-400 mt-3 italic">
                * Career horizons and delivery scope; distinct from prior designations.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
