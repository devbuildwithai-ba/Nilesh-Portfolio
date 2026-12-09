"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Compass,
  GitPullRequest,
  FileCode,
  Users,
  CheckCheck,
  Rocket,
  RefreshCw,
  Workflow,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Step {
  num: string;
  title: string;
  icon: any;
  headline: string;
  desc: string;
  deliverable: string;
}

const steps: Step[] = [
  {
    num: "01",
    title: "Discover",
    icon: Compass,
    headline: "Ground Reality Elicitation",
    desc: "Direct stakeholder engagement across Credit Operations, Underwriting, and Business Leadership to isolate operational friction and establish KPIs.",
    deliverable: "Stakeholder Scope Matrix",
  },
  {
    num: "02",
    title: "Analyse",
    icon: GitPullRequest,
    headline: "Gap Analysis & BPMN 2.0 Mapping",
    desc: "Rigorous As-Is vs To-Be process mapping, data boundary definition, and workflow streamlining to eliminate manual operational latency.",
    deliverable: "As-Is / To-Be BPMN Models",
  },
  {
    num: "03",
    title: "Define",
    icon: FileCode,
    headline: "Functional Specifications Engineering",
    desc: "Drafting developer-ready BRD and FRD documents with clear acceptance criteria, Gherkin scenarios, API contracts, and boundary conditions.",
    deliverable: "Approved BRD & FRD Packages",
  },
  {
    num: "04",
    title: "Align",
    icon: Users,
    headline: "Cross-Functional Governance",
    desc: "Sprint walkthroughs bridging business users, BPEX, developers, and QA squads for 100% technical alignment and backlog readiness.",
    deliverable: "Refined Sprint Backlogs",
  },
  {
    num: "05",
    title: "Validate",
    icon: CheckCheck,
    headline: "Rigorous UAT Orchestration",
    desc: "Formulating business test cases, executing end-to-end UAT cycles, managing defect triage, and verifying production sign-offs.",
    deliverable: "UAT Sign-off & Defect Trace",
  },
  {
    num: "06",
    title: "Deliver",
    icon: Rocket,
    headline: "Seamless Release & Adoption",
    desc: "Coordinating multi-branch production cutover, leading operational training sessions, and monitoring post-launch throughput.",
    deliverable: "Cutover Plan & User Training",
  },
  {
    num: "07",
    title: "Improve",
    icon: RefreshCw,
    headline: "Rule-Based Optimization",
    desc: "Auditing post-deployment metrics to implement automated QC checks and continuous turnaround time (TAT) reductions.",
    deliverable: "QC Optimization Framework",
  },
];

export default function WorkflowSection() {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // Pin and step through on desktop
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        ScrollTrigger.create({
          trigger: container,
          start: "top top",
          end: "+=2000",
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            const stepIndex = Math.min(
              Math.floor(self.progress * steps.length),
              steps.length - 1
            );
            setActiveStep(stepIndex);
            if (progressLineRef.current) {
              progressLineRef.current.style.width = `${self.progress * 100}%`;
            }
          },
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const cur = steps[activeStep];
  const Icon = cur.icon;

  return (
    <section
      id="workflow"
      ref={containerRef}
      className="relative py-24 lg:py-0 lg:h-screen lg:flex lg:flex-col lg:justify-center bg-white border-b border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
            <Workflow size={13} />
            <span>SCROLL-DRIVEN METHODOLOGY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            7-Stage Business Transformation Lifecycle
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            How complex business ambiguity systematically transforms into verified, high-performance production software.
          </p>
        </div>

        {/* Step Progress Bar on Desktop */}
        <div className="relative mb-8 hidden lg:block">
          <div className="h-1 bg-slate-100 rounded-full w-full">
            <div
              ref={progressLineRef}
              className="h-full bg-blue-600 rounded-full transition-all duration-100 origin-left"
              style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
          </div>

          {/* Step Nodes along the line */}
          <div className="flex justify-between items-center -mt-3.5 px-2">
            {steps.map((s, idx) => {
              const isPassed = idx <= activeStep;
              const isCurrent = idx === activeStep;
              return (
                <button
                  key={s.num}
                  onClick={() => setActiveStep(idx)}
                  className={`flex flex-col items-center group cursor-pointer transition-all`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold font-mono transition-all ${
                      isCurrent
                        ? "bg-blue-600 text-white scale-125 shadow-md ring-4 ring-blue-100"
                        : isPassed
                        ? "bg-blue-600 text-white"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {s.num}
                  </div>
                  <span
                    className={`text-[11px] font-semibold mt-2 transition-colors ${
                      isCurrent
                        ? "text-blue-600 font-bold"
                        : "text-slate-400 group-hover:text-slate-700"
                    }`}
                  >
                    {s.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Card Container */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Main Visual Display */}
          <div className="lg:col-span-8 p-8 sm:p-12 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between pb-6 border-b border-slate-200 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md">
                  <Icon size={24} />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold text-blue-600 uppercase tracking-wider">
                    Stage {cur.num} of 07
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    {cur.title}: {cur.headline}
                  </h3>
                </div>
              </div>
            </div>

            <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-8">
              {cur.desc}
            </p>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-slate-500 font-medium">
                Verified Output Deliverable:
              </div>
              <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>{cur.deliverable}</span>
              </div>
            </div>
          </div>

          {/* Quick List of All 7 Stages for Mobile & Summary */}
          <div className="lg:col-span-4 space-y-2">
            {steps.map((s, idx) => {
              const isCurrent = idx === activeStep;
              return (
                <button
                  key={s.num}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full p-3.5 rounded-xl text-left transition-all flex items-center justify-between cursor-pointer border ${
                    isCurrent
                      ? "bg-blue-600 text-white border-blue-600 shadow-sm font-bold"
                      : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isCurrent ? "text-blue-200" : "text-slate-400"
                      }`}
                    >
                      {s.num}
                    </span>
                    <span className="text-xs sm:text-sm">{s.title}</span>
                  </div>
                  <ArrowRight
                    size={14}
                    className={isCurrent ? "text-white" : "text-slate-300"}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
