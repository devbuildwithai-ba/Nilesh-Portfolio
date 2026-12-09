"use client";

import { motion } from "framer-motion";
import {
  Building2,
  LineChart,
  Workflow,
  Zap,
  CheckCircle2,
  Layers,
  ArrowUpRight,
} from "lucide-react";

interface Competency {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  accent: string;
  borderHover: string;
  points: string[];
}

const competencies: Competency[] = [
  {
    id: "lending",
    title: "Digital Lending & Home Finance",
    subtitle: "LOS & LMS Modernisation",
    icon: Building2,
    accent: "text-blue-600 bg-blue-50 border-blue-100",
    borderHover: "hover:border-blue-400",
    points: [
      "Loan Origination System (LOS) & Loan Management (LMS) enhancements",
      "Borrower verification, KYC checkpoints & sanction rule engines",
      "Process optimization across credit operations & underwriting",
    ],
  },
  {
    id: "capital-markets",
    title: "Capital Markets & FinTech",
    subtitle: "TalkOptions & Broker APIs",
    icon: LineChart,
    accent: "text-indigo-600 bg-indigo-50 border-indigo-100",
    borderHover: "hover:border-indigo-400",
    points: [
      "Equity derivatives, option chains & Greek analytical workflows",
      "Real-time broker trading API integrations & order execution",
      "Trader decision-support tools & financial Excel modeling",
    ],
  },
  {
    id: "ba-core",
    title: "Business Analysis Rigor",
    subtitle: "Specification Engineering",
    icon: Workflow,
    accent: "text-slate-800 bg-slate-100 border-slate-200",
    borderHover: "hover:border-slate-400",
    points: [
      "End-to-end BRD, FRD, and FSD functional documentation",
      "As-Is vs To-Be process mapping utilizing BPMN 2.0 standards",
      "Agile user stories, Gherkin acceptance criteria & UAT strategy",
    ],
  },
  {
    id: "automation",
    title: "Process & Operational Efficiency",
    subtitle: "Rule-Based Automation",
    icon: Zap,
    accent: "text-emerald-700 bg-emerald-50 border-emerald-100",
    borderHover: "hover:border-emerald-400",
    points: [
      "Rule-based Quality Check (QC) validation automation",
      "Exposure to RPA bot workflows for routine operational tasks",
      "Measurable turnaround time (TAT) reduction across underwriting",
    ],
  },
];

export default function CompetenciesSection() {
  return (
    <section id="competencies" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header - Clean, focused */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
            <Layers size={13} />
            <span>CORE COMPETENCIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            Domain Expertise &amp; Core Strengths
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            High-impact functional capabilities anchored across <strong>Capital Markets</strong> and <strong>Digital Lending</strong>.
          </p>
        </div>

        {/* Clean 4-Card Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {competencies.map((comp, idx) => {
            const Icon = comp.icon;
            return (
              <motion.div
                key={comp.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                className={`p-7 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:shadow-md transition-all ${comp.borderHover} flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${comp.accent}`}>
                      <Icon size={22} />
                    </div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-1">
                    {comp.title}
                  </h3>
                  <div className="text-xs font-semibold text-blue-600 mb-5">
                    {comp.subtitle}
                  </div>

                  <div className="space-y-2.5">
                    {comp.points.map((point, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 size={15} className="text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
