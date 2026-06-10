import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Github, Linkedin, MessageSquareCode, MessageSquare, Facebook } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export default function Navbar({ darkMode, toggleDarkMode, activeSection, setActiveSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Experience', id: 'experience' },
    { label: 'Case Studies', id: 'projects' },
    { label: 'Interactive Tools', id: 'tools' },
    { label: 'Insights Blog', id: 'blog' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-[#070709]/80 backdrop-blur-md border-b border-zinc-200/40 dark:border-zinc-800/50 shadow-sm shadow-zinc-200/5 dark:shadow-black/40'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 group text-left"
              id="btn-logo-home"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-emerald-500 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
                NR
              </div>
              <div>
                <span className="font-sans font-bold text-lg tracking-tight text-neutral-900 dark:text-white block leading-none">
                  Nafizur Rahman
                </span>
                <span className="font-mono text-[10px] text-neutral-500 dark:text-zinc-400 block tracking-wider mt-0.5">
                  DEV // DIGITAL MARKETER
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                    activeSection === item.id
                      ? 'text-indigo-600 dark:text-emerald-400 bg-indigo-50/40 dark:bg-zinc-900 border border-indigo-150/30 dark:border-zinc-800/80 shadow-sm'
                      : 'text-zinc-650 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-emerald-400 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50 border border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Vertical Separator */}
            <span className="w-[1px] h-6 bg-zinc-200 dark:bg-zinc-800" />

            {/* Social & Theme Buttons */}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/UtshoBoy01"
                target="_blank"
                rel="noopener noreferrer"
                id="link-github-desktop"
                className="p-2 rounded-lg text-zinc-650 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-emerald-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-transparent hover:border-zinc-200/50 dark:hover:border-zinc-850/60 transition-all"
                title="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/mdnafizurrahman"
                target="_blank"
                rel="noopener noreferrer"
                id="link-linkedin-desktop"
                className="p-2 rounded-lg text-zinc-650 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-emerald-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-transparent hover:border-zinc-200/50 dark:hover:border-zinc-850/60 transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://www.facebook.com/utshoboy"
                target="_blank"
                rel="noopener noreferrer"
                id="link-facebook-desktop"
                className="p-2 rounded-lg text-zinc-650 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-transparent hover:border-zinc-200/50 dark:hover:border-zinc-850/60 transition-all"
                title="Facebook Profile"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://wa.me/8801943319082"
                target="_blank"
                rel="noopener noreferrer"
                id="link-whatsapp-desktop"
                className="p-2 rounded-lg text-zinc-650 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-transparent hover:border-zinc-200/50 dark:hover:border-zinc-850/60 transition-all"
                title="WhatsApp Chat"
              >
                <MessageSquare size={17} />
              </a>

              {/* Theme Toggle */}
              <button
                onClick={toggleDarkMode}
                id="btn-theme-toggle"
                className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-250/50 dark:border-zinc-800 text-zinc-800 dark:text-amber-400 hover:scale-105 hover:bg-zinc-200/50 dark:hover:bg-zinc-850 transition-all duration-200 cursor-pointer"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun size={17} /> : <Moon size={17} />}
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden gap-3">
            <button
              onClick={toggleDarkMode}
              id="btn-theme-toggle-mobile"
              className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-amber-400 border border-zinc-200 dark:border-zinc-800"
              aria-label="Toggle dark mode mobile"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="btn-mobile-menu-trigger"
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-300"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-96 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#070709]' : 'max-h-0'
        }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-1 font-sans">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-item-mobile-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left block px-4 py-2.5 rounded-lg text-base font-semibold ${
                activeSection === item.id
                  ? 'text-indigo-600 dark:text-emerald-400 bg-indigo-50/20 dark:bg-zinc-900'
                  : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 pb-2 border-t border-zinc-150 dark:border-zinc-900/60 flex justify-around">
            <a
              href="https://github.com/UtshoBoy01"
              target="_blank"
              rel="noopener noreferrer"
              id="link-github-mobile"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-zinc-650 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 font-medium"
            >
              <Github size={18} />
              <span className="text-sm">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/mdnafizurrahman"
              target="_blank"
              rel="noopener noreferrer"
              id="link-linkedin-mobile"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-zinc-650 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 font-medium"
            >
              <Linkedin size={18} />
              <span className="text-sm">LinkedIn</span>
            </a>
            <a
              href="https://www.facebook.com/utshoboy"
              target="_blank"
              rel="noopener noreferrer"
              id="link-facebook-mobile"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-zinc-650 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 font-medium"
            >
              <Facebook size={18} />
              <span className="text-sm">Facebook</span>
            </a>
            <a
              href="https://wa.me/8801943319082"
              target="_blank"
              rel="noopener noreferrer"
              id="link-whatsapp-mobile"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-zinc-650 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 font-medium"
            >
              <MessageSquare size={18} />
              <span className="text-sm">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
