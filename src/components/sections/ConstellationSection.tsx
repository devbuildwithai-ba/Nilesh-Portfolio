"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Network,
  Building2,
  Layers,
  Workflow,
  Zap,
  Database,
  ShieldCheck,
  Target,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

interface ConstellationNode {
  id: string;
  label: string;
  short: string;
  icon: any;
  angle: number; // degrees around center
  distance: number; // radius in px
  category: string;
  summary: string;
  skills: string[];
}

const nodes: ConstellationNode[] = [
  {
    id: "bfsi",
    label: "Banking & Financial Services",
    short: "BFSI",
    icon: Building2,
    angle: 270, // top
    distance: 185,
    category: "Industry Domain",
    summary: "Institutional retail banking and home finance operations, statutory guidelines, and borrower verification lifecycles.",
    skills: ["Retail Home Finance", "Borrower Onboarding", "Statutory Compliance", "Risk Policies"],
  },
  {
    id: "credit-ops",
    label: "Credit Operations",
    short: "Credit Ops",
    icon: ShieldCheck,
    angle: 325, // top-right
    distance: 200,
    category: "Lending Operations",
    summary: "Underwriting file validation, sanction checklist compliance, and credit policy rule mapping.",
    skills: ["Underwriting Criteria", "Disbursement Checks", "Credit Exceptions", "Turnaround Time (TAT)"],
  },
  {
    id: "digital-lending",
    label: "Digital Lending",
    short: "LOS & LMS",
    icon: Layers,
    angle: 20, // right
    distance: 205,
    category: "Platform Architecture",
    summary: "Core Loan Origination System (LOS) and Loan Management System (LMS) enhancements and feature delivery.",
    skills: ["LOS Workflow Design", "LMS Servicing", "KYC Integrations", "Branch Portals"],
  },
  {
    id: "capital-markets",
    label: "Capital Markets & FinTech",
    short: "Capital Markets",
    icon: TrendingUp,
    angle: 80, // bottom-right
    distance: 195,
    category: "FinTech Domain",
    summary: "TalkOptions options analysis platform, equity derivative chains, Greeks calculations, and broker connectivity.",
    skills: ["TalkOptions Platform", "Broker Trading APIs", "Option Chains & Greeks", "NISM Series VIII"],
  },
  {
    id: "automation",
    label: "Automation & Process",
    short: "Automation",
    icon: Zap,
    angle: 140, // bottom-left
    distance: 200,
    category: "Operational Efficiency",
    summary: "Rule-based Quality Check (QC) validation automation and RPA bot workflows for operational throughput.",
    skills: ["QC Automation", "RPA Bot Exposure", "50% TAT Cut", "Process Re-engineering"],
  },
  {
    id: "ba-core",
    label: "Business Analysis Rigor",
    short: "BA Core",
    icon: Workflow,
    angle: 195, // left
    distance: 205,
    category: "Core Methodology",
    summary: "Requirement elicitation, BRD/FRD authoring, As-Is vs To-Be BPMN 2.0 mapping, and UAT acceptance criteria.",
    skills: ["BRD / FRD Drafting", "BPMN 2.0 Diagrams", "User Stories (Gherkin)", "UAT Test Strategy"],
  },
  {
    id: "delivery",
    label: "Project & Sprint Delivery",
    short: "Delivery",
    icon: Target,
    angle: 235, // top-left
    distance: 190,
    category: "Governance & Release",
    summary: "Cross-functional orchestration connecting Credit Ops, BPEX, Engineering, and QA for on-time releases.",
    skills: ["Sprint Planning", "JIRA Management", "Stakeholder Alignment", "Defect Triage"],
  },
];

