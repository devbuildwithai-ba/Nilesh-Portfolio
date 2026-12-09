"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Calendar, MapPin, Award, GraduationCap } from "lucide-react";

interface Milestone {
  id: string;
  year: string;
  tenure: string;
  isCurrent?: boolean;
  company: string;
  designation: string;
  location: string;
  domain: string;
  summary: string;
  exposureTags: string[];
  complianceNotice?: string;
}

const careerMilestones: Milestone[] = [
  {
    id: "mohfl",
    year: "FEB 2025 — OCT 2026",
    tenure: "1 Year 9 Months",
    isCurrent: false,
    company: "Motilal Oswal Home Finance Ltd.",
    designation: "Assistant Manager — Business Analyst",
    location: "Mumbai, Maharashtra",
    domain: "Home Finance & Digital Lending",
    summary:
      "Leading requirement engineering, gap analysis, and functional solution design for core Loan Origination System (LOS) and Loan Management System (LMS) enhancements.",
    exposureTags: [
      "QC Automation",
      "LOS & LMS Enhancements",
      "RPA Bot Exposure",
      "Process Revamp",
      "Lending Process Optimization",
    ],
    complianceNotice:
      "System names communicate professional exposure only. Proprietary automation logic, internal workflows, and confidential data are strictly excluded.",
  },
  {
    id: "algo-analytiq",
    year: "2022 — 2025",
    tenure: "2 Years 5 Months",
    isCurrent: false,
    company: "Algo Analytiq Software Solutions Pvt. Ltd.",
    designation: "Sr. Business Analyst",
    location: "Navi Mumbai, Maharashtra",
    domain: "FinTech & Capital Markets",
    summary:
      "Owned functional requirements, derivative product workflows, and broker connectivity integrations for retail and institutional capital market platforms.",
    exposureTags: [
      "TalkOptions Platform",
      "Broker Trading APIs",
      "Equity Derivatives",
      "Financial Modeling",
    ],
    complianceNotice:
      "Represents functional business analysis and integration delivery. No proprietary algorithms or trade secrets disclosed.",
  },
];

const credentials = [
  { name: "Lean Six Sigma", issuer: "Motilal Oswal Home Finance Ltd." },
  { name: "Equity Derivative Series VIII", issuer: "NISM (National Institute of Securities Markets)" },
  { name: "Entry Level Business Analyst (ECBA)", issuer: "Techcanvass" },
  { name: "Agile Requirement Foundations", issuer: "IIBA" },
  { name: "Basic to Advanced Excel", issuer: "Udemy" },
];

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" ref={containerRef} className="py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold mb-3 border border-slate-200">
            <Calendar size={13} className="text-blue-600" />
            <span>CAREER PROGRESSION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Professional Experience Journey
          </h2>
          <p className="text-slate-600 max-w-2xl text-sm sm:text-base">
            Verified chronological career progression across Banking, Home Finance, and FinTech domains.
          </p>
        </div>

        {/* Timeline Journey with plenty of clearance from vertical line */}
        <div className="space-y-12 relative">
          {/* Animated Vertical Line at left-[220px] on desktop */}
          <div className="absolute left-4 sm:left-[220px] top-6 bottom-6 w-0.5 bg-slate-200 hidden sm:block">
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="w-full h-full bg-blue-600"
            />
          </div>

          {careerMilestones.map((m, idx) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative grid sm:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Tenure & Year with ample right padding so it never overlaps the line */}
              <div className="sm:col-span-3 sm:text-right pr-10 pt-2">
                <div className="flex sm:flex-col sm:items-end gap-1.5">
                  <span className="font-mono text-sm sm:text-base font-extrabold text-slate-900 tracking-wider">
                    {m.year}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {m.tenure}
                  </span>
                  {m.isCurrent && (
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Active
                    </span>
                  )}
                </div>
              </div>

              {/* Center Dot for Desktop placed right on the line */}
              <div className="hidden sm:flex absolute left-[220px] -translate-x-1/2 top-3 w-4 h-4 rounded-full bg-white border-2 border-blue-600 items-center justify-center shadow-xs z-10">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              </div>

              {/* Right Column: Company, Designation, Summary & Exposure Tags (Deliverables list removed per request) */}
              <div className="sm:col-span-9 pl-0 sm:pl-6">
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all"
                >
                  {/* Company & Designation Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                        {m.company}
                      </h3>
                      <div className="text-base font-semibold text-blue-600 mt-0.5">
                        {m.designation}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/60">
                        {m.domain}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1 font-mono">
                        <MapPin size={12} className="text-blue-600" />
                        {m.location}
                      </span>
                    </div>
                  </div>

                  {/* Summary: basic role info */}
                  <p className="text-sm text-slate-600 mt-4 leading-relaxed">
                    {m.summary}
                  </p>

                  {/* Exposure Tags */}
                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                      Areas of Professional Exposure
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {m.exposureTags.map((badge) => (
                        <span
                          key={badge}
                          className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200/80"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Compliance Notice */}
                  {m.complianceNotice && (
                    <div className="mt-4 text-[11px] text-slate-400 italic">
                      &lowast; {m.complianceNotice}
                    </div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education & Industry Certifications Strip */}
        <div className="mt-16 grid md:grid-cols-12 gap-6 pt-10 border-t border-slate-200/80">
          {/* Education with 2016 - 2020 */}
          <div className="md:col-span-5 p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-blue-600 shadow-2xs">
                <GraduationCap size={20} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">Formal Education</h4>
                <p className="text-xs text-slate-500">Engineering Degree</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-200/80">
              <div className="font-bold text-slate-900 text-sm">Bachelor of Engineering (B.E.)</div>
              <div className="text-xs text-blue-600 font-semibold mt-0.5">Pune University &mdash; Nashik, Maharashtra</div>
              <div className="text-xs text-slate-500 font-mono mt-1 font-semibold">2016 — 2020</div>
            </div>
          </div>

          {/* Certifications */}
          <div className="md:col-span-7 p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-blue-600 shadow-2xs">
                <Award size={20} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">Professional Certifications</h4>
                <p className="text-xs text-slate-500">Industry Credentials</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {credentials.map((cert) => (
                <div
                  key={cert.name}
                  className="p-3 rounded-xl bg-white border border-slate-200/80 flex flex-col justify-between"
                >
                  <span className="text-xs font-bold text-slate-800">{cert.name}</span>
                  <span className="text-[11px] text-slate-500 mt-1 font-mono">{cert.issuer}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
