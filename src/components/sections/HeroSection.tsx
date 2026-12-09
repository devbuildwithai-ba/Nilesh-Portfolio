"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import {
  Download,
  Building2,
  LineChart,
  ChevronRight,
  ShieldCheck,
  Briefcase,
  Layers,
  ArrowDown,
} from "lucide-react";
import dynamic from "next/dynamic";
import MagneticButton from "@/components/ui/MagneticButton";

const NetworkAnimation = dynamic(() => import("../NetworkAnimation"), { ssr: false });

const headline = "Transforming Complex Financial Operations Into Scalable Digital Products.";
const letters = headline.split("");

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // 3D Tilt Effect on Photo Card
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 180, damping: 18 });
  const mouseYSpring = useSpring(y, { stiffness: 180, damping: 18 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      id="overview"
      className="relative pt-32 pb-20 md:pb-28 overflow-hidden bg-white border-b border-slate-200/80"
    >
      {/* Interactive Connected Particle Network */}
      <NetworkAnimation />

      {/* Subtle Ambient Radial Lighting */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-slate-100/60 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7">
            {/* Status Badge - Only mentions Business Analyst */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/80 border border-blue-200/80 text-blue-700 text-xs font-semibold mb-6 shadow-2xs"
            >
              <Briefcase size={14} className="text-blue-600" />
              <span>Business Analyst</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              <span className="text-slate-600 font-medium">BFSI &middot; FinTech</span>
            </motion.div>

            {/* Letter-by-Letter Headline Animation */}
            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
              {letters.map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.35,
                    delay: 0.05 + index * 0.015,
                    ease: "easeOut",
                  }}
                  className={
                    index >= 12 && index <= 30
                      ? "text-blue-600"
                      : "text-slate-900"
                  }
                >
                  {char}
                </motion.span>
              ))}
            </h1>

            {/* Executive Bio */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-lg text-slate-600 leading-relaxed max-w-xl mb-8 font-normal"
            >
              Hi, I&apos;m <strong className="text-slate-900 font-bold">Nilesh Vispute</strong>. I specialize in bridging business vision with digital execution across{" "}
              <span className="text-blue-600 font-semibold">Digital Lending (LOS/LMS)</span> and{" "}
              <span className="text-blue-600 font-semibold">Capital Markets (Trading APIs &amp; Derivatives)</span>.
            </motion.p>

            {/* Magnetic CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <MagneticButton
                href="/Nilesh_Vispute_Resume.pdf"
                download="Nilesh_Vispute_Resume.pdf"
              >
                <div className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm hover:shadow-md transition-all flex items-center gap-2 cursor-pointer">
                  <Download size={16} />
                  <span>Download Verified Resume</span>
                </div>
              </MagneticButton>

              <MagneticButton onClick={() => scrollTo("experience")}>
                <div className="px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-2xs hover:border-slate-400 transition-all flex items-center gap-2 cursor-pointer">
                  <span>Explore Career Journey</span>
                  <ChevronRight size={16} className="text-slate-400" />
                </div>
              </MagneticButton>
            </motion.div>

            {/* Quick Metrics Strip: Focused on verified BA foundations */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200/80"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">4+ Years</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">BA Domain Depth</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-blue-600">2 Domains</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">Lending &amp; Capital Markets</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">End-to-End</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">Requirements to Delivery</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: 3D Photographic Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-full max-w-md perspective-1000 group cursor-pointer"
            >
              {/* Soft Ambient Card Glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/15 via-indigo-500/10 to-transparent rounded-[2.5rem] blur-2xl opacity-60 group-hover:opacity-90 transition-opacity" />

              {/* Main Photo Card */}
              <div className="relative rounded-3xl bg-white p-3 border border-slate-200/90 shadow-xl shadow-slate-200/70">
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-slate-100">
                  <Image
                    src="/nilesh-vispute.png"
                    alt="Nilesh Vispute — Business Analyst"
                    fill
                    className="object-cover object-top filter contrast-[1.03] group-hover:scale-102 transition-transform duration-500"
                    priority
                    sizes="(max-width: 768px) 100vw, 420px"
                  />
                  {/* Subtle Gradient Vignette at Bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-60" />

                  {/* Overlaid Bottom Title */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-white/90 backdrop-blur-md border border-white/60 shadow-sm flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold text-slate-900">Nilesh Vispute</div>
                      <div className="text-[11px] text-blue-600 font-semibold">Assistant Manager &mdash; Business Analyst</div>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Top Right (Digital Lending) */}
              <motion.div
                className="absolute -top-4 -right-4 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 shadow-md flex items-center gap-2.5 animate-float-slow"
                style={{ transform: "translateZ(30px)" }}
              >
                <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
                  <Building2 size={15} />
                </div>
                <div>
                  <div className="text-[11px] font-extrabold text-slate-900">Digital Lending</div>
                  <div className="text-[9px] text-slate-500 font-medium">LOS &amp; LMS Workflows</div>
                </div>
              </motion.div>

              {/* Floating Badge 2: Bottom Left (Capital Markets) */}
              <motion.div
                className="absolute -bottom-4 -left-4 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 shadow-md flex items-center gap-2.5 animate-float-delay"
                style={{ transform: "translateZ(35px)" }}
              >
                <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
                  <LineChart size={15} />
                </div>
                <div>
                  <div className="text-[11px] font-extrabold text-slate-900">Capital Markets</div>
                  <div className="text-[9px] text-slate-500 font-medium">TalkOptions &middot; Broker APIs</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Minimal Scroll Indicator */}
        <div className="mt-16 flex justify-center">
          <button
            onClick={() => scrollTo("tools")}
            className="flex flex-col items-center gap-1.5 text-xs text-slate-400 hover:text-blue-600 transition-colors group cursor-pointer"
          >
            <span className="font-medium tracking-wider uppercase text-[10px]">Scroll Down</span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ArrowDown size={14} className="text-slate-400 group-hover:text-blue-600" />
            </motion.div>
          </button>
        </div>
      </div>
    </section>
  );
}
