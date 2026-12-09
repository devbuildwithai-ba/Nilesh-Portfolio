"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Building2,
  LineChart,
  Briefcase,
  FileText,
  Users,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  Sparkles,
  TrendingUp,
} from "lucide-react";

// Counter component for numbers
function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1200;
    const increment = value / (duration / 25);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 25);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-extrabold text-slate-900 font-mono">
      {count}
      {suffix}
    </span>
  );
}

export default function SnapshotSection() {
  return (
    <section id="overview-bento" className="py-24 bg-slate-50/60 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200/70 text-slate-700 text-xs font-semibold mb-3">
            <Layers size={13} className="text-blue-600" />
            <span>EXECUTIVE BENTO GRID</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Specialized Domain Focus &amp; Core Capabilities
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Structured around two core industry pillars—<strong>Capital Markets</strong> and <strong>Digital Lending</strong>—backed by deep requirement engineering rigor.
          </p>
        </div>

        {/* Asymmetric Interactive Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Bento Hero 1: Digital Lending & Home Finance (Spans 6 cols on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -3 }}
            className="md:col-span-6 p-7 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all flex flex-col justify-between group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/60 rounded-full blur-3xl -z-0 pointer-events-none group-hover:bg-blue-100/60 transition-colors" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shadow-xs">
                  <Building2 size={24} />
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  Core Domain 1
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Home Finance &amp; Digital Lending
              </h3>
              <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-4">
                LOS &amp; LMS Modernisation &middot; Underwriting &middot; Verification
              </p>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Deep functional and operational leadership in Loan Origination Systems (LOS) and Loan Management Systems (LMS) at Motilal Oswal Home Finance Ltd.
              </p>

              {/* Functional Pills */}
              <div className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 size={14} className="text-blue-600 flex-shrink-0" />
                  <span>Borrower KYC &amp; Verification</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 size={14} className="text-blue-600 flex-shrink-0" />
                  <span>Underwriting Rule Engines</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 size={14} className="text-blue-600 flex-shrink-0" />
                  <span>Loan Lifecycle Servicing</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 size={14} className="text-blue-600 flex-shrink-0" />
                  <span>QC Pipeline Optimization</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs relative z-10">
              <span className="text-slate-500 font-medium">Institution Exposure:</span>
              <span className="font-semibold text-slate-900 flex items-center gap-1">
                Motilal Oswal Home Finance
                <ArrowUpRight size={13} className="text-blue-600" />
              </span>
            </div>
          </motion.div>

          {/* Bento Hero 2: Capital Markets & FinTech (Spans 6 cols on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -3 }}
            className="md:col-span-6 p-7 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-indigo-300 transition-all flex flex-col justify-between group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/60 rounded-full blur-3xl -z-0 pointer-events-none group-hover:bg-indigo-100/60 transition-colors" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-xs">
                  <LineChart size={24} />
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Core Domain 2
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Capital Markets &amp; FinTech
              </h3>
              <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-4">
                TalkOptions Platform &middot; Derivative Analytics &middot; Trading APIs
              </p>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Led requirement engineering and platform workflows for options analysis platforms and low-latency stock broker trading API integrations at Algo Analytiq.
              </p>

              {/* Functional Pills */}
              <div className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 size={14} className="text-indigo-600 flex-shrink-0" />
                  <span>Option Chains &amp; Greeks</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 size={14} className="text-indigo-600 flex-shrink-0" />
                  <span>Broker Trading APIs</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 size={14} className="text-indigo-600 flex-shrink-0" />
                  <span>Real-time Market Feeds</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 size={14} className="text-indigo-600 flex-shrink-0" />
                  <span>NISM Series VIII Certified</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs relative z-10">
              <span className="text-slate-500 font-medium">Platform Exposure:</span>
              <span className="font-semibold text-slate-900 flex items-center gap-1">
                Algo Analytiq / TalkOptions
                <ArrowUpRight size={13} className="text-indigo-600" />
              </span>
            </div>
          </motion.div>

          {/* Bento Subcard 1: 4+ Years Domain Depth (Spans 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.15 }}
            whileHover={{ y: -3 }}
            className="md:col-span-4 p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-4">
                <Briefcase size={20} />
              </div>
              <div className="text-3xl font-extrabold text-slate-900 mb-1">
                <Counter value={4} suffix="+ Years" />
              </div>
              <div className="text-xs font-semibold text-blue-600 mb-2">
                Business Analysis Rigor
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Proven track record eliciting, structuring, and delivering functional specifications across banking and fintech ecosystems.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-slate-100 text-[11px] text-slate-500 font-mono">
              Verified Experience
            </div>
          </motion.div>

          {/* Bento Subcard 2: Requirements & Specification Core (Spans 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
            whileHover={{ y: -3 }}
            className="md:col-span-4 p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800 mb-4">
                <FileText size={20} className="text-blue-600" />
              </div>
              <div className="text-lg font-bold text-slate-900 mb-1">
                Functional Specification
              </div>
              <div className="text-xs font-semibold text-slate-500 mb-2">
                BRD / FRD / BPMN 2.0 / User Stories
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Translating intricate business logic and regulatory boundaries into developer-ready, testable acceptance criteria.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-slate-100 text-[11px] text-slate-500 font-mono">
              Agile &amp; Waterfall Frameworks
            </div>
          </motion.div>

          {/* Bento Subcard 3: Stakeholder Orchestration (Spans 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.25 }}
            whileHover={{ y: -3 }}
            className="md:col-span-4 p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-4">
                <Users size={20} />
              </div>
              <div className="text-lg font-bold text-slate-900 mb-1">
                Stakeholder Governance
              </div>
              <div className="text-xs font-semibold text-emerald-700 mb-2">
                Ops &middot; Credit &middot; QA &middot; Engineering
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Aligning business units, credit underwriters, technical architects, and QA squads for seamless sprint releases.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-slate-100 text-[11px] text-slate-500 font-mono">
              Cross-Functional Delivery
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
