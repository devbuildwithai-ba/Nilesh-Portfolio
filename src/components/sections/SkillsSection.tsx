"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  LineChart,
  Building2,
  Check,
  Sparkles,
  Database,
  Layers,
} from "lucide-react";

interface SkillCategory {
  id: string;
  name: string;
  badge: string;
  icon: any;
  summary: string;
  skills: { name: string; tag: string }[];
}

const skillDecks: SkillCategory[] = [
  {
    id: "ba-core",
    name: "Business Analysis Core",
    badge: "Methodology",
    icon: FileText,
    summary: "Rigorously engineered business and functional specifications, gap analysis, and cross-functional sprint facilitation.",
    skills: [
      { name: "Requirement Elicitation & Scope Definition", tag: "Core BA" },
      { name: "BRD / FRD / FSD Document Engineering", tag: "Documentation" },
      { name: "As-Is vs To-Be Gap Analysis", tag: "Process" },
      { name: "BPMN 2.0 & UML System Workflows", tag: "Mapping" },
      { name: "User Stories & Gherkin Acceptance Criteria", tag: "Agile" },
      { name: "UAT Strategy, Test Cases & Sanity Testing", tag: "Quality" },
      { name: "Stakeholder Expectation Alignment", tag: "Governance" },
      { name: "JIRA Sprint Planning & Backlog Refinement", tag: "Agile Tools" },
    ],
  },
  {
    id: "capital-markets",
    name: "Capital Markets & FinTech",
    badge: "FinTech Domain",
    icon: LineChart,
    summary: "Equity derivatives, options analysis architecture, and low-latency stock broker trading API connectivity.",
    skills: [
      { name: "Equity Derivatives & Options Analysis", tag: "Domain" },
      { name: "Broker Trading API Integrations", tag: "FinTech APIs" },
      { name: "TalkOptions Options Suite Architecture", tag: "Product" },
      { name: "Financial Modeling & Option Greeks (Advanced Excel)", tag: "Analytics" },
      { name: "Live Market Data Feeds & Order Routing Concepts", tag: "Trading" },
      { name: "Trader UX & Quantitative Decision-Support Tools", tag: "UI/UX" },
      { name: "NISM Series VIII Certified Standards", tag: "Compliance" },
    ],
  },
  {
    id: "lending",
    name: "Digital Lending & Credit Ops",
    badge: "Lending Systems",
    icon: Building2,
    summary: "End-to-end loan lifecycles across origination, document validation, underwriting, and loan management platforms.",
    skills: [
      { name: "Loan Origination System (LOS) Workflows", tag: "Lending" },
      { name: "Loan Management System (LMS) Servicing", tag: "Operations" },
      { name: "Rule-Based QC Automation", tag: "Automation" },
      { name: "Borrower KYC & Verification Checkpoints", tag: "Compliance" },
      { name: "Enterprise CRM Implementation", tag: "CRM" },
      { name: "Lean Six Sigma Process Standardization", tag: "MOHFL" },
      { name: "MIS & Executive Operational Dashboards", tag: "Reporting" },
    ],
  },
  {
    id: "data-tools",
    name: "Data & Technical Tools",
    badge: "Technical Stack",
    icon: Database,
    summary: "Querying relational data, business intelligence dashboards, financial modeling, and cross-system integrations.",
    skills: [
      { name: "SQL Query Extraction & Validation", tag: "Databases" },
      { name: "Advanced Microsoft Excel (Formulas, VBA & Modeling)", tag: "Analytics" },
      { name: "Power BI & MIS Operational Reporting", tag: "BI Dashboards" },
      { name: "JIRA / Confluence Agile Management", tag: "Agile Tools" },
      { name: "BPMN Diagramming (Lucidchart / MS Visio)", tag: "Modeling" },
      { name: "API Documentation & Postman Functional Testing", tag: "Integration" },
    ],
  },
];

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState("ba-core");
  const active = skillDecks.find((d) => d.id === activeTab) || skillDecks[0];

  return (
    <section id="skills" className="py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
            <Sparkles size={13} />
            <span>SKILLS &amp; CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Skills Matrix &amp; Functional Competencies
          </h2>
          <p className="text-slate-600 max-w-2xl text-sm sm:text-base">
            Verified functional, domain, and technical competencies applied across live enterprise banking and FinTech deployments.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {skillDecks.map((deck) => {
            const Icon = deck.icon;
            const isSelected = activeTab === deck.id;
            return (
              <button
                key={deck.id}
                onClick={() => setActiveTab(deck.id)}
                className={`relative p-4 sm:p-5 rounded-2xl text-left transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-blue-50/80 border-blue-600 shadow-xs"
                    : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isSelected ? "bg-blue-100 text-blue-800" : "bg-slate-100 text-slate-600"
                  }`}>
                    {deck.badge}
                  </span>
                </div>
                <div className={`font-bold text-sm sm:text-base leading-snug ${
                  isSelected ? "text-blue-900" : "text-slate-900"
                }`}>
                  {deck.name}
                </div>
                <div className="text-[11px] text-slate-500 font-medium mt-1">
                  {deck.skills.length} Competencies
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Skills Display Box with AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-2xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 gap-3">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {active.name} Matrix
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                  {active.summary}
                </p>
              </div>
              <span className="text-xs font-semibold text-blue-700 bg-white px-3 py-1.5 rounded-lg border border-slate-200 self-start sm:self-auto shadow-2xs">
                Verified Production Execution
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mt-6">
              {active.skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: i * 0.03 }}
                  whileHover={{ y: -2 }}
                  className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between group hover:border-blue-400 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                      {skill.tag}
                    </span>
                    <Check size={14} className="text-emerald-500" />
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                    {skill.name}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <span>&bull; Structured without arbitrary percentage ratings to reflect true professional rigor.</span>
              <span className="font-semibold text-blue-600">Enterprise Ready</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
