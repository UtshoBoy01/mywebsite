import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';
import { ExternalLink, Github, ArrowRight, Eye, CheckCircle2, ChevronRight, X } from 'lucide-react';

export default function Projects() {
  const [selectedType, setSelectedType] = useState<'all' | 'dev' | 'marketing' | 'hybrid'>('all');
  const [activeCaseStudy, setActiveCaseStudy] = useState<Project | null>(null);

  const filteredProjects = selectedType === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.type === selectedType);

  return (
    <section
      id="projects"
      className="py-24 bg-zinc-50 dark:bg-[#09090c] transition-colors duration-300 border-t border-zinc-150 dark:border-zinc-900/60 shadow-inner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-emerald-400 font-bold">
            Live Case Studies
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-2 tracking-tight">
            Proof in Analytics & Deployment
          </h2>
          <p className="mt-4 text-neutral-500 dark:text-zinc-400 text-base leading-relaxed">
            A selective breakdown of work showcasing clean development code bases, high-budget digital marketing launches, and custom pixel forwarders. Click any project to open its dynamic case study.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Case Studies' },
            { id: 'dev', label: 'Development Focus' },
            { id: 'marketing', label: 'Marketing focus' },
            { id: 'hybrid', label: 'Hybrid integrations' }
          ].map((btn) => (
            <button
              key={btn.id}
              id={`btn-proj-filter-${btn.id}`}
              onClick={() => setSelectedType(btn.id as any)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-bold rounded-lg cursor-pointer border transition-all duration-200 ${
                selectedType === btn.id
                  ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-950 dark:border-white shadow-md'
                  : 'bg-white dark:bg-[#070709] text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`card-project-${project.id}`}
              className="group bg-white dark:bg-[#0b0b0e] rounded-2xl overflow-hidden border border-zinc-200/50 dark:border-zinc-850 hover:border-indigo-500/20 dark:hover:border-emerald-500/20 hover:shadow-2xl dark:hover:shadow-black/70 hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail Image Container */}
                <div className="relative aspect-video overflow-hidden bg-zinc-100 dark:bg-[#070709]">
                  <img
                    referrerPolicy="no-referrer"
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <button
                      onClick={() => setActiveCaseStudy(project)}
                      className="px-4 py-2 bg-white text-zinc-900 rounded-lg text-xs font-bold font-sans flex items-center gap-1.5 shadow-md cursor-pointer hover:bg-indigo-600 hover:text-white transition-colors"
                    >
                      <Eye size={14} />
                      Read Case Study
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800/85 px-2 py-0.5 rounded-md uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-sans font-bold text-xl text-neutral-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-sans text-xs text-indigo-600 dark:text-emerald-400 font-semibold mt-1">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-neutral-500 dark:text-zinc-400 text-sm leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  <div className="mt-5 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-850">
                    <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-550 block font-bold uppercase">
                      PROVEN OUTCOME
                    </span>
                    <p className="text-zinc-700 dark:text-zinc-300 text-sm font-medium mt-1 leading-normal">
                      {project.outcome}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="px-6 pb-6 pt-2 border-t border-zinc-50 dark:border-zinc-900/60 flex justify-between items-center">
                <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500 font-bold uppercase">
                  Role: {project.role}
                </span>
                <button
                  onClick={() => setActiveCaseStudy(project)}
                  className="text-xs font-bold text-indigo-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Deep Dive
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Dynamic Case Study Fullscreen Overlay Modal */}
        {activeCaseStudy && (
          <div
            id="case-study-overlay"
            className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex justify-center items-start p-4 sm:p-6 md:p-10"
          >
            <div className="bg-white dark:bg-[#0b0b0e] rounded-2xl max-w-4xl w-full border border-zinc-200 dark:border-zinc-850 overflow-hidden shadow-2xl relative my-auto animate-in fade-in-50 zoom-in-95 duration-250">
              
              {/* Close Button Pin */}
              <button
                onClick={() => setActiveCaseStudy(null)}
                id="btn-close-case-study"
                className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-black/70 text-white hover:bg-black hover:scale-105 transition-all cursor-pointer border border-neutral-800"
                aria-label="Close Case Study"
              >
                <X size={18} />
              </button>

              {/* Banner */}
              <div className="relative aspect-3/1 sm:aspect-4/1 overflow-hidden bg-neutral-900">
                <img
                  referrerPolicy="no-referrer"
                  src={activeCaseStudy.thumbnail}
                  alt={activeCaseStudy.title}
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0e] via-[#0b0b0e]/30 to-transparent flex items-end p-6 sm:p-8">
                  <div>
                    <span className="font-mono text-[11px] font-bold text-emerald-400 tracking-wider uppercase block">
                      Case Study Overview
                    </span>
                    <h2 className="font-sans font-black text-2xl sm:text-3xl text-white mt-1">
                      {activeCaseStudy.title}
                    </h2>
                    <p className="text-neutral-300 text-xs sm:text-sm mt-1 font-medium">
                      {activeCaseStudy.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Core Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 border-b border-zinc-200/50 dark:border-zinc-900/80 bg-zinc-55 dark:bg-zinc-900/30 p-6 sm:px-8 gap-4 text-sm font-sans">
                <div>
                  <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-500 font-bold uppercase">
                    Role in Project
                  </span>
                  <p className="text-neutral-800 dark:text-neutral-200 font-semibold mt-1">
                    {activeCaseStudy.role}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-500 font-bold uppercase">
                    Verified Outcome
                  </span>
                  <p className="text-emerald-600 dark:text-emerald-400 font-bold mt-1">
                    {activeCaseStudy.outcome}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-500 font-bold uppercase">
                    Assets / Links
                  </span>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    {activeCaseStudy.githubUrl && (
                      <a
                        href={activeCaseStudy.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-neutral-600 dark:text-neutral-300 hover:text-indigo-600 dark:hover:text-emerald-400 flex items-center gap-1 font-medium text-xs border border-neutral-250 dark:border-neutral-800 px-2 py-1 rounded"
                      >
                        <Github size={12} />
                        Repo
                      </a>
                    )}
                    {activeCaseStudy.demoUrl && (
                      <a
                        href={activeCaseStudy.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-neutral-600 dark:text-neutral-300 hover:text-indigo-600 dark:hover:text-emerald-400 flex items-center gap-1 font-medium text-xs border border-neutral-250 dark:border-neutral-800 px-2 py-1 rounded"
                      >
                        <ExternalLink size={12} />
                        View Live
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[50vh] font-sans">
                
                {/* Challenge & Solution Description */}
                <div>
                  <h4 className="font-sans font-bold text-neutral-950 dark:text-white uppercase tracking-wider text-xs font-mono text-indigo-600 dark:text-emerald-400">
                    The Challenge & Strategy
                  </h4>
                  <p className="mt-2 text-neutral-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed">
                    {activeCaseStudy.fullCaseStudy || activeCaseStudy.description}
                  </p>
                </div>

                {/* Technical Highlights list */}
                <div>
                  <h4 className="font-sans font-bold text-neutral-950 dark:text-white uppercase tracking-wider text-xs font-mono text-indigo-600 dark:text-emerald-400 mb-3">
                    Milestones accomplished
                  </h4>
                  <ul className="space-y-2">
                    {activeCaseStudy.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
                        <CheckCircle2 className="text-emerald-500 dark:text-emerald-400 flex-shrink-0 mt-0.5" size={16} />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Badges block */}
                <div>
                  <h4 className="font-sans font-bold text-neutral-950 dark:text-white uppercase tracking-wider text-xs font-mono text-indigo-600 dark:text-emerald-400 mb-2">
                    Applied Domain Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeCaseStudy.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono text-[10px] rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Sticky bottom close footer */}
              <div className="p-4 bg-zinc-55 dark:bg-[#070709] border-t border-zinc-150 dark:border-zinc-900 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveCaseStudy(null)}
                  className="px-5 py-2.5 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 border border-transparent dark:border-zinc-800 rounded-xl font-bold text-xs transition duration-200 hover:scale-102 cursor-pointer shadow-md"
                >
                  Close Exploration
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
