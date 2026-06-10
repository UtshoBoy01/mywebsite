import React from 'react';
import { Github, Linkedin, ArrowUp, MessageSquare, Facebook } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className="bg-zinc-50 dark:bg-[#070709] py-12 border-t border-zinc-150 dark:border-zinc-900/60 transition-colors duration-300 font-sans shadow-inner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand Left */}
        <div className="text-center md:text-left">
          <p className="font-sans font-bold text-neutral-900 dark:text-white block">
            Md. Nafizur Rahman
          </p>
          <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1 uppercase font-mono tracking-wider">
            Full-Stack Web Architect & Digital Marketer
          </p>
        </div>

        {/* Brand Center - copyright */}
        <div className="text-center">
          <p className="text-xs text-neutral-400 dark:text-neutral-500">
            &copy; {new Date().getFullYear()} Nafizur Rahman. All rights reserved.
          </p>
          <p className="text-[10px] font-mono text-neutral-400 mt-1">
            Built with React, Tailwind CSS, & Lucide Icons.
          </p>
        </div>

        {/* Links / Social Right */}
        <div className="flex items-center gap-6">
          <div className="flex gap-4">
            <a
              href="https://github.com/UtshoBoy01"
              target="_blank"
              rel="noreferrer"
              id="footer-github-link"
              className="p-1.5 rounded-full text-neutral-450 dark:text-neutral-500 hover:text-indigo-600 dark:hover:text-emerald-400 transition"
              title="Github"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/mdnafizurrahman"
              target="_blank"
              rel="noreferrer"
              id="footer-linkedin-link"
              className="p-1.5 rounded-full text-neutral-450 dark:text-neutral-500 hover:text-indigo-600 dark:hover:text-emerald-400 transition"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://www.facebook.com/utshoboy"
              target="_blank"
              rel="noreferrer"
              id="footer-facebook-link"
              className="p-1.5 rounded-full text-neutral-450 dark:text-neutral-500 hover:text-blue-600 dark:hover:text-blue-400 transition"
              title="Facebook Profile"
            >
              <Facebook size={18} />
            </a>
            <a
              href="https://wa.me/8801943319082"
              target="_blank"
              rel="noreferrer"
              id="footer-whatsapp-link"
              className="p-1.5 rounded-full text-neutral-450 dark:text-neutral-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
              title="WhatsApp Chat"
            >
              <MessageSquare size={18} />
            </a>
          </div>

          {/* Jump back Up */}
          <button
            onClick={handleScrollToTop}
            id="btn-footer-to-top"
            className="p-2.5 rounded-xl bg-white dark:bg-[#0b0b0e] border border-zinc-200 dark:border-zinc-850 text-zinc-650 dark:text-zinc-350 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer transition-all"
            title="Scroll back to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>

      </div>
    </footer>
  );
}