export default function ConstellationSection() {
  const [selectedNode, setSelectedNode] = useState<ConstellationNode>(nodes[0]);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const CX = 250;
  const CY = 250;

  return (
    <section id="constellation" className="py-24 bg-slate-50/60 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
            <Network size={13} />
            <span>INTERACTIVE NETWORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            Professional Expertise Constellation
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            An interconnected visual graph of banking, lending, FinTech, and analysis capabilities. Hover or click any node to illuminate connected competencies.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Constellation SVG Display */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="relative w-full max-w-[500px] aspect-square rounded-3xl bg-white border border-slate-200/90 shadow-sm p-4 flex items-center justify-center overflow-hidden">
              {/* Subtle orbital concentric guides */}
              <div className="absolute w-[380px] h-[380px] rounded-full border border-slate-100 pointer-events-none" />
              <div className="absolute w-[240px] h-[240px] rounded-full border border-slate-100 pointer-events-none" />

              <svg viewBox="0 0 500 500" className="w-full h-full relative z-10">
                {/* Connecting lines from Center Core to Satellites */}
                {nodes.map((node) => {
                  const rad = (node.angle * Math.PI) / 180;
                  const nx = CX + node.distance * Math.cos(rad);
                  const ny = CY + node.distance * Math.sin(rad);
                  const isHighlighted =
                    selectedNode.id === node.id || hoveredNode === node.id;

                  return (
                    <g key={`edge-${node.id}`}>
                      <line
                        x1={CX}
                        y1={CY}
                        x2={nx}
                        y2={ny}
                        stroke={isHighlighted ? "#2563EB" : "#CBD5E1"}
                        strokeWidth={isHighlighted ? 2.5 : 1.2}
                        strokeDasharray={isHighlighted ? "none" : "4 4"}
                        className="transition-all duration-300"
                      />
                      {isHighlighted && (
                        <circle
                          cx={(CX + nx) / 2}
                          cy={(CY + ny) / 2}
                          r={3.5}
                          fill="#2563EB"
                          className="animate-ping"
                        />
                      )}
                    </g>
                  );
                })}

                {/* Central Core Node */}
                <g className="cursor-pointer">
                  <circle
                    cx={CX}
                    cy={CY}
                    r={45}
                    fill="#0F172A"
                    className="drop-shadow-md"
                  />
                  <circle
                    cx={CX}
                    cy={CY}
                    r={49}
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth={2}
                    opacity={0.4}
                  />
                  <text
                    x={CX}
                    y={CY - 8}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="800"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    NILESH VISPUTE
                  </text>
                  <text
                    x={CX}
                    y={CY + 10}
                    textAnchor="middle"
                    fill="#93C5FD"
                    fontSize="8"
                    fontWeight="600"
                    letterSpacing="0.08em"
                    fontFamily="Inter, sans-serif"
                  >
                    DOMAIN CORE
                  </text>
                </g>

                {/* Satellite Nodes */}
                {nodes.map((node) => {
                  const rad = (node.angle * Math.PI) / 180;
                  const nx = CX + node.distance * Math.cos(rad);
                  const ny = CY + node.distance * Math.sin(rad);
                  const isSelected = selectedNode.id === node.id;
                  const isHovered = hoveredNode === node.id;

                  return (
                    <g
                      key={`node-${node.id}`}
                      onClick={() => setSelectedNode(node)}
                      onMouseEnter={() => setHoveredNode(node.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="cursor-pointer transition-transform duration-200"
                    >
                      <circle
                        cx={nx}
                        cy={ny}
                        r={isSelected || isHovered ? 28 : 22}
                        fill={isSelected ? "#EFF6FF" : "#FFFFFF"}
                        stroke={isSelected ? "#2563EB" : isHovered ? "#3B82F6" : "#E2E8F0"}
                        strokeWidth={isSelected ? 2.5 : 1.5}
                        className="transition-all duration-300 drop-shadow-xs"
                      />
                      <text
                        x={nx}
                        y={ny + 3}
                        textAnchor="middle"
                        fill={isSelected ? "#1D4ED8" : "#1E293B"}
                        fontSize="8"
                        fontWeight="700"
                        fontFamily="Inter, sans-serif"
                      >
                        {node.short}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Selected Node Details Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="p-8 rounded-3xl bg-white border border-slate-200 shadow-md"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shadow-2xs">
                    <selectedNode.icon size={22} />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                      {selectedNode.category}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">
                      {selectedNode.label}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {selectedNode.summary}
                </p>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    Associated Competencies
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedNode.skills.map((skill) => (
                      <div
                        key={skill}
                        className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2 text-xs font-semibold text-slate-800"
                      >
                        <CheckCircle2 size={14} className="text-blue-600 flex-shrink-0" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Interactive Node Selected</span>
                  <span className="font-semibold text-blue-600 flex items-center gap-1">
                    Verified Competency
                    <ChevronRight size={13} />
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick Mobile Category Buttons */}
            <div className="mt-4 flex flex-wrap gap-2 lg:hidden">
              {nodes.map((n) => (
                <button
                  key={n.id}
                  onClick={() => setSelectedNode(n)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                    selectedNode.id === n.id
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-slate-700 border-slate-200"
                  }`}
                >
                  {n.short}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
