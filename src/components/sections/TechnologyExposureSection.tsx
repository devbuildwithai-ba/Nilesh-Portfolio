"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Zap,
  Bot,
  LineChart,
  Users,
  CheckCircle2,
  Layers,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

interface TechExposure {
  id: string;
  name: string;
  domain: string;
  tag: string;
  icon: any;
  abstractSvgType: string;
  exposureOverview: string;
  responsibilities: string[];
}

const exposures: TechExposure[] = [
  {
    id: "qc-automation",
    name: "QC Automation",
    domain: "Home Finance & Lending Operations",
    tag: "Process Automation",
    icon: Zap,
    abstractSvgType: "pipeline",
    exposureOverview:
      "Automated verification framework replacing repetitive manual underwriting file validation with rule-based system checks.",
    responsibilities: [
      "Gathered business logic rules from Credit Ops and BPEX underwriting leads.",
      "Synthesized functional specifications (FRD) for automated checkpoint verification.",
      "Supported UAT testing and logic validation, achieving a verified 50% TAT reduction.",
    ],
  },
  {
    id: "rpa-bot",
    name: "RPA Bot Workflows",
    domain: "Operations & Task Automation",
    tag: "Robotic Automation",
    icon: Bot,
    abstractSvgType: "bot",
    exposureOverview:
      "Exposure to robotic process automation workflows designed to streamline routine data consolidation and scheduled system tasks.",
    responsibilities: [
      "Mapped As-Is operational bottlenecks suitable for robotic execution.",
      "Documented process exception scenarios and fail-safe boundary conditions.",
      "Facilitated functional alignment between operations staff and development squads.",
    ],
  },
  {
    id: "talkoptions",
    name: "TalkOptions Platform",
    domain: "Capital Markets & FinTech",
    tag: "Derivatives Analytics",
    icon: LineChart,
    abstractSvgType: "analytics",
    exposureOverview:
      "Options trading analytics suite integrating derivative analytics, option chains, and multi-broker trading execution APIs.",
    responsibilities: [
      "Authored functional specifications and process workflows for trader analytical tools.",
      "Coordinated with leading brokerage partners to integrate live trading and order APIs.",
      "Engineered analytical Excel dashboards to validate options Greeks and calculations.",
    ],
  },
  {
    id: "crm-systems",
    name: "Enterprise CRM",
    domain: "Customer Lifecycle & Servicing",
    tag: "Platform Implementation",
    icon: Users,
    abstractSvgType: "network",
    exposureOverview:
      "Implementation and functional enhancement of customer relationship management platforms unifying leads and multi-channel communications.",
    responsibilities: [
      "Elicited multi-department stakeholder requirements across sales and servicing teams.",
      "Designed unified customer journey stages and automated communication triggers.",
      "Configured user access controls, branch hierarchies, and MIS reporting views.",
    ],
  },
];

export default function TechnologyExposureSection() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section id="exposure" className="py-24 bg-slate-50/70 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
            <ShieldCheck size={13} />
            <span>TECHNOLOGY EXPOSURE GALLERY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Key Systems &amp; Platform Exposure
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Non-confidential professional exposure across automation engines, capital market platforms, and enterprise servicing frameworks.
          </p>
        </div>

        {/* 4 Interactive Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {exposures.map((item, idx) => {
            const Icon = item.icon;
            const isHovered = hoveredCard === item.id;

            return (
              <motion.div
                key={item.id}
                onMouseEnter={() => setHoveredCard(item.id)}
                onMouseLeave={() => setHoveredCard(null)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-blue-400 transition-all flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Abstract Visual Header Graphic */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Icon size={22} />
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {item.name}
                  </h3>
                  <div className="text-xs font-semibold text-slate-500 mb-3">
                    {item.domain}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-5">
                    {item.exposureOverview}
                  </p>

                  {/* Responsibilities list */}
                  <div className="space-y-2 pt-4 border-t border-slate-100">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Functional BA Ownership
                    </div>
                    {item.responsibilities.map((resp, i) => (
                      <div key={i} className="flex items-start gap-2 text-[11px] text-slate-700">
                        <CheckCircle2 size={13} className="text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="leading-snug">{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Notice */}
                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-medium">
                  <span>Professional Exposure</span>
                  <ArrowUpRight size={13} className="text-slate-400 group-hover:text-blue-600 transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Compliance Footer Note */}
        <div className="mt-10 p-4 rounded-2xl bg-white border border-slate-200 text-center text-xs text-slate-500">
          &lowast; All system and platform names communicate high-level professional exposure and functional analysis. Proprietary workflows, trade logic, and internal architecture remain strictly confidential.
        </div>
      </div>
    </section>
  );
}
