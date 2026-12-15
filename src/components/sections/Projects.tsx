"use client";

import React, { useRef, useCallback } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import InteractiveCard from "@/components/InteractiveCard";
import { FolderGit2, Github, ExternalLink, ShieldCheck, Mic, Cpu, Sparkles, Radio, GitCompareArrows } from "lucide-react";

export default function Projects() {
  const cardRef = useRef<HTMLDivElement>(null);

  const fincoreStack = [
    "AI Voice Processing",
    "Optical Spectroscopy",
    "Cyber-Physical Systems",
    "HUID Authentication",
    "Automated Underwriting",
    "Cloud Architecture",
  ];

  const fincoreHighlights = [
    {
      title: "Vernacular Voice AI",
      desc: "Multi-lingual Tamil, Hindi, and English voice processing eliminating language barriers at the kiosk.",
      icon: <Mic className="w-5 h-5 text-primary dark:text-secondary" />
    },
    {
      title: "Instant HUID Collateral Assaying",
      desc: "Optical spectroscopy workflows for rapid, automated collateral authentication without manual bottlenecks.",
      icon: <Cpu className="w-5 h-5 text-primary dark:text-secondary" />
    },
    {
      title: "Automated Loan Underwriting",
      desc: "End-to-end loan verification logic reducing branch overhead and manual appraisal delays.",
      icon: <ShieldCheck className="w-5 h-5 text-primary dark:text-secondary" />
    }
  ];

  const secondaryProjects = [
    {
      title: "Ultra_Feed (TitanPulse)",
      badge: "Intelligence Terminal • Live",
      icon: <Radio className="w-5 h-5 text-primary dark:text-secondary" />,
      desc: "Executive Tech & Startup Intelligence Terminal tracking breaking CEO launches, AI model releases, and live startup valuations across India Tech Hubs and Global Labs. Built with a 5-stage multi-source ETL pipeline, pgvector cosine clustering, Gemini 2.5 Flash Founder TL;DR extraction, and Supabase Realtime / SSE streaming.",
      stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Supabase + pgvector", "Gemini 2.5 Flash"],
      links: [
        {
          label: "View GitHub Source",
          href: "https://github.com/MOHAMMAD-SAMEER-A/ultra_feed",
          primary: true,
        },
        {
          label: "Live Demo",
          href: "https://ultra-feed.netlify.app/",
          primary: false,
        }
      ]
    },
    {
      title: "Clarix — Client-to-Team Alignment Platform",
      badge: "AI Meeting Engine • Live",
      icon: <GitCompareArrows className="w-5 h-5 text-primary dark:text-secondary" />,
      desc: "AI meeting intelligence platform solving information loss across Google Meet, Zoom, and Microsoft Teams with three role-based views: Client-to-Execution Brief + Ambiguity Radar, Host Alignment Audit (Alignment Score & conflict detection), and 50%→100% Instant Catch-Up with [MM:SS] cited Q&A.",
      stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS v4", "Gemini 2.5 Flash", "Recharts", "next-themes"],
      links: [
        {
          label: "View GitHub Source",
          href: "https://github.com/MOHAMMAD-SAMEER-A/clarix",
          primary: true,
        },
        {
          label: "Live Demo",
          href: "https://clarix-6oa5.onrender.com/",
          primary: false,
        }
      ]
    }
  ];

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Spotlight position
    card.style.setProperty("--spotlight-x", `${x}px`);
    card.style.setProperty("--spotlight-y", `${y}px`);

    // Tilt effect (subtle)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -2;
    const rotateY = ((x - centerX) / centerX) * 2;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
  }, []);

  return (
    <SectionWrapper id="projects">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-secondary dark:border-secondary/20 dark:bg-secondary/5 text-xs font-semibold uppercase tracking-wider mb-3">
            <FolderGit2 className="w-3 h-3" /> Projects
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight mb-4">
            Featured Projects
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Cyber-physical AI systems, interactive developer tooling, and full-stack web applications.
          </p>
          <div className="h-1 w-12 bg-primary dark:bg-secondary mx-auto rounded mt-4" />
        </div>

        {/* Flagship Project Card - FinCore */}
        <InteractiveCard
          as="div"
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="spotlight-card glass-panel rounded-3xl border border-bordercolor-light dark:border-bordercolor-dark shadow-lg overflow-hidden relative group transition-transform duration-200 ease-out mb-10"
          style={{ transformStyle: "preserve-3d" }}
        >
          
          {/* Decorative background glow inside card */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/10 transition-colors" />

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Project Details Panel (Left Column) */}
            <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between relative z-10">
              <div>
                
                {/* Featured Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary dark:bg-secondary/15 dark:text-secondary text-xs font-bold uppercase tracking-wider mb-6">
                  <Sparkles className="w-3.5 h-3.5" /> Flagship Venture Project • Vectroplex Technologies
                </div>

                {/* Project Title */}
                <h3 className="font-display font-extrabold text-2xl md:text-3xl text-slate-800 dark:text-white mb-4">
                  FinCore – Autonomous Banking Kiosk Ecosystem
                </h3>

                {/* Project Description */}
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm md:text-base mb-8">
                  Developing an autonomous cyber-physical banking kiosk platform integrating multi-lingual vernacular voice AI (Tamil, Hindi, English), instant HUID collateral assaying via optical spectroscopy, and automated underwriting to eliminate manual appraisal bottlenecks and branch overhead.
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2.5 mb-8">
                  {fincoreStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200/50 dark:border-slate-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="https://github.com/MOHAMMAD-SAMEER-A/nhbs-banking-interface"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-btn flex items-center gap-2 px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 rounded-xl font-semibold shadow-md text-sm transition-all"
                >
                  <Github className="h-4 w-4" />
                  View GitHub Source
                </a>
                <a
                  href="https://nhbs-banking-interface.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-btn flex items-center gap-2 px-6 py-3 border border-bordercolor-light dark:border-bordercolor-dark hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-semibold text-sm transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Interface
                </a>
              </div>

            </div>

            {/* Architecture Highlights Panel (Right Column) */}
            <div className="lg:col-span-5 bg-slate-50/50 dark:bg-slate-900/40 p-8 md:p-12 border-t lg:border-t-0 lg:border-l border-bordercolor-light dark:border-bordercolor-dark flex flex-col justify-center relative z-10">
              
              <h4 className="font-display font-bold text-lg text-slate-800 dark:text-white mb-6">
                System Architecture Highlights
              </h4>

              <div className="space-y-6">
                {fincoreHighlights.map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="p-3 bg-white dark:bg-slate-900 border border-bordercolor-light dark:border-bordercolor-dark rounded-2xl shrink-0 shadow-sm h-fit">
                      {item.icon}
                    </div>
                    <div>
                      <h5 className="font-semibold text-sm text-slate-800 dark:text-slate-200 mb-1">
                        {item.title}
                      </h5>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* System Pipeline Representation */}
              <div className="mt-8 p-4 rounded-2xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200/50 dark:border-slate-800/80 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                <div className="flex justify-between items-center text-slate-400 dark:text-slate-500 mb-2 font-sans font-bold text-[9px] uppercase tracking-wider">
                  <span>FinCore Kiosk Pipeline</span>
                  <span className="text-green-500">ACTIVE</span>
                </div>
                <p className="text-primary dark:text-secondary">voice_input(&quot;ta | hi | en&quot;) -&gt; intent_parse()</p>
                <p>  optical_spectroscopy.assay_huid(collateral)</p>
                <p>  -&gt; underwrite_loan(verified_metrics)</p>
              </div>

            </div>

          </div>

        </InteractiveCard>

        {/* Secondary Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {secondaryProjects.map((project, idx) => (
            <InteractiveCard
              key={idx}
              className="glass-panel p-8 rounded-3xl border border-bordercolor-light dark:border-bordercolor-dark shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="p-3 rounded-2xl bg-primary/10 dark:bg-secondary/15">
                    {project.icon}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300">
                    {project.badge}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-xl md:text-2xl text-slate-800 dark:text-white mb-3">
                  {project.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.stack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200/50 dark:border-slate-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {project.links.map((link, lIdx) => {
                  const isExternal = link.href.startsWith("http");
                  return (
                    <a
                      key={lIdx}
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className={
                        link.primary
                          ? "magnetic-btn flex items-center gap-2 px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 rounded-xl font-semibold shadow-sm text-xs transition-all"
                          : "magnetic-btn flex items-center gap-2 px-5 py-2.5 border border-bordercolor-light dark:border-bordercolor-dark hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-semibold text-xs transition-colors"
                      }
                    >
                      {link.primary ? <Github className="h-3.5 w-3.5" /> : <ExternalLink className="h-3.5 w-3.5" />}
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </InteractiveCard>
          ))}
        </div>

      </div>
    </SectionWrapper>
  );
}

