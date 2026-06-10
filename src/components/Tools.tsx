import React, { useState, useEffect } from 'react';
import { Calculator, Search, HelpCircle, Flame, Check, AlertCircle, RefreshCw } from 'lucide-react';

export default function Tools() {
  // Tool Toggling State
  const [activeTool, setActiveTool] = useState<'roi' | 'seo'>('roi');

  // ROI Calculator State
  const [dailyBudget, setDailyBudget] = useState<number>(100);
  const [cpc, setCpc] = useState<number>(0.8);
  const [cvr, setCvr] = useState<number>(3.5); // percentage
  const [orderValue, setOrderValue] = useState<number>(120);

  // Computed ROI Outputs
  const [monthlySpend, setMonthlySpend] = useState<number>(0);
  const [monthlyClicks, setMonthlyClicks] = useState<number>(0);
  const [monthlyConversions, setMonthlyConversions] = useState<number>(0);
  const [estimatedRevenue, setEstimatedRevenue] = useState<number>(0);
  const [roas, setRoas] = useState<number>(0);
  const [roiVerdict, setRoiVerdict] = useState<{ text: string; color: string; desc: string }>({ text: '', color: '', desc: '' });

  useEffect(() => {
    const spend = dailyBudget * 30.4;
    const clicks = Math.round(spend / (cpc || 0.1));
    const conversions = Math.round((clicks * cvr) / 100);
    const revenue = conversions * orderValue;
    const computedRoas = spend > 0 ? Number((revenue / spend).toFixed(2)) : 0;

    setMonthlySpend(Math.round(spend));
    setMonthlyClicks(clicks);
    setMonthlyConversions(conversions);
    setEstimatedRevenue(revenue);
    setRoas(computedRoas);

    // Set high conversion/profitability verdicts
    if (computedRoas <= 0.8) {
      setRoiVerdict({
        text: 'Critical Drain (Loss)',
        color: 'text-red-500 bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/40',
        desc: 'Ad spend is exceeding sales. Action required: Optimize your Tailwind landing page speed to lift conversions, and test exact keyword modifiers.'
      });
    } else if (computedRoas > 0.8 && computedRoas <= 2.2) {
      setRoiVerdict({
        text: 'Break-Even Margin',
        color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-900/40',
        desc: 'You are recouping direct spend but leaving little room for inventory. Try dynamic retargeting chains or boost order value with bulk upsells.'
      });
    } else if (computedRoas > 2.2 && computedRoas <= 4.0) {
      setRoiVerdict({
        text: 'Strong Growth (Healthy)',
        color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-900/40',
        desc: 'Excellent return. Your current code handles fast loads, securing low friction ratios. Perfect stage to scale TikTok or Facebook budget.'
      });
    } else {
      setRoiVerdict({
        text: 'Elite Unicorn ROI',
        color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 border-emerald-250 dark:border-emerald-900/40',
        desc: 'Sensational profitability (4x+ ROAS). Automated pixels and optimized schemas are driving hyper-relevant traffic. Scale budgets fearlessly!'
      });
    }
  }, [dailyBudget, cpc, cvr, orderValue]);

  // SEO Analyzer State
  const [targetKeyword, setTargetKeyword] = useState<string>('Laravel developer');
  const [proposedTitle, setProposedTitle] = useState<string>('Hire Best Laravel developer in 2026 | Nafizur Rahman Solutions');
  const [seoScore, setSeoScore] = useState<number>(0);
  const [seoFeedback, setSeoFeedback] = useState<Array<{ text: string; passed: boolean }>>([]);

  useEffect(() => {
    let score = 0;
    const checks: Array<{ text: string; passed: boolean }> = [];

    // Check 1: Length (Optimal length for Google search title snippets is between 30 and 60 chars)
    const titleLength = proposedTitle.length;
    if (titleLength >= 30 && titleLength <= 60) {
      score += 30;
      checks.push({ text: `Title length is perfect: ${titleLength} characters (Optimal is 30-60)`, passed: true });
    } else if (titleLength < 30) {
      checks.push({ text: `Title is too short (${titleLength} chars). Add keywords, tags or brand qualifiers to maximize visibility.`, passed: false });
    } else {
      checks.push({ text: `Title is long (${titleLength} chars) and will cut off in Google searches. Trim below 60 chars.`, passed: false });
    }

    // Check 2: Keyword presence
    const keywordFound = proposedTitle.toLowerCase().includes(targetKeyword.toLowerCase());
    if (keywordFound) {
      score += 30;
      // Bonus: Early position check
      const keywordIdx = proposedTitle.toLowerCase().indexOf(targetKeyword.toLowerCase());
      if (keywordIdx < 15) {
        score += 15;
        checks.push({ text: `Focus keyword "${targetKeyword}" appears in the ideal early position.`, passed: true });
      } else {
        checks.push({ text: `Focus keyword found but sits deep in the title. Move it toward the front.`, passed: true });
      }
    } else {
      checks.push({ text: `Focus keyword "${targetKeyword}" not found. Add it to command search relevance!`, passed: false });
    }

    // Check 3: CTR Enhancers (numbers, year, action statements like "Best", "Guide", "Top", "Free")
    const enhancers = ['best', 'top', 'guide', '2026', 'review', 'solutions', 'free', 'tips', '%', 'hacks'];
    const foundEnhancers = enhancers.filter(word => proposedTitle.toLowerCase().includes(word));
    if (foundEnhancers.length > 0) {
      score += 25;
      checks.push({ text: `CTR Enhancers found: "${foundEnhancers.slice(0, 3).join(', ')}". Lift dynamic clicks up directly.`, passed: true });
    } else {
      checks.push({ text: `Add a power word or dynamic numbers (e.g. "Best", "2026") to stand out.`, passed: false });
    }

    setSeoScore(score);
    setSeoFeedback(checks);
  }, [targetKeyword, proposedTitle]);

  return (
    <section
      id="tools"
      className="py-24 bg-white dark:bg-[#070709] transition-colors duration-300 border-t border-zinc-150 dark:border-zinc-900/60 shadow-inner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-emerald-400 font-bold">
            Interactive Tools
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-2 tracking-tight">
            Performative Strategy Simulators
          </h2>
          <p className="mt-4 text-neutral-500 dark:text-zinc-400 text-base leading-relaxed">
            I build client tools that bring immediate logical value. Toggle my campaign calculators to blueprint conversions or audit search keywords instantly.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-xl p-1 bg-zinc-100 dark:bg-zinc-900/50 border border-zinc-200/50 dark:border-zinc-850/80 shadow-sm">
            <button
              onClick={() => setActiveTool('roi')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                activeTool === 'roi'
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-md'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-emerald-400'
              }`}
            >
              <Calculator size={14} />
              Paid Ads ROAS Calculator
            </button>
            <button
              onClick={() => setActiveTool('seo')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                activeTool === 'seo'
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-md'
                  : 'text-zinc-650 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-emerald-400'
              }`}
            >
              <Search size={14} />
              SEO title analyzer
            </button>
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* TOOL 1: PAID ADS ROI & ROAS CALCULATOR */}
          {activeTool === 'roi' && (
            <div id="calculator-roi" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch animate-in fade-in-50 duration-200">
              
              {/* Controls Column */}
              <div className="md:col-span-5 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0b0b0e] border border-zinc-200 dark:border-zinc-850/80 flex flex-col justify-between shadow-xs relative overflow-hidden">
                <div>
                  <h3 className="font-sans font-bold text-lg text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
                    <Calculator className="text-indigo-650 dark:text-emerald-400" size={20} />
                    Simulation Weights
                  </h3>

                  <div className="space-y-5">
                    {/* Input A */}
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-2">
                        <label htmlFor="input-daily-budget" className="text-neutral-500 dark:text-neutral-400">DAILY ADS BUDGET</label>
                        <span className="text-neutral-950 dark:text-white font-bold">${dailyBudget}</span>
                      </div>
                      <input
                        type="range"
                        id="input-daily-budget"
                        min="10"
                        max="1000"
                        step="10"
                        value={dailyBudget}
                        onChange={(e) => setDailyBudget(Number(e.target.value))}
                        className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-indigo-600 dark:accent-emerald-400"
                      />
                    </div>

                    {/* Input B */}
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-2">
                        <label htmlFor="input-avg-cpc" className="text-neutral-500 dark:text-neutral-400">AVG COST PER CLICK (CPC)</label>
                        <span className="text-neutral-950 dark:text-white font-bold">${cpc.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        id="input-avg-cpc"
                        min="0.1"
                        max="5.0"
                        step="0.05"
                        value={cpc}
                        onChange={(e) => setCpc(Number(e.target.value))}
                        className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-indigo-600 dark:accent-emerald-400"
                      />
                    </div>

                    {/* Input C */}
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-2">
                        <label htmlFor="input-conversion-rate" className="text-neutral-500 dark:text-neutral-400">LANDING PAGE CVR (%)</label>
                        <span className="text-neutral-950 dark:text-white font-bold">{cvr}%</span>
                      </div>
                      <input
                        type="range"
                        id="input-conversion-rate"
                        min="0.5"
                        max="15.0"
                        step="0.1"
                        value={cvr}
                        onChange={(e) => setCvr(Number(e.target.value))}
                        className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-indigo-600 dark:accent-emerald-400"
                      />
                    </div>

                    {/* Input D */}
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-2">
                        <label htmlFor="input-order-value" className="text-neutral-500 dark:text-neutral-400">AVG ORDER VALUE / LEAD ($)</label>
                        <span className="text-neutral-950 dark:text-white font-bold">${orderValue}</span>
                      </div>
                      <input
                        type="range"
                        id="input-order-value"
                        min="10"
                        max="1000"
                        step="10"
                        value={orderValue}
                        onChange={(e) => setOrderValue(Number(e.target.value))}
                        className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-indigo-600 dark:accent-emerald-400"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-neutral-250 dark:border-neutral-850">
                  <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 block leading-normal uppercase">
                    Interactive Insight
                  </span>
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs mt-1 leading-normal">
                    Drag the indicators to estimate monthly sales. Optimized React storefront core ensures low site load times, converting more visitors!
                  </p>
                </div>
              </div>

              {/* Outcomes Column */}
              <div className="md:col-span-7 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-neutral-900 dark:bg-[#0b0b0e] border border-neutral-800 dark:border-zinc-850/80 text-white relative overflow-hidden shadow-md">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-mono text-xs text-neutral-400 uppercase font-bold tracking-wider">
                      Dynamic Projections (Monthly)
                    </span>
                    <Flame className="text-emerald-400/80 animate-pulse" size={18} />
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div>
                      <span className="text-xs text-neutral-400 block font-sans">Ad Spend</span>
                      <strong className="text-2xl sm:text-3xl font-bold font-sans text-white mt-1 block">
                        ${monthlySpend.toLocaleString()}
                      </strong>
                    </div>
                    <div>
                      <span className="text-xs text-neutral-400 block font-sans">Clicks Generated</span>
                      <strong className="text-2xl sm:text-3xl font-bold font-sans text-neutral-100 mt-1 block">
                        {monthlyClicks.toLocaleString()}
                      </strong>
                    </div>
                    <div>
                      <span className="text-xs text-neutral-400 block font-sans">Conversions</span>
                      <strong className="text-2xl sm:text-3xl font-bold font-sans text-white mt-1 block">
                        {monthlyConversions.toLocaleString()}
                      </strong>
                    </div>
                    <div>
                      <span className="text-xs text-neutral-400 block font-sans">Estimated Sales</span>
                      <strong className="text-2xl sm:text-3xl font-bold font-sans text-emerald-450 mt-1 block">
                        ${estimatedRevenue.toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  {/* Main ROAS Circle badge representation */}
                  <div className="p-5 rounded-xl border border-neutral-800 dark:border-zinc-850/80 bg-neutral-950 dark:bg-[#070709] flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div>
                      <span className="text-neutral-400 text-xs">Return on Ad Spend</span>
                      <div className="text-4xl font-extrabold text-emerald-400 font-sans tracking-tight mt-0.5">
                        {roas}x <span className="text-xs font-mono text-neutral-400 font-normal">ROAS</span>
                      </div>
                    </div>
                    <div className="sm:text-right">
                      <span className="text-neutral-400 text-xs block">Operational Margin</span>
                      <span className="text-white text-base font-bold font-sans block mt-1">
                        {Math.max(0, Math.round(((estimatedRevenue - monthlySpend) / (estimatedRevenue || 1)) * 100))}% Blended Net
                      </span>
                    </div>
                  </div>
                </div>

                {/* Verdict alert block */}
                <div className={`mt-6 p-4 rounded-xl border ${roiVerdict.color} transition-all duration-350`}>
                  <div className="flex gap-2 items-start">
                    <AlertCircle className="flex-shrink-0 mt-0.5" size={16} />
                    <div>
                      <span className="font-mono text-xs font-bold block uppercase tracking-wide">
                        Campaign Status: {roiVerdict.text}
                      </span>
                      <p className="text-xs mt-1 leading-relaxed opacity-90">
                        {roiVerdict.desc}
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TOOL 2: SEO TITLE ANALYZER */}
          {activeTool === 'seo' && (
            <div id="analyzer-seo" className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0b0b0e] border border-zinc-250/60 dark:border-zinc-850/80 shadow-xs animate-in fade-in-50 duration-200">
              
              <div className="flex items-center gap-2.5 mb-6">
                <Search className="text-indigo-605 dark:text-emerald-400" size={24} />
                <h3 className="font-sans font-bold text-lg text-neutral-900 dark:text-white">
                  Real-time Google SERP Snippet Simulator
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Inputs Left */}
                <div className="md:col-span-5 space-y-4">
                  <div>
                    <label htmlFor="inp-target-keyword" className="block text-xs font-mono text-neutral-400 uppercase font-bold mb-1.5">
                      Target SEO Keyword
                    </label>
                    <input
                      type="text"
                      id="inp-target-keyword"
                      value={targetKeyword}
                      onChange={(e) => setTargetKeyword(e.target.value)}
                      placeholder="e.g. Laravel developer"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-250 dark:border-zinc-800 bg-zinc-50 dark:bg-[#070709] text-neutral-950 dark:text-zinc-100 font-sans text-sm focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="inp-proposed-title" className="block text-xs font-mono text-neutral-400 uppercase font-bold mb-1.5">
                      Proposed HTML Title tag
                    </label>
                    <textarea
                      id="inp-proposed-title"
                      rows={3}
                      value={proposedTitle}
                      onChange={(e) => setProposedTitle(e.target.value)}
                      placeholder="Enter site click title snippet"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-250 dark:border-zinc-800 bg-zinc-50 dark:bg-[#070709] text-neutral-950 dark:text-zinc-100 font-sans text-sm focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Audit & Output Right */}
                <div className="md:col-span-7 space-y-6 flex flex-col justify-between">
                  {/* Google Preview Widget mockup */}
                  <div className="p-4 rounded-xl bg-zinc-50 dark:bg-[#070709] border border-zinc-200 dark:border-zinc-900/60 shadow-xs font-sans text-left">
                    <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-550 tracking-wider font-bold block uppercase mb-2">
                      GOOGLE MOBILE Snippet Preview
                    </span>
                    <div className="space-y-1">
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 block truncate">
                        https://github.com/UtshoBoy01 &rsaquo; portfolio
                      </span>
                      {/* Truncated blue link */}
                      <span className="text-indigo-655 dark:text-blue-400 text-lg hover:underline block leading-tight font-bold cursor-pointer truncate max-w-[550px]">
                        {proposedTitle.length > 60 ? `${proposedTitle.slice(0, 58)}...` : proposedTitle}
                      </span>
                      <span className="text-xs text-zinc-600 dark:text-zinc-350 block leading-relaxed line-clamp-2 mt-1">
                        Professional portfolio showcasing custom Next.js configurations, Laravel integrations, and live high impact Tiktok/Google ad bidding trackers...
                      </span>
                    </div>
                  </div>

                  {/* Rating progress indicators */}
                  <div className="p-4 rounded-xl border border-zinc-200/60 dark:border-zinc-850/80 bg-zinc-50/50 dark:bg-zinc-900/30">
                    <div className="flex justify-between items-center mb-1.5 text-xs font-mono">
                      <span className="text-neutral-400">SEO OPTIMIZATION SCORE</span>
                      <span className={`font-bold ${seoScore >= 75 ? 'text-emerald-500' : 'text-yellow-600'}`}>
                        {seoScore}%
                      </span>
                    </div>
                    {/* Score Bar */}
                    <div className="w-full h-2 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-350 ${
                          seoScore >= 75 ? 'bg-emerald-500' : 'bg-yellow-500'
                        }`}
                        style={{ width: `${seoScore}%` }}
                      />
                    </div>

                    {/* Audits */}
                    <div className="mt-4 space-y-2">
                      {seoFeedback.map((audit, index) => (
                        <div key={index} className="flex gap-2 items-start text-xs font-sans">
                          {audit.passed ? (
                            <Check className="text-emerald-500 flex-shrink-0 mt-0.5" size={14} />
                          ) : (
                            <AlertCircle className="text-yellow-500 flex-shrink-0 mt-0.5" size={14} />
                          )}
                          <span className={audit.passed ? 'text-neutral-600 dark:text-neutral-300' : 'text-neutral-500'}>
                            {audit.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}
        </div>

      </div>
    </section>
  );
}
