import React, { useState } from 'react';
import { Mail, Send, Github, Linkedin, MessageSquare, Check, Loader2, Link2, Copy, Sparkles, Facebook } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('fullstack');
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setLoading(true);
    // Simulate real server route post latency for a native fully responsive feel
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      // clear fields
      setName('');
      setEmail('');
      setMessage('');
      // reset success modal in 6 seconds
      setTimeout(() => setSuccess(false), 6000);
    }, 1500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('nafizur123@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-white dark:bg-[#070709] transition-colors duration-300 border-t border-zinc-150 dark:border-zinc-900/60 shadow-inner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-emerald-400 font-bold">
            Project Proposal
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-2 tracking-tight">
            Schedule a Custom Strategic Launch
          </h2>
          <p className="mt-4 text-neutral-500 dark:text-neutral-400 text-base leading-relaxed">
            Need high-performance React architectures backed by a secure Laravel API, coupled with scalable TikTok or Meta ad campaigns? Drop a query below to get started.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-stretch">
          
          {/* Information Block left (5cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-2xl bg-[#fbfbfb] dark:bg-[#0b0b0e] border border-zinc-200 dark:border-zinc-850/85 shadow-xs relative overflow-hidden">
            
            <div className="space-y-6">
              <h3 className="font-sans font-bold text-xl text-neutral-900 dark:text-white">
                Contact details
              </h3>
              <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">
                Connect regarding direct payroll, consulting milestones, search audit quotes, or full stack codebase upgrades.
              </p>

              {/* Direct Card links */}
              <div className="space-y-4">
                
                {/* Email Copy Card */}
                <div className="p-4 rounded-xl bg-white dark:bg-[#070709] border border-zinc-200 dark:border-zinc-850/80 flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200">
                      <Mail size={18} />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 block font-bold">DIRECT MAIL</span>
                      <span className="text-zinc-800 dark:text-zinc-200 text-sm font-semibold select-all font-mono">
                        nafizur123@gmail.com
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    id="btn-copy-email-address"
                    className="p-1.5 rounded bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900/45 dark:hover:bg-zinc-900 text-zinc-500 hover:text-black cursor-pointer"
                    title="Copy to clipboard"
                  >
                    {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  </button>
                </div>

                {/* Social Github Card */}
                <a
                  href="https://github.com/UtshoBoy01"
                  target="_blank"
                  rel="noreferrer"
                  id="link-contact-github"
                  className="p-4 rounded-xl bg-white dark:bg-[#070709] border border-zinc-200 dark:border-zinc-850/80 flex items-center gap-3 hover:border-black dark:hover:border-emerald-400 hover:shadow-xs transition-all"
                >
                  <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-zinc-850 dark:text-zinc-200">
                    <Github size={18} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 block font-bold">GITHUB REPOSITORIES</span>
                    <span className="text-zinc-850 dark:text-[#f8f9fa] text-sm font-bold">
                      github.com/UtshoBoy01
                    </span>
                  </div>
                </a>

                {/* Social LinkedIn Card */}
                <a
                  href="https://www.linkedin.com/in/mdnafizurrahman"
                  target="_blank"
                  rel="noreferrer"
                  id="link-contact-linkedin"
                  className="p-4 rounded-xl bg-white dark:bg-[#070709] border border-zinc-200 dark:border-zinc-850/80 flex items-center gap-3 hover:border-black dark:hover:border-indigo-400 hover:shadow-xs transition-all"
                >
                  <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-zinc-850 dark:text-zinc-200">
                    <Linkedin size={18} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 block font-bold">LINKEDIN CONNECTION</span>
                    <span className="text-zinc-[950] dark:text-[#f8f9fa] text-sm font-bold">
                      in/mdnafizurrahman
                    </span>
                  </div>
                </a>

                {/* Social Facebook Card */}
                <a
                  href="https://www.facebook.com/utshoboy"
                  target="_blank"
                  rel="noreferrer"
                  id="link-contact-facebook"
                  className="p-4 rounded-xl bg-white dark:bg-[#070709] border border-zinc-200 dark:border-zinc-850/80 flex items-center gap-3 hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-xs transition-all"
                >
                  <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400">
                    <Facebook size={18} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400 block font-bold">FACEBOOK PROFILE</span>
                    <span className="text-zinc-[950] dark:text-[#f8f9fa] text-sm font-bold">
                      facebook.com/utshoboy
                    </span>
                  </div>
                </a>

                {/* WhatsApp Chat Card */}
                <a
                  href="https://wa.me/8801943319082"
                  target="_blank"
                  rel="noreferrer"
                  id="link-contact-whatsapp"
                  className="p-4 rounded-xl bg-white dark:bg-[#070709] border border-zinc-200 dark:border-zinc-850/80 flex items-center gap-3 hover:border-emerald-500 dark:hover:border-emerald-400 hover:shadow-xs transition-all"
                >
                  <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 dark:text-emerald-400">
                    <MessageSquare size={18} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 block font-bold">WHATSAPP CHAT</span>
                    <span className="text-zinc-[950] dark:text-[#f8f9fa] text-sm font-bold">
                      +880 1943-319082
                    </span>
                  </div>
                </a>

              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-neutral-200 dark:border-white/10 text-xs text-neutral-400 font-mono flex items-center gap-2">
              <Sparkles size={14} className="text-indigo-500 animate-pulse" />
              <span>Response frequency: Under 12 hours.</span>
            </div>

          </div>

          {/* Contact Input Form right (7cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0b0b0e] border border-zinc-200 dark:border-zinc-850 shadow-sm flex flex-col justify-between">
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-sans font-black text-xl text-neutral-900 dark:text-white mb-4">
                Launch Consultation
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="form-name" className="block text-[10px] font-mono text-neutral-400 uppercase font-bold mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="form-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nafizur Rahman"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-250 dark:border-zinc-800 bg-zinc-55 dark:bg-[#070709] text-neutral-950 dark:text-zinc-100 text-sm outline-none focus:bg-white dark:focus:bg-[#0b0b0e] focus:ring-1 focus:ring-emerald-500/50 transition-all font-sans"
                  />
                </div>
                <div>
                  <label htmlFor="form-email" className="block text-[10px] font-mono text-neutral-400 uppercase font-bold mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="form-email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@growthfirm.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-250 dark:border-zinc-800 bg-zinc-55 dark:bg-[#070709] text-neutral-950 dark:text-zinc-100 text-sm outline-none focus:bg-white dark:focus:bg-[#0b0b0e] focus:ring-1 focus:ring-emerald-500/50 transition-all font-sans"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="form-project-type" className="block text-[10px] font-mono text-neutral-400 uppercase font-bold mb-1.5">
                  Core Project Domain Requirement
                </label>
                <select
                  id="form-project-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-250 dark:border-zinc-800 bg-zinc-55 dark:bg-[#070709] text-neutral-950 dark:text-[#f8f9fa] text-sm outline-none focus:bg-white dark:focus:bg-[#0b0b0e] focus:ring-1 focus:ring-emerald-500/50 transition-all font-sans"
                >
                  <option value="fullstack" className="text-zinc-950 dark:bg-[#0b0b0e] dark:text-zinc-100">Full-Stack Development (Laravel / React / Vue / Nuxt)</option>
                  <option value="seo" className="text-zinc-950 dark:bg-[#0b0b0e] dark:text-zinc-100">SEO & Domain Auditing (Keyword scaling)</option>
                  <option value="ads" className="text-zinc-950 dark:bg-[#0b0b0e] dark:text-zinc-100">Paid Ads Campaign Setup (Tiktok, Facebook, Google)</option>
                  <option value="hybrid" className="text-zinc-950 dark:bg-[#0b0b0e] dark:text-zinc-100">Unified Growth Partner (Development + Paid Scaling Bundle)</option>
                </select>
              </div>

              <div>
                <label htmlFor="form-message" className="block text-[10px] font-mono text-neutral-400 uppercase font-bold mb-1.5">
                  Scope of Work summary
                </label>
                <textarea
                  id="form-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Summarize project milestones, goals, budgets, or tech targets..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-250 dark:border-zinc-800 bg-zinc-55 dark:bg-[#070709] text-neutral-950 dark:text-zinc-100 text-sm outline-none focus:bg-white dark:focus:bg-[#0b0b0e] focus:ring-1 focus:ring-emerald-500/50 transition-all font-sans"
                />
              </div>

              {/* Submit trigger button */}
              <button
                type="submit"
                id="btn-contact-submit"
                disabled={loading}
                className="w-full py-3 bg-zinc-950 hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 text-white rounded-xl font-bold text-sm tracking-wide shadow-md transition duration-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 border border-transparent dark:border-zinc-800"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Transmitting strategic variables...
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Secure Submission
                  </>
                )}
              </button>
            </form>

            {/* Simulated interactive success response toast inside container */}
            {success && (
              <div
                id="toast-contact-success"
                className="mt-4 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-250 dark:border-emerald-900 text-emerald-800 dark:text-emerald-400 text-xs leading-relaxed animate-in fade-in-25 duration-300"
              >
                <div className="flex gap-2.5 items-start">
                  <div className="p-1 rounded bg-emerald-500 text-white flex-shrink-0">
                    <Check size={12} />
                  </div>
                  <div>
                    <span className="font-bold block uppercase tracking-wide">Transmission dispatched successfully!</span>
                    <p className="mt-0.5">
                      Thank you for submitting a proposal. Your parameters have been saved. I (Md. Nafizur Rahman) will study your site tags, speed performance, and return with a granular diagnostic plan shortly!
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
