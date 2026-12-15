"use client";

import React, { useRef, useState, useEffect } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import InteractiveCard from "@/components/InteractiveCard";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2, Globe, Github } from "lucide-react";

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [lineHeight, setLineHeight] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Animate the line height to 100%
          setLineHeight(100);
        }
      },
      { threshold: 0.2 }
    );

    if (timelineRef.current) {
      observer.observe(timelineRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      role: "Co-Founder",
      company: "Vectroplex Technologies",
      date: "Sep 2026 – Present",
      location: "Coimbatore, Tamil Nadu, India",
      websiteUrl: "https://vectroplex-technologies.onrender.com/",
      repoUrl: "https://github.com/MOHAMMAD-SAMEER-A/vectroplex-technologies",
      points: [
        "Co-founding and architecting FinCore, an autonomous cyber-physical banking kiosk ecosystem built to eliminate manual appraisal bottlenecks, language barriers, and branch overhead.",
        "Engineering vernacular voice processing (Tamil, Hindi, English), optical spectroscopy workflows for instant HUID collateral authentication, and automated loan verification logic.",
        "Leading end-to-end hardware-software system architecture, product execution, and cloud deployment."
      ],
      skills: [
        "System Architecture",
        "Hardware Architecture",
        "AI Voice Processing",
        "Optical Spectroscopy",
        "Cyber-Physical Systems",
        "Cloud Deployment"
      ]
    },
    {
      role: "Software Engineer Intern",
      company: "YugaYatra Retail (OPC) Private Ltd",
      date: "Jun 2026 – Aug 2026",
      location: "Bengaluru, Karnataka, India",
      points: [
        "Built web applications and e-commerce seller portal features using AI-native developer workflows (Cursor AI, Firebase Studio) and modern web technologies.",
        "Collaborated across cross-functional product and UI/UX design tasks (Canva, Google Workspace) to deliver production-ready workflows."
      ],
      skills: [
        "AI-Native Prototyping",
        "Cursor AI",
        "Firebase Studio",
        "Frontend Development",
        "Canva",
        "Google Workspace"
      ]
    },
    {
      role: "Java Web Developer Intern",
      company: "Axcentra (Remote)",
      date: "Apr 2026 – May 2026",
      location: "Kolkata, West Bengal, India",
      points: [
        "Engineered modular Java applications applying OOP principles, encapsulation, collections, file handling, and exception handling.",
        "Built and documented a capstone Java banking and record management system alongside structured weekly engineering deliverables."
      ],
      skills: [
        "Java",
        "OOP",
        "Encapsulation",
        "Collections & File Handling",
        "Exception Handling",
        "Git"
      ]
    }
  ];

  return (
    <SectionWrapper id="experience" className="bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-secondary dark:border-secondary/20 dark:bg-secondary/5 text-xs font-semibold uppercase tracking-wider mb-3">
            <Briefcase className="w-3 h-3" /> Experience
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight mb-4">
            Professional Experience
          </h2>
          <div className="h-1 w-12 bg-primary dark:bg-secondary mx-auto rounded" />
        </div>

        {/* Timeline Layout */}
        <div
          ref={timelineRef}
          className="max-w-4xl mx-auto relative pl-6 ml-4 md:ml-auto"
        >
          {/* Static border line (background) */}
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800" />
          
          {/* Animated gradient line overlay */}
          <div
            className="timeline-line-animated"
            style={{
              height: `${lineHeight}%`,
              transition: "height 1.5s ease-out",
            }}
          />
          
          {/* Render experiences array */}
          <div className="space-y-12">
            {experiences.map((exp, expIdx) => (
              <div key={expIdx} className="relative">
                
                {/* Timeline Bullet */}
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2, type: "spring" }}
                  className="absolute -left-[35px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 border-4 border-white dark:border-darkbg text-primary dark:bg-secondary/10 dark:text-secondary ring-2 ring-primary/20 dark:ring-secondary/20 z-10"
                >
                  <Briefcase className="h-3 w-3" />
                </motion.span>
                
                {/* Experience Card */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <InteractiveCard className="glass-panel p-6 md:p-8 rounded-3xl border border-bordercolor-light dark:border-bordercolor-dark shadow-sm hover:shadow-md transition-shadow relative">
                  
                  {/* Header Details */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="font-display font-bold text-xl text-slate-800 dark:text-white">
                        {exp.role}
                      </h3>
                      <div className="text-primary dark:text-secondary font-semibold text-sm mt-1">
                        {exp.company}
                      </div>
                    </div>
                    
                    {/* Meta details */}
                    <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800">
                        <Calendar className="h-3.5 w-3.5" />
                        {exp.date}
                      </span>
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800">
                        <MapPin className="h-3.5 w-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Work bullet points */}
                  <ul className="space-y-4 mb-8 text-slate-600 dark:text-slate-300 leading-relaxed text-sm md:text-base">
                    {exp.points.map((pt, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="h-5 w-5 text-primary dark:text-secondary shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Technologies tag group */}
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                      Skills & Competencies
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((tag, tIdx) => (
                        <motion.span
                          key={tIdx}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: 0.5 + tIdx * 0.05 }}
                          className="px-3.5 py-1.5 bg-slate-100 dark:bg-slate-800/60 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200/40 dark:border-slate-700/40 hover:border-primary/20 dark:hover:border-secondary/20 transition-colors"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Optional Venture / Company Links */}
                  {(exp.websiteUrl || exp.repoUrl) && (
                    <div className="mt-6 pt-5 border-t border-bordercolor-light dark:border-bordercolor-dark flex flex-wrap gap-3">
                      {exp.websiteUrl && (
                        <a
                          href={exp.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="magnetic-btn inline-flex items-center gap-2 px-4 py-2 bg-primary text-white hover:bg-primary-dark rounded-xl text-xs font-semibold shadow-sm transition-all"
                        >
                          <Globe className="h-3.5 w-3.5" />
                          Company Website
                        </a>
                      )}
                      {exp.repoUrl && (
                        <a
                          href={exp.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="magnetic-btn inline-flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 rounded-xl text-xs font-semibold shadow-sm transition-all"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub Repository
                        </a>
                      )}
                    </div>
                  )}

                  </InteractiveCard>
                </motion.div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </SectionWrapper>
  );
}
