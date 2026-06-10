import React from 'react';
import { ArrowUpRight, Code, Megaphone, Terminal, Award, Eye, Key } from 'lucide-react';
import { motion } from 'motion/react';
// @ts-ignore
import nafizurPhoto from '../assets/images/nafizur_photo_1781001402204.jpg';

interface HeroProps {
  onExploreCaseStudies: () => void;
  onExploreTools: () => void;
}

export default function Hero({ onExploreCaseStudies, onExploreTools }: HeroProps) {
  return (
    <section
      id="about"
      className="relative min-h-screen pt-24 pb-16 flex items-center justify-center overflow-hidden bg-radial from-zinc-50 to-zinc-150 dark:from-[#09090c] dark:to-[#040405] transition-colors duration-300"
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 left-10 w-80 h-80 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 blur-3xl -z-10 pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 blur-3xl -z-10 pointer-events-none animate-pulse duration-[10000ms]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10 font-sans">
        {/* Intro Badge */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-indigo-50/50 dark:bg-zinc-900/60 border border-indigo-100/80 dark:border-zinc-800 text-indigo-700 dark:text-emerald-400 text-xs font-mono tracking-wider mb-6 shadow-sm">
          <Award size={13} className="animate-pulse" />
          <span className="font-semibold text-zinc-800 dark:text-zinc-200">MD. NAFIZUR RAHMAN</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-semibold text-emerald-700 dark:text-emerald-400">AVAILABLE FOR PROJECTS</span>
        </div>

        {/* Display Typography Heading */}
        <h1 className="font-sans font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-neutral-900 dark:text-white leading-none max-w-5xl mx-auto">
          Bridging the Gap Between{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400 dark:from-indigo-400 dark:to-indigo-300">
            High Performance Code
          </span>{' '}
          &{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400 dark:from-emerald-400 dark:to-emerald-300 animate-pulse">
            High ROAS Marketing
          </span>
        </h1>

        <p className="mt-8 text-neutral-600 dark:text-zinc-400 text-lg sm:text-xl max-w-3xl mx-auto font-sans leading-relaxed">
          I build lightning-fast web applications in <strong className="text-neutral-900 dark:text-white font-medium">React.js, Vue.js and Laravel</strong>, then scale them with hyper-targeted digital advertising campaigns across <strong className="text-indigo-600 dark:text-emerald-400 font-medium">Facebook, TikTok, and Google Ads</strong>.
        </p>

        {/* Visual Pillars / Quick Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
          {/* Pillar 1: Full-Stack Dev */}
          <div
            id="card-pillar-dev"
            className="p-6 rounded-2xl bg-white/80 dark:bg-zinc-900/30 backdrop-blur-md border border-zinc-200/60 dark:border-zinc-800/60 hover:border-indigo-500/40 dark:hover:border-indigo-500/45 hover:shadow-xl dark:hover:shadow-neutral-950/40 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-55/60 dark:bg-indigo-950/30 border border-indigo-100/50 dark:border-indigo-900/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
              <Code size={24} />
            </div>
            <h3 className="font-sans font-bold text-lg text-neutral-900 dark:text-white">
              Creative Full-Stack Developer
            </h3>
            <p className="mt-2 text-neutral-500 dark:text-zinc-400 text-sm leading-relaxed">
              Crafting premium user interfaces & secure backends. Mastery over modern rendering trees (SSR/SSG), high-concurrency database queries, and modular frontend architectures.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {['Laravel', 'React.js', 'Next.js', 'Nuxt.js', 'Tailwind CSS'].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-650 dark:text-zinc-400 border border-zinc-200/50 dark:border-zinc-750"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Pillar 2: Growth Marketer */}
          <div
            id="card-pillar-marketing"
            className="p-6 rounded-2xl bg-white/80 dark:bg-zinc-900/30 backdrop-blur-md border border-zinc-200/60 dark:border-zinc-800/60 hover:border-emerald-500/40 dark:hover:border-emerald-500/45 hover:shadow-xl dark:hover:shadow-neutral-950/40 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-55/60 dark:bg-emerald-950/30 border border-emerald-100/50 dark:border-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
              <Megaphone size={24} />
            </div>
            <h3 className="font-sans font-bold text-lg text-neutral-900 dark:text-white">
              Data-Driven Growth Marketer
            </h3>
            <p className="mt-2 text-neutral-500 dark:text-zinc-400 text-sm leading-relaxed">
              Converting traffic to loyal revenue streams. Specialist in SEO structures, Conversion rate triggers, and cost-effective SEM bid mechanics across search and social platforms.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {['SEO audits', 'Meta Pixel', 'TikTok Ads', 'Google Ads', 'SEM bidding'].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-650 dark:text-zinc-400 border border-zinc-200/50 dark:border-zinc-750"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={onExploreCaseStudies}
            id="btn-hero-explore-cases"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 dark:from-emerald-500 dark:to-teal-500 text-white font-bold text-sm tracking-wide shadow-lg hover:shadow-indigo-600/20 dark:hover:shadow-emerald-500/15 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer w-full sm:w-auto justify-center"
          >
            Explore Case Studies
            <ArrowUpRight size={18} />
          </button>
          <button
            onClick={onExploreTools}
            id="btn-hero-explore-tools"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-zinc-950 text-neutral-800 dark:text-zinc-200 hover:text-black dark:hover:text-white border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer w-full sm:w-auto justify-center"
          >
            Try Campaign ROI Calculators
          </button>
        </div>

        {/* Biography Split Section */}
        <div className="mt-16 pt-16 border-t border-zinc-200/60 dark:border-zinc-850/60 text-left max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch font-sans">
          {/* Photo Frame Column */}
          <div className="lg:col-span-5 flex flex-col justify-start items-center relative group min-h-[340px]">
            {/* Absolute Ambient Background Lights */}
            <div className="absolute inset-4 -m-4 bg-gradient-to-tr from-indigo-500/10 to-emerald-500/10 dark:from-indigo-500/15 dark:to-emerald-500/15 rounded-3xl blur-2xl -z-10 group-hover:scale-105 transition-transform duration-500" />
            
            {/* Frame Backdrop */}
            <div
              className="relative w-full max-w-[280px] sm:max-w-[320px] lg:max-w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-zinc-900 bg-zinc-200 dark:bg-zinc-800 hover:shadow-indigo-500/15 transition-all duration-300"
            >
              <img
                src={nafizurPhoto}
                alt="Md. Nafizur Rahman Portrait"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Dynamic Floating Badges over Image */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pt-12 pb-4 px-4 z-20 pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5 z-20 pointer-events-none">
                <span className="text-[10px] uppercase tracking-wider font-mono px-2 py-0.5 rounded bg-teal-600 text-white font-semibold shadow-md">
                  Full Stack Web Developer
                </span>
                <span className="text-[10px] uppercase tracking-wider font-mono px-2 py-0.5 rounded bg-indigo-600 text-white font-semibold shadow-md">
                  BTEB L4 Certified
                </span>
                <span className="text-[10px] uppercase tracking-wider font-mono px-2 py-0.5 rounded bg-emerald-600 text-white font-semibold shadow-md">
                  NSDA L3 Certified
                </span>
              </div>
            </div>
            
            {/* Elegant Subcaption */}
            <span className="mt-4 text-xs font-mono text-zinc-400 dark:text-zinc-555 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Md. Nafizur Rahman &bull; Professional Portrait
            </span>
          </div>

          {/* Description & Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="flex flex-col space-y-1.5">
              <span className="text-xs font-mono font-bold tracking-wider text-indigo-600 dark:text-emerald-400 uppercase">
                Biography
              </span>
              <h2 className="text-2xl sm:text-3xl font-sans font-black text-neutral-900 dark:text-white tracking-tight">
                About Md. Nafizur Rahman
              </h2>
            </div>

            <div className="text-neutral-600 dark:text-zinc-300 text-base leading-relaxed space-y-4 font-sans font-light">
              <p>
                As a BTEB Level 4 and NSDA Level 3 certified Digital Marketer and Fullstack Web Developer, with my last education being an MBA majoring in Marketing, I bring a unique blend of technical expertise and strategic insight. I excel in optimizing social media platforms and content to enhance engagement and visibility, crafting and executing effective brand promotion strategies, and setting up targeted ad campaigns.
              </p>
              <p>
                My experience includes conducting thorough social media and website audits to refine strategies and improve performance. In web development, I create dynamic, SEO-friendly websites using PHP and Laravel, focusing on backend control and implementing user-friendly features like email and Gmail login verification.
              </p>
              <p>
                My ability to harmonize technical and creative elements allows me to design visually appealing and functional marketing materials, facilitating successful marketing initiatives across both traditional and digital landscapes. I am committed to delivering exceptional user experiences and achieving overarching business objectives.
              </p>
            </div>

            {/* Quick stats grid related to resume profile */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-850/60 font-sans">
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black text-indigo-600 dark:text-emerald-400">4+ Years</span>
                <span className="text-xs text-neutral-400 dark:text-neutral-500 uppercase tracking-widest font-mono">Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black text-indigo-600 dark:text-emerald-400">100% Verified</span>
                <span className="text-xs text-neutral-400 dark:text-neutral-500 uppercase tracking-widest font-mono">Strategic ROAS</span>
              </div>
              <div className="col-span-2 sm:col-span-1 flex flex-col">
                <span className="text-xl sm:text-2xl font-black text-indigo-600 dark:text-emerald-400">Dual Power</span>
                <span className="text-xs text-neutral-400 dark:text-neutral-500 uppercase tracking-widest font-mono">Code &amp; Growth</span>
              </div>
            </div>
          </div>
        </div>

        {/* Links / GitHub handle showcase */}
        <p className="mt-6 text-xs text-neutral-400 dark:text-neutral-500 font-mono">
          GitHub Profile:{' '}
          <a
            href="https://github.com/UtshoBoy01"
            className="underline hover:text-indigo-600 dark:hover:text-emerald-400"
            target="_blank"
            rel="noopener noreferrer"
          >
            @UtshoBoy01
          </a>{' '}
          &bull; LinkedIn:{' '}
          <a
            href="https://www.linkedin.com/in/mdnafizurrahman"
            className="underline hover:text-indigo-600 dark:hover:text-emerald-400"
            target="_blank"
            rel="noopener noreferrer"
          >
            In/mdnafizurrahman
          </a>
        </p>
      </div>
    </section>
  );
}
