/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Tools from './components/Tools';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  // Read system/localStorage to check for explicit dark preference initially
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    if (saved) {
      return saved === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Set up active nav link tracking based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'skills', 'experience', 'projects', 'tools', 'blog', 'contact'];
      const scrollPosition = window.scrollY + 120; // offset

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const handleExploreCaseStudies = () => {
    const el = document.getElementById('projects');
    if (el) {
      const offset = 80;
      window.scrollTo({
        top: el.offsetTop - offset,
        behavior: 'smooth',
      });
    }
  };

  const handleExploreTools = () => {
    const el = document.getElementById('tools');
    if (el) {
      const offset = 80;
      window.scrollTo({
        top: el.offsetTop - offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#070709] text-zinc-900 dark:text-zinc-100 transition-colors duration-300 font-sans antialiased selection:bg-indigo-500/20 dark:selection:bg-emerald-500/20">
      
      {/* Dynamic Elegant Background Backdrop / Glow Layers */}
      <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
        {/* Ambient background shades */}
        <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-indigo-500/5 to-transparent dark:from-indigo-950/10 dark:to-transparent" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 dark:opacity-100" />
      </div>

      {/* Modern Top Header / Navigation rail */}
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Structural Modules block */}
      <main>
        {/* About Section (Introductory panel with visual distinct elements) */}
        <Hero
          onExploreCaseStudies={handleExploreCaseStudies}
          onExploreTools={handleExploreTools}
        />

        {/* Competencies Breakdown panel */}
        <Skills />

        {/* Trainer Leadership & Employment History timeline */}
        <Experience />

        {/* Case Studies deep-dive block */}
        <Projects />

        {/* Dynamic Marketing ROI Estimator and SEO Analyzer panel */}
        <Tools />

        {/* Expert digital marketer Insights blog block */}
        <Blog />

        {/* Client onboarding and scheduler contact card */}
        <Contact />
      </main>

      {/* Unified copyright and social routing footer block */}
      <Footer />

    </div>
  );
}
