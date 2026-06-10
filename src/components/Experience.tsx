import React from 'react';
import { EXPERIENCES_DATA, EDUCATIONS_DATA, CERTIFICATIONS_DATA } from '../data';
import { GraduationCap, Calendar, Briefcase, Award, School, BookOpen, ShieldCheck } from 'lucide-react';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-zinc-50 dark:bg-[#0b0b0e] transition-colors duration-300 border-t border-zinc-150 dark:border-zinc-900/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div id="experience-heading" className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-650 dark:text-emerald-400 font-bold">
            Trainer & Mentor Professional Experience
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-2 tracking-tight">
            Cultivating Tech Talent
          </h2>
          <p className="mt-4 text-neutral-500 dark:text-zinc-400 text-base leading-relaxed">
            I lead classes, direct operations, and design structured marketing plans, giving student groups the actual logic to blueprint and deploy campaigns at scale.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line through timeline (Desktop only) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-zinc-200 dark:bg-zinc-800/80 -translate-x-1/2 hidden md:block" />

          {/* Timeline Cards Grid */}
          <div className="space-y-12 relative">
            {EXPERIENCES_DATA.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={exp.id}
                  id={`experience-card-${exp.id}`}
                  className={`flex flex-col md:flex-row items-stretch gap-8 relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Glowing timeline node pin */}
                  <div className="absolute left-4 md:left-1/2 top-6 w-5 h-5 rounded-full bg-white dark:bg-[#070709] border-2 border-indigo-600 dark:border-emerald-400 -translate-x-1/2 flex items-center justify-center shadow-sm z-10 hidden md:flex">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-emerald-400 animate-pulse" />
                  </div>

                  {/* Empty spacer spacer to balance grid alignment on large screens */}
                  <div className="w-full md:w-1/2 hidden md:block" />

                  {/* Actual Card Body */}
                  <div className="w-full md:w-1/2 group">
                    <div className="bg-white dark:bg-[#070709] rounded-2xl border border-zinc-200 dark:border-zinc-850 p-6 md:p-8 hover:shadow-lg hover:border-zinc-300 dark:hover:border-zinc-800 transition-all duration-300 relative overflow-hidden h-full flex flex-col justify-between">
                      {/* Subtly colored linear bar at the top */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-emerald-400 opacity-60 group-hover:opacity-100 transition-all" />

                      {/* Info & Metadata Header */}
                      <div>
                        {/* Company & Period Badge Row */}
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                          <span className="font-mono text-[10px] tracking-wider uppercase bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/40 dark:border-zinc-800 text-zinc-650 dark:text-zinc-400 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1.5">
                            <Briefcase size={12} className="text-indigo-600 dark:text-emerald-400" />
                            {exp.company}
                          </span>
                          <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 flex items-center gap-1">
                            <Calendar size={12} />
                            {exp.period}
                          </span>
                        </div>

                        {/* Job Role Title */}
                        <h3 className="font-sans font-extrabold text-xl text-neutral-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-emerald-400 transition-colors duration-200 flex items-center gap-2">
                          <GraduationCap size={20} className="text-zinc-400 dark:text-zinc-500 shrink-0" />
                          {exp.role}
                        </h3>

                        {/* Bullet achievements points */}
                        <ul className="mt-5 space-y-3">
                          {exp.points.map((point, i) => (
                            <li
                              key={i}
                              className="text-sm text-neutral-500 dark:text-zinc-400 leading-relaxed flex items-start gap-2.5"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-emerald-400 shrink-0 mt-2" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Footer micro label */}
                      <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-900/60 flex items-center gap-2">
                        <Award size={13} className="text-emerald-500" />
                        <span className="font-mono text-[9px] font-bold text-neutral-400 uppercase tracking-widest leading-none">
                          Verified Instructional Experience
                        </span>
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Divider / Spacer */}
        <div className="relative my-20">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-zinc-200 dark:border-zinc-800/60" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-zinc-50 dark:bg-[#0b0b0e] px-4 text-xs font-mono font-bold uppercase tracking-widest text-zinc-450 dark:text-zinc-500 flex items-center gap-2">
              <BookOpen size={14} className="text-indigo-650 dark:text-emerald-400" />
              Academic Foundations
            </span>
          </div>
        </div>

        {/* Education Qualifications Header */}
        <div id="education-heading" className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#10b981] dark:text-emerald-400 font-bold">
            Academic Background
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-2 tracking-tight">
            Education Credentials
          </h2>
          <p className="mt-4 text-neutral-500 dark:text-zinc-400 text-base leading-relaxed">
            Rigorous studies in corporate marketing management and business strategy frameworks that reinforce my analytical approach to scale campaigns.
          </p>
        </div>

        {/* Education Bento-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {EDUCATIONS_DATA.map((edu) => (
            <div
              key={edu.id}
              id={`education-card-${edu.id}`}
              className="group bg-white dark:bg-[#070709] rounded-2xl border border-zinc-200 dark:border-zinc-850 p-6 md:p-8 hover:shadow-lg hover:border-zinc-300 dark:hover:border-zinc-800 transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
            >
              {/* Top gradient highlight for hovering */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#10b981] to-[#6366f1] opacity-60 group-hover:opacity-100 transition-all" />

              <div>
                {/* Year Badge Header */}
                <div className="flex justify-between items-center mb-4">
                  <span className="font-mono text-[10px] tracking-wider uppercase bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100/30 dark:border-emerald-900/50 text-[#059669] dark:text-emerald-400 px-2.5 py-1 rounded-lg font-bold">
                    Class of {edu.passingYear}
                  </span>
                  <BookOpen size={16} className="text-zinc-300 dark:text-zinc-700 group-hover:text-[#6366f1] dark:group-hover:text-emerald-400 transition-colors" />
                </div>

                {/* Exam Name & Department */}
                <h3 className="font-sans font-black text-2xl text-neutral-900 dark:text-white group-hover:text-[#6366f1] dark:group-hover:text-emerald-400 transition-colors">
                  {edu.examName}
                </h3>
                <p className="text-xs font-bold text-[#6366f1] dark:text-emerald-400 font-mono uppercase tracking-wider mt-1">
                  {edu.department}
                </p>
              </div>

              {/* Institute Footer details */}
              <div className="mt-8 pt-4 border-t border-zinc-100 dark:border-zinc-900/60 flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-150/40 dark:border-zinc-800 text-zinc-650 dark:text-zinc-400 shrink-0">
                  <School size={15} />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[9px] text-zinc-400 block font-bold leading-none uppercase mb-1">Affiliated Institution</span>
                  <span className="text-xs text-neutral-800 dark:text-zinc-200 font-bold truncate block">{edu.institute}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Divider / Spacer */}
        <div className="relative my-20">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-zinc-200 dark:border-zinc-800/60" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-zinc-50 dark:bg-[#0b0b0e] px-4 text-xs font-mono font-bold uppercase tracking-widest text-zinc-450 dark:text-zinc-500 flex items-center gap-2">
              <ShieldCheck size={14} className="text-[#10b981] dark:text-emerald-400" />
              Verified Credentials
            </span>
          </div>
        </div>

        {/* Certifications Header */}
        <div id="certifications-heading" className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#10b981] dark:text-emerald-400 font-bold">
            Professional Standards
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-2 tracking-tight">
            National Certifications
          </h2>
          <p className="mt-4 text-neutral-500 dark:text-zinc-400 text-base leading-relaxed">
            Officially certified technical skill standards assessed and endorsed by national boards and skills development authorities.
          </p>
        </div>

        {/* Certifications Row/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {CERTIFICATIONS_DATA.map((cert) => (
            <div
              key={cert.id}
              id={`certification-card-${cert.id}`}
              className="group bg-white dark:bg-[#070709] rounded-2xl border border-zinc-200 dark:border-zinc-850 p-6 sm:p-8 hover:shadow-lg hover:border-zinc-300 dark:hover:border-zinc-800 transition-all duration-300 relative overflow-hidden flex items-start gap-5"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-indigo-500 opacity-60 group-hover:opacity-100 transition-all" />

              {/* Decorative side shield icon */}
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100/30 dark:border-emerald-900/50 text-[#059669] dark:text-emerald-400 shrink-0 mt-1">
                <ShieldCheck size={24} className="group-hover:scale-110 transition-transform" />
              </div>

              <div className="flex-1 min-w-0">
                <span className="font-mono text-[9px] tracking-wider uppercase bg-zinc-100 dark:bg-zinc-900 text-zinc-550 dark:text-zinc-450 px-2 py-0.5 rounded font-bold leading-none inline-block mb-2">
                  Government Endorsed
                </span>
                <h3 className="font-sans font-extrabold text-lg sm:text-xl text-neutral-900 dark:text-white leading-tight">
                  {cert.name}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-zinc-400 font-sans mt-2">
                  Issuing Organization: <span className="font-bold text-neutral-800 dark:text-zinc-200">{cert.issuer}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

