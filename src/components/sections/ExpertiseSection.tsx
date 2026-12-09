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
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Target,
} from "lucide-react";

interface DomainNode {
  id: string;
  label: string;
  short: string;
  icon: any;
  angle: number; // in degrees
  distance: number; // distance from center in px
  description: string;
  competencies: string[];
}

const domainNodes: DomainNode[] = [
  {
    id: "bfsi",
    label: "Banking & Financial Services",
    short: "BFSI",
    icon: Building2,
    angle: 270, // top
    distance: 190,
    description: "In-depth understanding of institutional retail banking, home finance frameworks, and compliance standards.",
    competencies: ["Retail Home Finance", "Institutional BFSI", "Compliance & Risk", "Borrower Lifecycle"],
  },
  {
    id: "credit-ops",
    label: "Credit Operations",
    short: "Credit Ops",
    icon: ShieldCheck,
    angle: 320, // top-right
    distance: 210,
    description: "Operational workflows across credit underwriting, borrower file verification, and sanction policies.",
    competencies: ["File Underwriting", "Disbursement Checks", "Credit Policy Rules", "TAT Management"],
  },
  {
    id: "digital-lending",
    label: "Digital Lending",
    short: "Lending",
    icon: Layers,
    angle: 15, // right
    distance: 210,
    description: "End-to-end Loan Origination Systems (LOS) and Loan Management Systems (LMS) enhancements and feature delivery.",
    competencies: ["LOS Platform Flows", "LMS Servicing", "KYC Integration", "Branch Portals"],
  },
  {
    id: "ba-core",
    label: "Business Analysis",
    short: "BA Core",
    icon: Workflow,
    angle: 70, // bottom-right
    distance: 195,
    description: "Rigorous requirement engineering, BRD/FRD authoring, As-Is vs To-Be process mapping, and acceptance criteria.",
    competencies: ["BRD / FRD Drafting", "BPMN 2.0 Mapping", "User Stories (Gherkin)", "Gap Analysis"],
  },
  {
    id: "automation",
    label: "Automation",
    short: "Automation",
    icon: Zap,
    angle: 140, // bottom-left
    distance: 200,
    description: "Rule-based QC validation automation, RPA bot exposure, and systematic turnaround time reduction.",
    competencies: ["Rule-Based QC Engines", "RPA Bot Workflows", "50% TAT Optimization", "Exception Traps"],
  },
  {
    id: "data-tech",
    label: "Data & Technology",
    short: "Data & Tech",
    icon: Database,
    angle: 195, // left
    distance: 210,
    description: "SQL data extraction, broker trading API protocols, Excel modeling, and enterprise CRM implementations.",
    competencies: ["SQL Data Extraction", "Broker Trading APIs", "Advanced Excel Modeling", "CRM Systems"],
  },
  {
    id: "project-delivery",
    label: "Project Delivery",
    short: "Delivery",
    icon: Target,
    angle: 240, // top-left
    distance: 195,
    description: "Cross-functional governance connecting credit ops, business leaders, software engineers, and QA for on-time releases.",
    competencies: ["Sprint Facilitation", "UAT Test Strategy", "Defect Triage", "Stakeholder Sign-offs"],
  },
];

export default function ExpertiseSection() {
  const [selectedNode, setSelectedNode] = useState<DomainNode>(domainNodes[0]);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Center coordinate of the constellation (500x500 box)
  const CX = 250;
  const CY = 250;

  return (
    <section id="domains" className="py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
            <Network size={13} />
            <span>INTERACTIVE DOMAIN NETWORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Professional Expertise Constellation
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            An interconnected ecosystem of banking, credit, analysis, and execution capabilities. Hover or click any node to explore associated proficiencies.
          </p>
        </div>

        {/* Constellation Container */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Visual Constellation (Desktop SVG) */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="relative w-full max-w-[520px] aspect-square rounded-3xl bg-slate-50/70 border border-slate-200 p-4 shadow-sm flex items-center justify-center overflow-hidden">
              {/* Subtle ambient concentric circles */}
              <div className="absolute w-[380px] h-[380px] rounded-full border border-slate-200/60 pointer-events-none" />
              <div className="absolute w-[240px] h-[240px] rounded-full border border-slate-200/40 pointer-events-none" />

              <svg
                viewBox="0 0 500 500"
                className="w-full h-full relative z-10"
              >
                {/* Connecting Edges from Center to Each Node */}
                {domainNodes.map((node) => {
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
                          r={3}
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
                    r={44}
                    fill="#0F172A"
                    className="shadow-lg"
                  />
                  <circle
                    cx={CX}
                    cy={CY}
                    r={48}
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

                {/* Domain Satellite Nodes */}
                {domainNodes.map((node) => {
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
                      {/* Node Halo */}
                      <circle
                        cx={nx}
                        cy={ny}
                        r={isSelected || isHovered ? 28 : 22}
                        fill={isSelected ? "#EFF6FF" : "#FFFFFF"}
                        stroke={isSelected ? "#2563EB" : isHovered ? "#3B82F6" : "#E2E8F0"}
                        strokeWidth={isSelected ? 2.5 : 1.5}
                        className="transition-all duration-300 drop-shadow-xs"
                      />
                      {/* Node Label Text */}
                      <text
                        x={nx}
                        y={ny + 3}
                        textAnchor="middle"
                        fill={isSelected ? "#1D4ED8" : "#1E293B"}
                        fontSize="8.5"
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

          {/* Node Detail Reveal Box */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="p-7 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-md"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shadow-2xs">
                    <selectedNode.icon size={22} />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                      Domain Category
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">
                      {selectedNode.label}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {selectedNode.description}
                </p>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    Associated Core Competencies
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedNode.competencies.map((comp) => (
                      <div
                        key={comp}
                        className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2 text-xs font-semibold text-slate-800"
                      >
                        <CheckCircle2 size={14} className="text-blue-600 flex-shrink-0" />
                        <span>{comp}</span>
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
              {domainNodes.map((n) => (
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
