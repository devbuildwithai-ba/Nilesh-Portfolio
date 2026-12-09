"use client";

import { useEffect, useState } from "react";
import { Mail, Download, ArrowUp } from "lucide-react";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";

export default function Footer() {
  const [year, setYear] = useState("2026");

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white text-slate-600 py-12 px-6 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="text-slate-900 font-extrabold text-base tracking-tight flex items-center gap-2">
            NILESH VISPUTE
            <span className="text-xs font-semibold text-blue-600 px-2 py-0.5 rounded bg-blue-50 border border-blue-200">
              BFSI &middot; FinTech BA
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-md">
            Specializing in Digital Lending (LOS/LMS), Capital Markets (TalkOptions), Process Optimization, and Requirements Engineering.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="mailto:nileshvispute.1999@gmail.com"
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 hover:text-blue-600 flex items-center justify-center transition-colors shadow-2xs"
            aria-label="Email Nilesh Vispute"
          >
            <Mail size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/nileshvispute"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 hover:text-blue-600 flex items-center justify-center transition-colors shadow-2xs"
            aria-label="LinkedIn Profile"
          >
            <LinkedInIcon width={16} height={16} />
          </a>
          <a
            href="/Nilesh_Vispute_Resume.pdf"
            download="Nilesh_Vispute_Resume.pdf"
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 hover:text-blue-600 flex items-center justify-center transition-colors shadow-2xs"
            aria-label="Download Verified Resume"
          >
            <Download size={16} />
          </a>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Back to Top"
          >
            <ArrowUp size={16} />
          </button>
        </div>

        <div className="text-xs text-slate-500 text-center md:text-right font-medium">
          <div>&copy; {year} Nilesh Vispute. All Rights Reserved.</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Designed with Clean Executive Minimalism &middot; Next.js 16</div>
        </div>
      </div>
    </footer>
  );
}
