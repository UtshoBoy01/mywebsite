import React, { useState } from 'react';
import { SKILLS_DATA } from '../data';
import { Code2, Megaphone, Terminal, Cpu, Target, Rocket } from 'lucide-react';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'development' | 'marketing'>('all');

  const filteredSkills = selectedCategory === 'all' 
    ? SKILLS_DATA 
    : SKILLS_DATA.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="skills"
      className="py-24 bg-white dark:bg-[#070709] transition-colors duration-300 border-t border-zinc-150 dark:border-zinc-900/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-emerald-400 font-bold">
            Core Competencies
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-2 tracking-tight">
            A Dual Domain Authority Matrix
          </h2>
          <p className="mt-4 text-neutral-500 dark:text-zinc-400 text-base leading-relaxed">
            I do not just write code, and I do not just run ads. I synchronize both fields to create high-conversion digital experiences that are discoverable on search and scalable on social.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center gap-2 sm:gap-4 mb-12">
          {[
            { id: 'all', label: 'All Skillsets', icon: Cpu },
            { id: 'development', label: 'Development Stack', icon: Code2 },
            { id: 'marketing', label: 'Digital Marketing Tools', icon: Megaphone },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                id={`btn-skill-filter-${tab.id}`}
                onClick={() => setSelectedCategory(tab.id as 'all' | 'development' | 'marketing')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 border-zinc-900 dark:border-white shadow-md'
                    : 'bg-zinc-100 text-zinc-650 hover:bg-zinc-200 dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:bg-zinc-850/80 border-transparent dark:border-zinc-800/40'
                }`}
              >
                <Icon size={15} />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Bento / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => {
            const isDev = skill.category === 'development';
            return (
              <div
                key={skill.name}
                id={`card-skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="p-6 rounded-2xl bg-zinc-50/60 dark:bg-zinc-900/10 backdrop-blur-sm border border-zinc-200/50 dark:border-zinc-850 hover:border-indigo-500/30 dark:hover:border-emerald-500/30 hover:shadow-lg dark:hover:shadow-black/30 hover:scale-[1.01] transition-all duration-250 flex flex-col justify-between group"
              >
                <div>
                  {/* Category Indicator & Experience Tag */}
                  <div className="flex justify-between items-center mb-4 font-mono text-[11px]">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase ${
                      isDev 
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 border border-indigo-100/10 dark:border-indigo-900/10' 
                        : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-100/10 dark:border-emerald-900/10'
                    }`}>
                      {skill.subcategory}
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400 bg-white dark:bg-zinc-950 px-2 py-0.5 rounded-md border border-zinc-200/50 dark:border-zinc-850">
                      {skill.yearsOfExp} yrs exp
                    </span>
                  </div>

                  {/* Skill Name */}
                  <h3 className="font-sans font-bold text-lg text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                    {isDev ? (
                      <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-sm shadow-indigo-500/50" />
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-sm shadow-emerald-500/50" />
                    )}
                    {skill.name}
                  </h3>
                </div>

                {/* Progress bar visual structure with numeric level */}
                <div className="space-y-2 mt-auto">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-zinc-400 dark:text-zinc-500">PROFICIENCY</span>
                    <span className="text-neutral-900 dark:text-white font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${
                        isDev ? 'bg-gradient-to-r from-indigo-500 to-violet-600' : 'bg-gradient-to-r from-emerald-500 to-teal-500'
                      }`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Synced Capabilities Highlight block */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-br from-indigo-500/5 to-emerald-500/5 dark:from-indigo-950/10 dark:to-emerald-950/15 border border-zinc-200 dark:border-zinc-850 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 shadow-sm">
          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 shadow-sm flex-shrink-0">
            <Rocket className="text-emerald-500 dark:text-emerald-400" size={32} />
          </div>
          <div>
            <h4 className="font-sans font-bold text-lg text-neutral-900 dark:text-white">
              The Synergistic Marketer-Developer Advantage
            </h4>
            <p className="mt-2 text-neutral-600 dark:text-zinc-400 text-sm leading-relaxed">
              Standard developers sometimes miss conversion optimization opportunities, like slow load speeds or poorly placed CTA triggers. Traditional marketers can design excellent funnels but struggle with Core Web Vitals, API tracking endpoints, and Google Indexation schemas. My workflow bridges this gap to build apps that developers respect and marketers love.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
