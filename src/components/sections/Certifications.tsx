"use client";

import React, { useState } from "react";
import Image from "next/image";
import SectionWrapper from "@/components/SectionWrapper";
import InteractiveCard from "@/components/InteractiveCard";
import { Award, Calendar, ExternalLink, ShieldCheck, Eye, X } from "lucide-react";

interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  details: string;
  previewImage: string;
  certificateFile: string;
  credentialMeta?: string;
}

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  const certs: CertificationItem[] = [
    {
      title: "AWS Cloud Practitioner Essentials",
      issuer: "Amazon Web Services (AWS)",
      date: "December 09, 2026",
      credentialMeta: "AWS Training & Certification",
      previewImage: "/certificates/aws-cloud-practitioner-essentials.jpg",
      certificateFile: "/certificates/aws-cloud-practitioner-essentials.jpg",
      details: "Completion Certificate covering AWS core compute, storage, networking, cloud security, shared responsibility, and pricing models.",
    },
    {
      title: "Fundamentals of Object Oriented Programming",
      issuer: "NPTEL • IIT Roorkee",
      date: "Jan – Apr 2026 (12-Week Course)",
      credentialMeta: "Elite (61%) • Roll No: NPTEL26CS87S1158100039",
      previewImage: "/certificates/nptel-oop.png",
      certificateFile: "/certificates/nptel-oop.pdf",
      details: "Elite NPTEL Online Certification (24.69/25 Assignments, 36/75 Proctored Exam, 4 credits recommended) covering OOP principles and Java design.",
    },
    {
      title: "Python Foundation Certification",
      issuer: "Infosys Springboard",
      date: "March 6, 2026",
      credentialMeta: "Verified via Wingspan",
      previewImage: "/certificates/infosys-python-foundation.png",
      certificateFile: "/certificates/infosys-python-foundation.pdf",
      details: "Certificate of Achievement verifying Python core syntax, control flow structures, modular design, and data handling.",
    }
  ];

  return (
    <SectionWrapper id="certifications">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-secondary dark:border-secondary/20 dark:bg-secondary/5 text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3 h-3" /> Certifications
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight mb-4">
            Technical Certifications
          </h2>
          <div className="h-1 w-12 bg-primary dark:bg-secondary mx-auto rounded" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certs.map((cert, idx) => (
            <InteractiveCard
              key={idx}
              className="glass-panel p-6 md:p-7 rounded-3xl border border-bordercolor-light dark:border-bordercolor-dark shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group flex flex-col justify-between"
            >
              <div>
                
                {/* Certificate Preview Thumbnail */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="relative w-full aspect-[4/3] mb-5 rounded-2xl overflow-hidden border border-bordercolor-light dark:border-bordercolor-dark bg-white group/img cursor-pointer block"
                  aria-label={`Preview ${cert.title} certificate`}
                >
                  <Image
                    src={cert.previewImage}
                    alt={`${cert.title} Certificate`}
                    fill
                    className="object-cover object-center group-hover/img:scale-[1.03] transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-slate-950/0 group-hover/img:bg-slate-950/40 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover/img:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-slate-900 text-xs font-bold shadow-md">
                      <Eye className="w-3.5 h-3.5" /> Preview
                    </span>
                  </div>
                </button>

                {/* Certification Icon & Issuer */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 bg-primary/10 text-primary dark:bg-secondary/15 dark:text-secondary rounded-xl shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider text-right">
                    {cert.issuer}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white mb-2 leading-snug">
                  {cert.title}
                </h3>

                {/* Date */}
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-semibold mb-2">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  {cert.date}
                </div>

                {cert.credentialMeta && (
                  <div className="text-[11px] font-mono font-semibold text-primary dark:text-secondary mb-3">
                    {cert.credentialMeta}
                  </div>
                )}

                {/* Details */}
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {cert.details}
                </p>

              </div>

              {/* Footer Actions */}
              <div className="mt-6 pt-4 border-t border-bordercolor-light dark:border-bordercolor-dark flex items-center justify-between gap-3 text-xs font-bold">
                <span className="flex items-center gap-1.5 text-green-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Verified
                </span>
                <a
                  href={cert.certificateFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary dark:text-secondary hover:underline"
                >
                  Open Certificate
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </InteractiveCard>
          ))}
        </div>

      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[9998] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white dark:bg-slate-900 rounded-3xl border border-bordercolor-light dark:border-bordercolor-dark shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-bordercolor-light dark:border-bordercolor-dark">
              <div>
                <h3 className="font-display font-bold text-base md:text-lg text-slate-800 dark:text-white">
                  {selectedCert.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedCert.issuer} • {selectedCert.date}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={selectedCert.certificateFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition-colors"
                >
                  Open Original
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  aria-label="Close certificate preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="relative w-full aspect-[4/3] bg-slate-100 dark:bg-slate-950">
              <Image
                src={selectedCert.previewImage}
                alt={`${selectedCert.title} Full Preview`}
                fill
                className="object-contain p-4"
                sizes="(max-width: 1024px) 100vw, 896px"
              />
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
