"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ExcelIcon,
  SqlIcon,
  PowerBiIcon,
  AiStackIcon,
  JiraIcon,
  PostmanIcon,
  BpmnIcon,
  MicrosoftSuiteIcon,
} from "@/components/icons/ToolIcons";
import { Terminal } from "lucide-react";

interface ToolItem {
  id: string;
  name: string;
  category: string;
  icon: any;
  color: string;
  bgGlow: string;
  borderColor: string;
  competency: string;
}

const tools: ToolItem[] = [
  {
    id: "excel",
    name: "Microsoft Excel",
    category: "Financial Modeling",
    icon: ExcelIcon,
    color: "#107C41",
    bgGlow: "from-emerald-500/20 via-emerald-500/10 to-transparent",
    borderColor: "hover:border-emerald-500",
    competency: "Advanced Financial Models, Option Chains & Greeks",
  },
  {
    id: "sql",
    name: "SQL",
    category: "Data Extraction",
    icon: SqlIcon,
    color: "#0284C7",
    bgGlow: "from-sky-500/20 via-sky-500/10 to-transparent",
    borderColor: "hover:border-sky-500",
    competency: "Relational Queries, Sanity Testing & Data Reconciliation",
  },
  {
    id: "power-bi",
    name: "Power BI",
    category: "MIS & Analytics",
    icon: PowerBiIcon,
    color: "#F2C811",
    bgGlow: "from-amber-500/20 via-amber-500/10 to-transparent",
    borderColor: "hover:border-amber-500",
    competency: "Executive Dashboards & Operational Throughput KPIs",
  },
  {
    id: "ai-llms",
    name: "Claude, ChatGPT & Gemini",
    category: "AI LLM Productivity",
    icon: AiStackIcon,
    color: "#2563EB",
    bgGlow: "from-blue-500/25 via-indigo-500/15 to-transparent",
    borderColor: "hover:border-blue-500",
    competency: "Prompt Engineering, Edge-Case Synthesis & Agile Stories",
  },
  {
    id: "jira",
    name: "JIRA & Confluence",
    category: "Agile Governance",
    icon: JiraIcon,
    color: "#0052CC",
    bgGlow: "from-blue-500/20 via-blue-500/10 to-transparent",
    borderColor: "hover:border-blue-500",
    competency: "Sprint Management, User Stories & Backlog Refinement",
  },
  {
    id: "postman",
    name: "Postman",
    category: "API Integration",
    icon: PostmanIcon,
    color: "#FF6C37",
    bgGlow: "from-rose-500/20 via-rose-500/10 to-transparent",
    borderColor: "hover:border-rose-500",
    competency: "Broker Trading APIs, Payload Validation & Testing",
  },
  {
    id: "bpmn",
    name: "BPMN 2.0 / Visio",
    category: "Process Engineering",
    icon: BpmnIcon,
    color: "#4F46E5",
    bgGlow: "from-indigo-500/20 via-indigo-500/10 to-transparent",
    borderColor: "hover:border-indigo-500",
    competency: "As-Is vs To-Be Workflows & System Interaction Diagrams",
  },
  {
    id: "ms-suite",
    name: "Microsoft Office Suite",
    category: "Enterprise Productivity",
    icon: MicrosoftSuiteIcon,
    color: "#00A4EF",
    bgGlow: "from-cyan-500/20 via-blue-500/10 to-transparent",
    borderColor: "hover:border-sky-500",
    competency: "Word (BRD/FRD), PowerPoint (Pitch/Decks), Teams & Outlook",
  },
];

function Card3D({ tool, idx }: { tool: ToolItem; idx: number }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateX(-y * 0.12);
    setRotateY(x * 0.12);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  const Icon = tool.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: idx * 0.05 }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX,
          rotateY,
          scale: isHovered ? 1.04 : 1,
          boxShadow: isHovered
            ? "0 25px 50px -12px rgba(15, 23, 42, 0.18)"
            : "0 1px 3px 0 rgba(0, 0, 0, 0.03)",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
        style={{ transformStyle: "preserve-3d" }}
        className={`p-6 rounded-3xl bg-white border border-slate-200/90 transition-colors duration-300 relative overflow-hidden group cursor-pointer flex flex-col justify-between h-full ${tool.borderColor}`}
      >
        {/* Dynamic cinematic glow */}
        <div
          className={`absolute -inset-2 bg-gradient-to-tr ${tool.bgGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-2xl pointer-events-none`}
        />

        <div className="relative z-10 flex flex-col items-center text-center" style={{ transform: "translateZ(30px)" }}>
          {/* Animated 3D floating icon */}
          <motion.div
            animate={isHovered ? { y: -4, rotateZ: [-2, 2, 0] } : { y: 0, rotateZ: 0 }}
            transition={{ duration: 0.3 }}
            className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm flex items-center justify-center mb-4 group-hover:shadow-md transition-all"
          >
            <Icon className="w-10 h-10" />
          </motion.div>

          {/* Tool Name & Category */}
          <h3 className="text-base font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
            {tool.name}
          </h3>
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-4">
            {tool.category}
          </span>

          {/* Competency Badge */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs font-medium text-slate-600 leading-snug w-full group-hover:bg-blue-50/60 group-hover:text-slate-900 transition-colors">
            {tool.competency}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ToolsMotionSection() {
  return (
    <section id="tools" className="py-24 bg-slate-50/70 border-b border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
            <Terminal size={13} />
            <span>TECHNICAL ARSENAL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Tools &amp; Technology Stack
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Production-tested platforms leveraged for financial modeling, data extraction, process mapping, and AI-accelerated requirement engineering.
          </p>
        </div>

        {/* 3D Cinematic Motion Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool, idx) => (
            <Card3D key={tool.id} tool={tool} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
