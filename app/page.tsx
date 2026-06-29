"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity,
  BatteryCharging,
  Leaf,
  Cpu,
  Zap,
  TrendingDown,
  Trees,
  ArrowRight,
  ChevronRight,
  CheckCircle,
  Download,
  Clipboard,
  RefreshCw,
  Sparkles,
  Globe,
  Building,
  Check,
  Settings,
  ShieldCheck,
  BarChart3,
  Loader2,
  FileText
} from "lucide-react";

// Structure of AI Proposal Output
interface ActionStep {
  title: string;
  description: string;
  impact: string;
}

interface ProposalData {
  executiveSummary: string;
  estimatedCostSavingsPercent: number;
  estimatedCarbonReductionPercent: number;
  paybackMonths: number;
  actions30Days: ActionStep[];
  actions90Days: ActionStep[];
  recommendedTech: string[];
}

// Animated loader steps for proposal generation
const loadingMessages = [
  "Ingesting local regional utility grid parameters...",
  "Querying current real-time carbon intensity indices...",
  "Simulating lithium LFP battery charging-discharge cycle curves...",
  "Formulating optimal load-shifting thermal constraints...",
  "Synthesizing actionable 30-day corporate decarbonization strategy..."
];

export default function AetherisLandingPage() {
  // Solutions Feature Tabs State
  const [activeTab, setActiveTab] = useState<"shaving" | "arbitrage" | "microgrid" | "ledger">("shaving");

  // ROI Calculator States
  const [annualMWh, setAnnualMWh] = useState<number>(12500); // MWh/year
  const [ratePerKWh, setRatePerKWh] = useState<number>(0.15); // $/kWh
  const [gridIntensity, setGridIntensity] = useState<number>(0.45); // kg CO2 / kWh (Grid carbon intensity)

  // AI Consultant States
  const [industry, setIndustry] = useState<string>("Data Centers");
  const [energySource, setEnergySource] = useState<string>("Grid + Solar Microgrid");
  const [annualConsumption, setAnnualConsumption] = useState<string>("12500");
  const [climateGoal, setClimateGoal] = useState<string>("Accelerate Net-Zero Carbon");
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>("");
  const [proposal, setProposal] = useState<ProposalData | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [proposalError, setProposalError] = useState<string | null>(null);

  // Computed ROI Values
  const currentAnnualCost = annualMWh * 1000 * ratePerKWh;
  const currentFootprint = (annualMWh * 1000 * gridIntensity) / 1000; // Metric Tons CO2

  // Aetheris provides roughly 32% direct cost savings via smart scheduling
  const savingsMultiplier = 0.32;
  const optimizedAnnualCost = currentAnnualCost * (1 - savingsMultiplier);
  const annualSavings = currentAnnualCost - optimizedAnnualCost;

  // Aetheris decreases grid carbon footprint by 45% using predictive clean-source battery alignment
  const optimizedFootprint = currentFootprint * 0.55;
  const annualCarbonSaved = currentFootprint - optimizedFootprint;
  const treesEquivalent = Math.round(annualCarbonSaved * 16.5);

  useEffect(() => {
    if (!loading) return;
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % loadingMessages.length;
      setLoadingStep(loadingMessages[index]);
    }, 2500);
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerateProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setLoadingStep(loadingMessages[0]);
    setProposalError(null);
    setProposal(null);

    try {
      const res = await fetch("/api/proposal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          industry,
          energySource,
          annualConsumption,
          climateGoal,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to construct enterprise carbon roadmap. Please check parameters and retry.");
      }

      const data = await res.json();
      setProposal(data);
    } catch (err: any) {
      setProposalError(err.message || "An unexpected system error occurred while generating your report.");
    } finally {
      setLoading(false);
    }
  };

  const copyProposalToClipboard = () => {
    if (!proposal) return;
    const text = `
AETHERIS CUSTOM ENERGY DECARBONIZATION STRATEGY
==============================================
Industry: ${industry}
Primary Objective: ${climateGoal}
Estimated Cost Savings: ${proposal.estimatedCostSavingsPercent}% annually
Estimated Carbon Reduction: ${proposal.estimatedCarbonReductionPercent}% annually
Project ROI Payback: ${proposal.paybackMonths} months

EXECUTIVE SUMMARY
-----------------
${proposal.executiveSummary}

IMMEDIATE ACTION PLAN (30 DAYS)
-------------------------------
${proposal.actions30Days.map((a, i) => `${i + 1}. ${a.title} [Impact: ${a.impact}]\n   ${a.description}`).join("\n\n")}

MID-TERM ROADMAP (90 DAYS)
---------------------------
${proposal.actions90Days.map((a, i) => `${i + 1}. ${a.title} [Impact: ${a.impact}]\n   ${a.description}`).join("\n\n")}

RECOMMENDED TECH STACK & HARDWARE
---------------------------------
${proposal.recommendedTech.map(t => `- ${t}`).join("\n")}
    `;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  // Scroll handler helper
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen selection:bg-brand-gold/25 text-[#E2E8F0] bg-brand-bg flex flex-col antialiased">
      {/* Dynamic Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-brand-bg/80 border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-brand-gold to-brand-bronze flex items-center justify-center text-black font-bold text-lg shadow-sm">
              A
            </div>
            <span className="font-display font-semibold text-xl tracking-tight text-white uppercase">
              Aetheris<span className="text-brand-gold">.</span>
            </span>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center space-x-10 text-sm font-medium tracking-wide text-gray-400">
            <button onClick={() => scrollToId("solutions")} className="hover:text-white transition-colors cursor-pointer py-1">
              SOLUTIONS
            </button>
            <button onClick={() => scrollToId("calculator")} className="hover:text-white transition-colors cursor-pointer py-1">
              ROI CALCULATOR
            </button>
            <button onClick={() => scrollToId("consultation")} className="hover:text-white transition-colors cursor-pointer py-1">
              AI STRATEGY
            </button>
            <button onClick={() => scrollToId("hardware")} className="hover:text-white transition-colors cursor-pointer py-1">
              HARDWARE
            </button>
          </nav>

          {/* Action CTA Header */}
          <button
            onClick={() => scrollToId("consultation")}
            className="px-6 py-2.5 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-brand-gold transition-colors duration-200 active:scale-95 cursor-pointer flex items-center space-x-2 min-h-[44px]"
            id="header-cta"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-bronze animate-pulse" />
            <span>AI Consultation</span>
          </button>
        </div>
      </header>

      {/* Main Content Containers */}
      <main className="flex-grow">
        
        {/* HERO SECTION */}
        <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Info */}
            <div className="lg:col-span-7 flex flex-col space-y-8 z-10">
              {/* Product Badge */}
              <div className="inline-flex items-center space-x-2 bg-white/5 text-xs font-semibold px-3 py-1.5 rounded-full border border-white/10 max-w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-ping" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Aetheris Platform v2.4 Live</span>
              </div>

              {/* Bold Headline */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.1] text-white tracking-tight">
                Orchestrating <span className="italic font-serif text-brand-gold">enterprise energy</span> through <span className="font-medium">autonomous precision</span>.
              </h1>

              {/* Subheading */}
              <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
                Integrating building management systems, local energy storage, and smart microgrids. Aetheris continuously forecasts load curves to wipe out peak demand charges, lower utilities spend, and automate carbon intelligence.
              </p>

              {/* Primary / Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3.5 sm:space-y-0 sm:space-x-4 pt-4">
                <button
                  onClick={() => scrollToId("consultation")}
                  className="flex items-center justify-center space-x-2 bg-white hover:bg-brand-gold text-black font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-full transition-all duration-200 active:scale-98 cursor-pointer min-h-[48px]"
                  id="hero-primary-cta"
                >
                  <span>Build Custom Strategy</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </button>
                <button
                  onClick={() => scrollToId("calculator")}
                  className="flex items-center justify-center space-x-2 border border-white/20 hover:border-brand-gold text-white hover:text-brand-gold transition-all duration-200 px-8 py-4 rounded-full active:scale-98 cursor-pointer text-xs font-bold uppercase tracking-widest min-h-[48px]"
                  id="hero-secondary-cta"
                >
                  <TrendingDown className="w-4 h-4 text-brand-gold" />
                  <span>Calculate Savings</span>
                </button>
              </div>

              {/* High-Contrast Fast Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5">
                <div>
                  <div className="text-3xl font-light text-white">45%</div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">CO2 Reduction</div>
                </div>
                <div>
                  <div className="text-3xl font-light text-white">32%</div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Average Savings</div>
                </div>
                <div>
                  <div className="text-3xl font-light text-white">&lt;18mo</div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Average Payback</div>
                </div>
              </div>
            </div>

            {/* Hero Right Interactive SVG Microgrid Simulation */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="w-full max-w-md aspect-[4/5] bg-brand-card border border-white/5 rounded-2xl p-8 shadow-2xl relative flex flex-col justify-between overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-gold/10 via-transparent to-transparent opacity-30 pointer-events-none"></div>
                
                <div className="flex items-center justify-between border-b border-white/5 pb-4 z-10">
                  <div className="flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-brand-gold animate-pulse" />
                    <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold">
                      SMART MICROGRID SIMULATOR
                    </span>
                  </div>
                  <div className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono font-bold text-brand-gold">
                    NODE LIVE
                  </div>
                </div>

                {/* Simulated Isometric Grid Visualization */}
                <div className="flex-grow py-6 flex items-center justify-center relative z-10">
                  <svg viewBox="0 0 400 300" className="w-full h-full max-h-[220px]">
                    {/* Grid wires representation */}
                    <path d="M 50 150 Q 150 50 200 150 T 350 150" fill="none" stroke="#22252a" strokeWidth="4" />
                    <path d="M 50 150 Q 150 50 200 150 T 350 150" fill="none" stroke="#D4AF37" strokeWidth="4" strokeDasharray="15 350" className="animate-[dash_8s_linear_infinite]" />

                    {/* Industrial Facility */}
                    <g transform="translate(160, 100)">
                      <rect x="0" y="30" width="80" height="60" rx="6" fill="#17191d" stroke="#333" strokeWidth="1" />
                      <polygon points="10,30 40,10 70,30" fill="#22252a" stroke="#333" strokeWidth="1" />
                      {/* Windows */}
                      <rect x="15" y="45" width="12" height="12" rx="2" fill="#D4AF37" opacity="0.8" className="animate-pulse" />
                      <rect x="53" y="45" width="12" height="12" rx="2" fill="#D4AF37" opacity="0.8" className="animate-pulse" />
                      <rect x="34" y="65" width="12" height="12" rx="2" fill="#8A6D3B" />
                    </g>

                    {/* Solar arrays */}
                    <g transform="translate(50, 160)">
                      <rect x="0" y="0" width="50" height="30" rx="3" fill="#17191d" transform="skewX(-15)" stroke="#333" />
                      <line x1="12" y1="0" x2="12" y2="30" stroke="#333" strokeWidth="1" transform="skewX(-15)" />
                      <line x1="25" y1="0" x2="25" y2="30" stroke="#333" strokeWidth="1" transform="skewX(-15)" />
                      <line x1="38" y1="0" x2="38" y2="30" stroke="#333" strokeWidth="1" transform="skewX(-15)" />
                      <line x1="0" y1="15" x2="50" y2="15" stroke="#333" strokeWidth="1" transform="skewX(-15)" />
                      {/* Energy Rays */}
                      <circle cx="25" cy="5" r="2" fill="#D4AF37" className="animate-ping" />
                    </g>

                    {/* Energy Battery Storage */}
                    <g transform="translate(290, 150)">
                      <rect x="0" y="10" width="45" height="55" rx="4" fill="#17191d" stroke="#333" />
                      <rect x="15" y="5" width="15" height="5" fill="#333" />
                      {/* Battery charge level lines */}
                      <rect x="5" y="48" width="35" height="10" rx="1.5" fill="#D4AF37" />
                      <rect x="5" y="34" width="35" height="10" rx="1.5" fill="#D4AF37" className="animate-pulse" />
                      <rect x="5" y="20" width="35" height="10" rx="1.5" fill="#8A6D3B" opacity="0.3" />
                    </g>

                    {/* Power Lines labels */}
                    <text x="75" y="145" fill="#666" fontSize="10" fontFamily="monospace" fontWeight="bold">SOLAR</text>
                    <text x="180" y="210" fill="#fff" fontSize="11" fontFamily="monospace" fontWeight="bold">HQ NODE</text>
                    <text x="290" y="135" fill="#666" fontSize="10" fontFamily="monospace" fontWeight="bold">BATTERY</text>
                  </svg>
                </div>

                {/* Live simulation readout cards */}
                <div className="grid grid-cols-2 gap-3.5 pt-4 border-t border-white/5 z-10">
                  <div className="bg-[#0A0A0C]/60 p-2.5 rounded-lg border border-white/5">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500 block">Peak Shaving Status</span>
                    <span className="text-xs font-semibold text-brand-gold flex items-center space-x-1 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mr-1 animate-pulse" />
                      Active Offloading
                    </span>
                  </div>
                  <div className="bg-[#0A0A0C]/60 p-2.5 rounded-lg border border-white/5">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500 block">Grid Deflection</span>
                    <span className="text-xs font-semibold text-white block mt-0.5">74.2 kW (Saved)</span>
                  </div>
                </div>
              </div>

              {/* Decorative Blur Backing */}
              <div className="absolute -inset-10 bg-brand-gold/5 blur-3xl rounded-full -z-10" />
            </div>

          </div>
        </section>

        {/* SOLUTIONS FOCUS SECTOR */}
        <section id="solutions" className="py-24 bg-brand-bg border-y border-white/5 px-6">
          <div className="max-w-7xl mx-auto">
            
            {/* Section Head */}
            <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">01. The Core Platform</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                Complete dynamic energy orchestration
              </h2>
              <p className="text-gray-400">
                Aetheris delivers modular software agents coupled with intelligent microgrid controllers to automate every layer of your industrial power grid profile.
              </p>
            </div>

            {/* Interactive Solutions Tab Interface */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Left Selector List */}
              <div className="lg:col-span-5 flex flex-col space-y-4">
                <button
                  onClick={() => setActiveTab("shaving")}
                  className={`text-left p-6 rounded-2xl border transition-all duration-200 group cursor-pointer ${
                    activeTab === "shaving"
                      ? "bg-brand-card border-white/10 shadow-lg"
                      : "border-transparent hover:bg-white/2"
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-xl transition-all ${
                      activeTab === "shaving" ? "bg-white text-black" : "bg-white/5 text-gray-400 group-hover:bg-white/10"
                    }`}>
                      <TrendingDown className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className={`font-semibold text-base transition-colors ${
                        activeTab === "shaving" ? "text-white" : "text-gray-300 group-hover:text-brand-gold"
                      }`}>
                        Predictive Peak Shaving
                      </h3>
                      <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                        Forecast site peaks up to 48 hours out. Deploy stored battery capacity to eliminate extreme demand pricing spikes.
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setActiveTab("arbitrage")}
                  className={`text-left p-6 rounded-2xl border transition-all duration-200 group cursor-pointer ${
                    activeTab === "arbitrage"
                      ? "bg-brand-card border-white/10 shadow-lg"
                      : "border-transparent hover:bg-white/2"
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-xl transition-all ${
                      activeTab === "arbitrage" ? "bg-white text-black" : "bg-white/5 text-gray-400 group-hover:bg-white/10"
                    }`}>
                      <Zap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className={`font-semibold text-base transition-colors ${
                        activeTab === "arbitrage" ? "text-white" : "text-gray-300 group-hover:text-brand-gold"
                      }`}>
                        Grid Arbitrage
                      </h3>
                      <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                        Buy, store, and consume energy during lower-priced overnight windows. Sell excess solar power to the grid at high peak utility value.
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setActiveTab("microgrid")}
                  className={`text-left p-6 rounded-2xl border transition-all duration-200 group cursor-pointer ${
                    activeTab === "microgrid"
                      ? "bg-brand-card border-white/10 shadow-lg"
                      : "border-transparent hover:bg-white/2"
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-xl transition-all ${
                      activeTab === "microgrid" ? "bg-white text-black" : "bg-white/5 text-gray-400 group-hover:bg-white/10"
                    }`}>
                      <BatteryCharging className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className={`font-semibold text-base transition-colors ${
                        activeTab === "microgrid" ? "text-white" : "text-gray-300 group-hover:text-brand-gold"
                      }`}>
                        Microgrid Orchestration
                      </h3>
                      <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                        Synthesize local clean generation (solar, wind) and high-density battery storage for extreme commercial autonomy.
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setActiveTab("ledger")}
                  className={`text-left p-6 rounded-2xl border transition-all duration-200 group cursor-pointer ${
                    activeTab === "ledger"
                      ? "bg-brand-card border-white/10 shadow-lg"
                      : "border-transparent hover:bg-white/2"
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-xl transition-all ${
                      activeTab === "ledger" ? "bg-white text-black" : "bg-white/5 text-gray-400 group-hover:bg-white/10"
                    }`}>
                      <BarChart3 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className={`font-semibold text-base transition-colors ${
                        activeTab === "ledger" ? "text-white" : "text-gray-300 group-hover:text-brand-gold"
                      }`}>
                        Scope 1-3 Carbon Ledger
                      </h3>
                      <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                        Collect precise carbon index feeds. Keep granular audits for regulatory filing and green capital requirements.
                      </p>
                    </div>
                  </div>
                </button>
              </div>

              {/* Right dynamic visual readout display */}
              <div className="lg:col-span-7 bg-brand-card border border-white/5 rounded-2xl p-8 shadow-2xl flex flex-col justify-between h-full min-h-[460px]">
                <AnimatePresence mode="wait">
                  {activeTab === "shaving" && (
                    <motion.div
                      key="shaving"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col space-y-6 h-full justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3 text-brand-gold">
                          <TrendingDown className="w-5 h-5" />
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest">Predictive Peak Shaving Mode</span>
                        </div>
                        <h4 className="font-display font-light text-2xl sm:text-3xl text-white">Defeating demand charges before they hit.</h4>
                        <p className="text-gray-400 leading-relaxed text-sm">
                          Grid utilities assess massive premiums during monthly &quot;Peak Minutes&quot;. Aetheris artificial intelligence models evaluate weather systems, historic demand, production schedules, and spot pricing. By deploying battery cells during target peaks, we flatline your demand curve completely.
                        </p>
                      </div>

                      {/* Interactive Visual Stats */}
                      <div className="bg-brand-bg/50 rounded-xl p-6 border border-white/5 space-y-4">
                        <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest">
                          <span>MONTHLY DEMAND POWER SPECTRUM</span>
                          <span className="text-brand-gold">PEAK MINIMIZED (35%)</span>
                        </div>
                        <div className="relative h-20 bg-brand-bg/80 rounded-lg overflow-hidden flex items-end">
                          {/* Simulated Chart Bars */}
                          <div className="w-[10%] h-[30%] bg-white/5 rounded-t mx-0.5" />
                          <div className="w-[10%] h-[42%] bg-white/5 rounded-t mx-0.5" />
                          <div className="w-[10%] h-[55%] bg-white/5 rounded-t mx-0.5" />
                          <div className="w-[10%] h-[82%] bg-white/5 rounded-t mx-0.5" />
                          {/* Peak block */}
                          <div className="w-[15%] h-[95%] bg-white/10 rounded-t mx-0.5 relative group">
                            <div className="absolute bottom-0 left-0 right-0 h-[65%] bg-brand-gold rounded-t flex items-center justify-center text-[9px] text-black font-mono font-bold">SHAVED</div>
                          </div>
                          <div className="w-[10%] h-[45%] bg-white/5 rounded-t mx-0.5" />
                          <div className="w-[10%] h-[35%] bg-white/5 rounded-t mx-0.5" />
                          <div className="w-[10%] h-[20%] bg-white/5 rounded-t mx-0.5" />
                          <div className="w-[10%] h-[50%] bg-white/5 rounded-t mx-0.5" />
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-gray-400">Peak Load Baseline: <strong className="text-white">420 kW</strong></span>
                          <span className="text-brand-gold">Aetheris Peak Managed: <strong className="font-bold">273 kW</strong></span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "arbitrage" && (
                    <motion.div
                      key="arbitrage"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col space-y-6 h-full justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3 text-brand-gold">
                          <Zap className="w-5 h-5" />
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest">Dynamic Grid Arbitrage</span>
                        </div>
                        <h4 className="font-display font-light text-2xl sm:text-3xl text-white">Buying cheap. Selling premium. Always optimized.</h4>
                        <p className="text-gray-400 leading-relaxed text-sm">
                          Spot pricing on utility grids is highly volatile. Aetheris exploits daily time-of-use tariff spreads. By automatically charging your high-density LFP storage during clean overnight hours (when rates are pennies) and discharging or exporting power back to the public grid during high-demand afternoon sprints, your utility meter physically reverses.
                        </p>
                      </div>

                      {/* Interactive Visual Stats */}
                      <div className="bg-brand-bg/50 rounded-xl p-6 border border-white/5 space-y-3">
                        <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest">
                          <span>DYNAMIC PRICING CHRONOLOGY</span>
                          <span className="text-brand-gold">REVENUE SECURED</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="border border-white/5 p-3 rounded-xl bg-brand-bg/80">
                            <span className="text-[10px] text-gray-500 font-mono block">CHARGING CYCLE</span>
                            <span className="text-sm font-bold text-white block mt-1">02:00 AM - 05:00 AM</span>
                            <span className="text-xs font-semibold text-gray-400 block">Rate: $0.041 / kWh</span>
                          </div>
                          <div className="border border-brand-gold/20 p-3 rounded-xl bg-brand-gold/5">
                            <span className="text-[10px] text-brand-gold font-mono block">DISCHARGE ARBITRAGE</span>
                            <span className="text-sm font-bold text-white block mt-1">02:00 PM - 05:00 PM</span>
                            <span className="text-xs font-semibold text-brand-gold block">Rate: $0.342 / kWh</span>
                          </div>
                        </div>
                        <div className="text-center text-xs text-gray-400 pt-1">
                          Net Spread Optimization Yield: <strong className="text-white">+8.3x Spot Value</strong>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "microgrid" && (
                    <motion.div
                      key="microgrid"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col space-y-6 h-full justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3 text-brand-gold">
                          <BatteryCharging className="w-5 h-5" />
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest">Microgrid Orchestration Engine</span>
                        </div>
                        <h4 className="font-display font-light text-2xl sm:text-3xl text-white">Total localized generation autonomy.</h4>
                        <p className="text-gray-400 leading-relaxed text-sm">
                          Maximize localized renewable capitalization. Aetheris synthesizes solar panels, gas generators, wind arrays, and modern industrial batteries. We make real-time decisions on when to pull from solar, when to store, when to feed grid lines, and when to run completely islanded—securing infinite emergency backup.
                        </p>
                      </div>

                      <div className="bg-brand-bg/50 rounded-xl p-5 border border-white/5 space-y-3">
                        <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest">
                          <span>MICROGRID DISPATCH FLOW</span>
                          <span className="text-brand-gold">82% ISLAND CAPABLE</span>
                        </div>
                        <div className="flex items-center justify-around py-2">
                          <div className="text-center">
                            <div className="text-lg font-bold text-brand-gold">42%</div>
                            <div className="text-[9px] uppercase font-mono text-gray-500">Direct Solar</div>
                          </div>
                          <div className="w-6 h-px bg-white/5" />
                          <div className="text-center">
                            <div className="text-lg font-bold text-brand-gold">38%</div>
                            <div className="text-[9px] uppercase font-mono text-gray-500">Stored LFP</div>
                          </div>
                          <div className="w-6 h-px bg-white/5" />
                          <div className="text-center">
                            <div className="text-lg font-bold text-gray-500">20%</div>
                            <div className="text-[9px] uppercase font-mono text-gray-500">Utility Grid</div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "ledger" && (
                    <motion.div
                      key="ledger"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col space-y-6 h-full justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3 text-brand-gold">
                          <BarChart3 className="w-5 h-5" />
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest">Granular Scope 1, 2, 3 Ledger</span>
                        </div>
                        <h4 className="font-display font-light text-2xl sm:text-3xl text-white">Audit-ready carbon reporting.</h4>
                        <p className="text-gray-400 leading-relaxed text-sm">
                          Carbon reporting is no longer secondary—it is central to your corporate compliance. Aetheris provides localized telemetry capturing Scope 1 (direct HVAC/generation), Scope 2 (grid utility mix), and Scope 3 (upstream/supply chain estimates) parameters. Instantly export CSVs matching SEC, CSRD, and local carbon limit legislation.
                        </p>
                      </div>

                      <div className="bg-brand-bg/50 rounded-xl p-6 border border-white/5 space-y-4">
                        <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest">
                          <span>EMISSIONS SCORECARD</span>
                          <span className="text-brand-gold">COMPLIANT</span>
                        </div>
                        <div className="space-y-2.5">
                          <div>
                            <div className="flex justify-between text-xs text-gray-400 mb-1">
                              <span>Scope 1 (Facility Direct)</span>
                              <span className="font-semibold text-white">45 MT (Carbon Neutral Offset)</span>
                            </div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-brand-gold h-full w-[15%]" />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-xs text-gray-400 mb-1">
                              <span>Scope 2 (Power Grid Import)</span>
                              <span className="font-semibold text-white">120 MT (-48% Optimised)</span>
                            </div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-brand-gold h-full w-[45%]" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Platform Spec Quick Badge */}
                <div className="flex items-center space-x-2 text-xs text-gray-500 font-mono mt-6 pt-4 border-t border-white/5">
                  <Activity className="w-3.5 h-3.5 text-brand-gold" />
                  <span>Real-time dispatch latency: &lt;140ms</span>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* REAL-TIME ROI UTILITY CALCULATOR */}
        <section id="calculator" className="py-24 bg-brand-bg px-6">
          <div className="max-w-7xl mx-auto">
            
            {/* Header section */}
            <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">02. Savings Telemetry</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                Simulate your financial &amp; ecological footprint
              </h2>
              <p className="text-gray-400">
                Adjust the sliders below to model your commercial facility. See how Aetheris optimizes energy spends and carbon footprints simultaneously.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              
              {/* Sliders panel */}
              <div className="lg:col-span-6 bg-brand-card border border-white/5 rounded-2xl p-8 shadow-2xl flex flex-col space-y-8 justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-6">
                    Facility Utility Settings
                  </h3>

                  {/* Slider 1: Annual Consumption */}
                  <div className="space-y-3.5 mb-8">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-300">Annual Energy consumption</span>
                      <span className="font-mono font-bold text-brand-gold text-base">{annualMWh.toLocaleString()} MWh</span>
                    </div>
                    <input
                      type="range"
                      min="500"
                      max="50000"
                      step="500"
                      value={annualMWh}
                      onChange={(e) => setAnnualMWh(Number(e.target.value))}
                      className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-gold"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>500 MWh</span>
                      <span>25,000 MWh</span>
                      <span>50,000 MWh</span>
                    </div>
                  </div>

                  {/* Slider 2: Rate per kWh */}
                  <div className="space-y-3.5 mb-8">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-300">Average utility tariff rate</span>
                      <span className="font-mono font-bold text-brand-gold text-base">${ratePerKWh.toFixed(2)} / kWh</span>
                    </div>
                    <input
                      type="range"
                      min="0.08"
                      max="0.40"
                      step="0.01"
                      value={ratePerKWh}
                      onChange={(e) => setRatePerKWh(Number(e.target.value))}
                      className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-gold"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>$0.08</span>
                      <span>$0.24</span>
                      <span>$0.40</span>
                    </div>
                  </div>

                  {/* Slider 3: Grid Carbon Intensity */}
                  <div className="space-y-3.5">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-300">Power Grid Carbon Intensity</span>
                      <span className="font-mono font-bold text-brand-gold text-base">{gridIntensity.toFixed(2)} kg CO2/kWh</span>
                    </div>
                    <input
                      type="range"
                      min="0.10"
                      max="0.90"
                      step="0.05"
                      value={gridIntensity}
                      onChange={(e) => setGridIntensity(Number(e.target.value))}
                      className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-gold"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>0.10 (Hydro/Nuclear)</span>
                      <span>0.50 (Mixed)</span>
                      <span>0.90 (High Coal)</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 text-[11px] text-gray-500">
                  Calculations derived from median EPA eGRID profiles and commercial tariff multipliers.
                </div>
              </div>

              {/* Dynamic Readouts & Custom Chart */}
              <div className="lg:col-span-6 bg-brand-card border border-white/5 rounded-2xl p-8 text-white shadow-2xl flex flex-col justify-between">
                
                {/* Stats Readout Header */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-200 mb-6">
                    Aetheris Projected Annual Performance
                  </h3>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                    {/* Cost savings card */}
                    <div className="bg-[#0A0A0C]/50 p-5 rounded-xl border border-white/5">
                      <div className="flex items-center space-x-2 text-brand-gold">
                        <TrendingDown className="w-4 h-4" />
                        <span className="text-[10px] uppercase font-mono tracking-widest font-bold">Annual Spend Savings</span>
                      </div>
                      <div className="text-2xl sm:text-3xl font-display font-light mt-2 text-brand-gold">
                        ${Math.round(annualSavings).toLocaleString()}
                      </div>
                      <span className="text-xs text-gray-400 block mt-1">32% utility reduction</span>
                    </div>

                    {/* CO2 offset card */}
                    <div className="bg-[#0A0A0C]/50 p-5 rounded-xl border border-white/5">
                      <div className="flex items-center space-x-2 text-brand-gold">
                        <Leaf className="w-4 h-4" />
                        <span className="text-[10px] uppercase font-mono tracking-widest font-bold">Carbon Offset</span>
                      </div>
                      <div className="text-2xl sm:text-3xl font-display font-light mt-2 text-brand-gold">
                        {Math.round(annualCarbonSaved).toLocaleString()} MT
                      </div>
                      <span className="text-xs text-gray-400 block mt-1">45% carbon deflection</span>
                    </div>
                  </div>

                  {/* Ecological visual equivalent */}
                  <div className="flex items-center space-x-4 bg-white/5 p-4 rounded-xl border border-white/5 mb-8">
                    <div className="p-2.5 rounded-lg bg-white/5 text-brand-gold">
                      <Trees className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-300">
                        Equivalent to growing {treesEquivalent.toLocaleString()} tree seedlings for 10 years
                      </div>
                      <div className="text-xs text-gray-500">EPA environmental equivalent calculator.</div>
                    </div>
                  </div>
                </div>

                {/* SVG Live Comparison Chart */}
                <div className="space-y-4">
                  <span className="text-[10px] font-mono text-gray-500 block uppercase font-bold tracking-widest">Baseline comparison chart</span>
                  <div className="bg-[#0A0A0C] rounded-xl p-5 border border-white/5">
                    <svg viewBox="0 0 400 120" className="w-full">
                      {/* Current Spending Bar */}
                      <text x="10" y="20" fill="#666" fontSize="10" fontWeight="bold" fontFamily="monospace" letterSpacing="1">CURRENT UTIL BUDGET</text>
                      <rect x="10" y="28" width="300" height="12" rx="2" fill="#22252a" />
                      <text x="320" y="38" fill="#aaa" fontSize="11" fontFamily="monospace" fontWeight="bold">
                        ${Math.round(currentAnnualCost / 1000).toLocaleString()}k
                      </text>

                      {/* Optimized Spending Bar */}
                      <text x="10" y="65" fill="#D4AF37" fontSize="10" fontWeight="bold" fontFamily="monospace" letterSpacing="1">AETHERIS ACTIVE GRID</text>
                      <rect x="10" y="73" width={Math.max(40, Math.round(300 * 0.68))} height="12" rx="2" fill="#D4AF37" />
                      <text x={Math.max(50, Math.round(300 * 0.68)) + 20} y="83" fill="#D4AF37" fontSize="11" fontFamily="monospace" fontWeight="bold">
                        ${Math.round(optimizedAnnualCost / 1000).toLocaleString()}k
                      </text>

                      {/* Savings indicator */}
                      <line x1={Math.round(300 * 0.68) + 10} y1="40" x2={Math.round(300 * 0.68) + 10} y2="73" stroke="#D4AF37" strokeWidth="1" strokeDasharray="2 2" />
                    </svg>
                  </div>
                  <div className="flex justify-between text-[11px] text-gray-500 font-mono pt-1">
                    <span>Target Grid Deflection: -140 kW (Active Peak)</span>
                    <span className="text-brand-gold font-bold">Payback Period: ~14.2 months</span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* INTERACTIVE AI PROPOSAL & SMART ROADMAP BUILDER */}
        <section id="consultation" className="py-24 bg-brand-bg border-y border-white/5 px-6">
          <div className="max-w-7xl mx-auto">
            
            {/* Sector Header */}
            <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">03. Interactive Consultation</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                Synthesize your board-ready carbon strategy
              </h2>
              <p className="text-gray-400">
                Aetheris integrates a server-side intelligence framework. Provide your facility parameters below, and the AI will build a personalized 30/90-day smart grid deployment proposal instantly.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Form Input Block */}
              <div className="lg:col-span-5 bg-brand-card border border-white/5 rounded-2xl p-8 shadow-2xl">
                <div className="flex items-center space-x-3 text-white mb-6 pb-4 border-b border-white/5">
                  <Sparkles className="w-5 h-5 text-brand-gold" />
                  <span className="font-display font-semibold text-base">Carbon Optimization Architect</span>
                </div>

                <form onSubmit={handleGenerateProposal} className="space-y-6">
                  {/* Industry Segment */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">
                      Industry Sector
                    </label>
                    <select
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="w-full bg-brand-bg border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 focus:border-brand-gold transition-all cursor-pointer min-h-[44px]"
                    >
                      <option value="Data Centers">Data Centers & Cloud Infra</option>
                      <option value="Advanced Manufacturing">Heavy Advanced Manufacturing</option>
                      <option value="Biotech & Healthcare">Biotech, Labs & Healthcare Facilities</option>
                      <option value="Corporate Real Estate">High-Rise Corporate Real Estate</option>
                      <option value="Logistics & Cold Storage">Logistics & Refrigerated Storage</option>
                    </select>
                  </div>

                  {/* Current Energy Source Mix */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">
                      Primary Power Grid Mix
                    </label>
                    <select
                      value={energySource}
                      onChange={(e) => setEnergySource(e.target.value)}
                      className="w-full bg-brand-bg border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 focus:border-brand-gold transition-all cursor-pointer min-h-[44px]"
                    >
                      <option value="Grid-Only">Grid-Only Connection (Standard utilities)</option>
                      <option value="Grid + Solar Microgrid">Grid + Existing Solar Panels</option>
                      <option value="Grid + Solar + Gas Generator Backup">Grid + Solar + Gas Generator Backup</option>
                      <option value="Mixed Clean Wind + Hydro">Mixed Clean Power (Wind/Hydro purchase)</option>
                    </select>
                  </div>

                  {/* Annual Consumption */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">
                      Approximate Annual Load (MWh)
                    </label>
                    <div className="relative">
                      <Building className="absolute left-4 top-3.5 w-4 h-4 text-gray-500" />
                      <input
                        type="text"
                        value={annualConsumption}
                        onChange={(e) => setAnnualConsumption(e.target.value)}
                        placeholder="e.g. 12500"
                        className="w-full bg-brand-bg border border-white/10 rounded-xl pl-11 pr-14 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 focus:border-brand-gold transition-all min-h-[44px]"
                      />
                      <span className="absolute right-4 top-3.5 text-xs font-bold text-gray-500 font-mono">MWh</span>
                    </div>
                  </div>

                  {/* Strategic objective */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">
                      Primary Operational Objective
                    </label>
                    <select
                      value={climateGoal}
                      onChange={(e) => setClimateGoal(e.target.value)}
                      className="w-full bg-brand-bg border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 focus:border-brand-gold transition-all cursor-pointer min-h-[44px]"
                    >
                      <option value="Accelerate Net-Zero Carbon">Accelerate SEC & Net-Zero Carbon Targets</option>
                      <option value="Minimize Peak Demand Charges">Flatline Utility Peak Demand Charges</option>
                      <option value="Secure Backup Resiliency">Enhance Grid Resiliency & Island Failover</option>
                      <option value="Optimize Capital Payback">Maximize Direct Utility Cost Reductions</option>
                    </select>
                  </div>

                  {/* Submit Consultation button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center space-x-2 bg-white text-black font-bold uppercase tracking-widest text-xs py-4 rounded-full hover:bg-brand-gold transition-all duration-200 disabled:opacity-50 active:scale-98 cursor-pointer min-h-[48px]"
                    id="submit-proposal-btn"
                  >
                    {loading ? (
                      <Loader2 className="w-5 h-5 animate-spin text-brand-bronze" />
                    ) : (
                      <Sparkles className="w-5 h-5 text-brand-bronze" />
                    )}
                    <span>{loading ? "Simulating Orchestration..." : "Synthesize Board Proposal"}</span>
                  </button>
                </form>
              </div>

              {/* Dynamic Strategy Output Display */}
              <div className="lg:col-span-7 bg-brand-card border border-white/5 rounded-2xl p-8 shadow-2xl min-h-[500px] flex flex-col justify-center relative overflow-hidden">
                
                {/* Visual grid watermark background */}
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:16px_16px] -z-10" />

                <AnimatePresence mode="wait">
                  {loading && (
                    <motion.div
                      key="loading-proposal"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center space-y-6 text-center py-16"
                    >
                      <div className="relative">
                        <Loader2 className="w-12 h-12 text-brand-gold animate-spin" />
                        <Sparkles className="w-6 h-6 text-white absolute -top-1 -right-1 animate-pulse" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-display font-light text-lg text-white">Compiling Custom Grid Simulation</h4>
                        <p className="text-gray-400 text-sm max-w-md leading-relaxed">
                          {loadingStep || "Orchestrating hardware requirements..."}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {!loading && !proposal && !proposalError && (
                    <motion.div
                      key="empty-proposal"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center text-center py-16 space-y-4"
                    >
                      <div className="w-16 h-16 rounded-2xl bg-white/5 text-brand-gold border border-white/5 flex items-center justify-center shadow-inner">
                        <FileText className="w-8 h-8" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-display font-light text-lg text-white">Strategy Report Empty</h4>
                        <p className="text-gray-400 text-sm max-w-sm">
                          Configure your industrial facility profile on the left and click &quot;Synthesize Board Proposal&quot; to trigger the intelligence model.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {proposalError && (
                    <motion.div
                      key="error-proposal"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-red-950/20 border border-red-500/10 rounded-xl p-6 text-center space-y-4 flex flex-col items-center py-12"
                    >
                      <div className="w-12 h-12 rounded-full bg-red-900/30 text-red-400 flex items-center justify-center">
                        <Activity className="w-6 h-6" />
                      </div>
                      <div className="space-y-1.5">
                        <h4 className="font-semibold text-white text-lg">Proposal Generation Overload</h4>
                        <p className="text-sm text-red-200/80 max-w-sm">{proposalError}</p>
                      </div>
                      <button
                        onClick={handleGenerateProposal}
                        className="bg-white text-black text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-full hover:bg-brand-gold transition-all active:scale-95 cursor-pointer min-h-[44px]"
                      >
                        Re-attempt Synthesis
                      </button>
                    </motion.div>
                  )}

                  {proposal && !loading && (
                    <motion.div
                      key="proposal-complete"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-8"
                    >
                      {/* Proposal Header with Quick Metrics */}
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/5 pb-5 gap-4">
                        <div>
                          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-brand-gold">
                            Custom Strategy Report
                          </span>
                          <h3 className="font-display font-light text-2xl text-white mt-1">
                            Aetheris Decarbonization Plan
                          </h3>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={copyProposalToClipboard}
                            className="flex items-center space-x-1.5 border border-white/10 hover:border-brand-gold bg-brand-bg hover:bg-white/5 text-gray-300 hover:text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-all active:scale-95 cursor-pointer min-h-[44px]"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-brand-gold" /> : <Clipboard className="w-3.5 h-3.5" />}
                            <span>{copied ? "Copied!" : "Copy Report"}</span>
                          </button>
                        </div>
                      </div>

                      {/* Strategic KPIs Grid */}
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-[#0A0A0C]/50 border border-white/5 p-4 rounded-xl text-center">
                          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500">EST. SAVINGS</div>
                          <div className="text-xl sm:text-2xl font-bold text-brand-gold mt-1">
                            {proposal.estimatedCostSavingsPercent}%
                          </div>
                        </div>
                        <div className="bg-[#0A0A0C]/50 border border-white/5 p-4 rounded-xl text-center">
                          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500">CARBON OFF</div>
                          <div className="text-xl sm:text-2xl font-bold text-brand-gold mt-1">
                            {proposal.estimatedCarbonReductionPercent}%
                          </div>
                        </div>
                        <div className="bg-[#0A0A0C]/50 border border-white/5 p-4 rounded-xl text-center">
                          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500">PAYBACK</div>
                          <div className="text-xl sm:text-2xl font-bold text-brand-gold mt-1">
                            {proposal.paybackMonths} Mo
                          </div>
                        </div>
                      </div>

                      {/* Executive Summary block */}
                      <div className="bg-[#0A0A0C]/50 border border-white/5 p-5 rounded-xl">
                        <h4 className="font-display font-semibold text-white text-xs uppercase tracking-widest mb-2">Executive Overview</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">{proposal.executiveSummary}</p>
                      </div>

                      {/* Immediate actions (30 Days) */}
                      <div className="space-y-4">
                        <h4 className="font-display font-semibold text-white text-xs uppercase tracking-widest">
                          Phase 1: First 30 Days (Direct Integrations)
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {proposal.actions30Days.map((act, i) => (
                            <div key={i} className="bg-[#0A0A0C]/30 border border-white/5 rounded-xl p-4 flex flex-col justify-between">
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <span className="w-5 h-5 rounded-full bg-white/5 text-brand-gold flex items-center justify-center font-mono text-[10px] font-bold">
                                    {i + 1}
                                  </span>
                                  <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                                    act.impact === "High" ? "bg-white/5 text-brand-gold border border-brand-gold/10" : "bg-white/5 text-gray-400"
                                  }`}>
                                    {act.impact} Impact
                                  </span>
                                </div>
                                <h5 className="font-bold text-white text-sm">{act.title}</h5>
                                <p className="text-gray-400 text-xs mt-1.5 leading-relaxed">{act.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tactical actions (90 Days) */}
                      <div className="space-y-4">
                        <h4 className="font-display font-semibold text-white text-xs uppercase tracking-widest">
                          Phase 2: Days 31-90 (Capital Optimization & Automation)
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {proposal.actions90Days.map((act, i) => (
                            <div key={i} className="bg-[#0A0A0C]/30 border border-white/5 rounded-xl p-4 flex flex-col justify-between">
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <span className="w-5 h-5 rounded-full bg-white/5 text-gray-400 flex items-center justify-center font-mono text-[10px] font-bold">
                                    {i + 4}
                                  </span>
                                  <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-white/5 text-gray-400">
                                    {act.impact} Impact
                                  </span>
                                </div>
                                <h5 className="font-bold text-white text-sm">{act.title}</h5>
                                <p className="text-gray-400 text-xs mt-1.5 leading-relaxed">{act.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tech Specifications */}
                      <div className="border-t border-white/5 pt-5">
                        <h4 className="font-display font-semibold text-white text-xs uppercase tracking-widest mb-3">
                          Recommended Edge Architecture &amp; Assets
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {proposal.recommendedTech.map((tech, i) => (
                            <span key={i} className="bg-white/5 border border-white/5 text-gray-300 text-xs px-3 py-1.5 rounded-lg flex items-center space-x-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                              <span>{tech}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

            </div>

          </div>
        </section>

        {/* CORE SPECIFICATIONS & HARDWARE NODES */}
        <section id="hardware" className="py-24 bg-brand-bg px-6">
          <div className="max-w-7xl mx-auto">
            
            {/* Section Head */}
            <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">04. Physical Architecture</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                Designed for high-performance deployments
              </h2>
              <p className="text-gray-400">
                Aetheris couples deep software optimization with zero-trust physical components to securely control and bridge commercial grid infrastructure.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1: Edge Node Gateway */}
              <div className="bg-brand-card border border-white/5 rounded-2xl p-8 shadow-2xl hover:border-brand-gold/30 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/5 text-brand-gold flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:text-black transition-all">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-white mb-2">Aetheris Edge Node V3</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    A ruggedized DIN-rail compute gateway deployed in local electrical cabinets. It hosts containerized AI inference models processing local meter metrics and coordinating localized battery inverters with sub-150ms control latencies.
                  </p>
                </div>
                <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] font-mono font-bold text-gray-500">
                  <span>ARM CORTEX-A72</span>
                  <span>IP67 CERTIFIED</span>
                </div>
              </div>

              {/* Card 2: Microgrid Battery Pack */}
              <div className="bg-brand-card border border-white/5 rounded-2xl p-8 shadow-2xl hover:border-brand-gold/30 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/5 text-brand-gold flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:text-black transition-all">
                    <BatteryCharging className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-white mb-2">OmniCell LFP BESS</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    Modular, ultra-safe Lithium-Iron-Phosphate (LFP) Battery Energy Storage Systems from 125kW to 1.5MW capacities. Designed specifically for deep daily discharge cycles and long lifetimes, integrated with advanced fire suppression.
                  </p>
                </div>
                <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] font-mono font-bold text-gray-500">
                  <span>LFP CHEMISTRY</span>
                  <span>UL 1973 COMPLIANT</span>
                </div>
              </div>

              {/* Card 3: Enterprise Cloud Command */}
              <div className="bg-brand-card border border-white/5 rounded-2xl p-8 shadow-2xl hover:border-brand-gold/30 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/5 text-brand-gold flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:text-black transition-all">
                    <Globe className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-white mb-2">Aetheris Cloud Core</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    The centralized control plane offering a unified bird&apos;s-eye panel of all global corporate properties. It handles global dispatch strategies, compliance reporting, utility account syncing, and predictive weather modeling layers.
                  </p>
                </div>
                <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] font-mono font-bold text-gray-500">
                  <span>SSL &amp; SOC2 ENCRYPTED</span>
                  <span>99.99% SERVICE SLA</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* HIGH-CONTRAST TESTIMONIALS SECTION */}
        <section className="py-24 bg-brand-dark-footer border-t border-white/5 px-6">
          <div className="max-w-7xl mx-auto">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Testimonial Left Content */}
              <div className="lg:col-span-4 space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">05. Enterprise Adoptions</span>
                <h2 className="font-display font-bold text-3xl text-white tracking-tight">
                  Validation from sustainable executives
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Leading multinational corporations leverage Aetheris to meet public carbon constraints while actively optimizing operations expense.
                </p>
              </div>

              {/* Testimonial Cards Slider Layout */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-brand-card border border-white/5 rounded-2xl p-8 flex flex-col justify-between shadow-xl">
                  <p className="text-gray-300 text-sm leading-relaxed italic mb-8 font-light">
                    &quot;Before Aetheris, our advanced server manufacturing plant faced punishing grid demand charges during peak daytime testing windows. Deploying Aetheris and their smart battery nodes reduced our monthly utility bill by 34% within 60 days. The carbon audit ledger generated is audit-ready and matched our compliance protocols seamlessly.&quot;
                  </p>
                  <div className="flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-bold text-brand-gold text-xs">
                      EH
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">Elena Rostova</div>
                      <div className="text-[10px] text-gray-500 uppercase font-mono tracking-widest mt-1">VP Sustainable Infra, Helix Corp</div>
                    </div>
                  </div>
                </div>

                <div className="bg-brand-card border border-white/5 rounded-2xl p-8 flex flex-col justify-between shadow-xl">
                  <p className="text-gray-300 text-sm leading-relaxed italic mb-8 font-light">
                    &quot;Managing a large portfolio of clinical lab locations meant massive HVAC utilities. Aetheris and their predictive thermal offloading took over our temperature scheduling autonomously. Peak deflection was instantaneous, saving our medical network over $1.2M in annual utility waste while shrinking our Scope 2 profile drastically.&quot;
                  </p>
                  <div className="flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-bold text-brand-gold text-xs">
                      MC
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">Marcus Chen</div>
                      <div className="text-[10px] text-gray-500 uppercase font-mono tracking-widest mt-1">Director of Sustainability, BioMed Alliance</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-brand-bg text-gray-500 py-16 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Logo / Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-brand-gold to-brand-bronze flex items-center justify-center text-black font-bold text-sm">
                A
              </div>
              <span className="font-display font-semibold text-lg tracking-tight text-white uppercase">
                AETHERIS<span className="text-brand-gold">.</span>
              </span>
            </div>
            <p className="text-sm max-w-sm text-gray-400 leading-relaxed">
              Autonomous energy orchestration and predictive carbon-intelligence platform. Designed for high-performance sustainable enterprise operations.
            </p>
          </div>

          {/* Nav Categories */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => scrollToId("solutions")} className="hover:text-white transition-colors cursor-pointer text-left">Solutions</button></li>
              <li><button onClick={() => scrollToId("calculator")} className="hover:text-white transition-colors cursor-pointer text-left">ROI Calculator</button></li>
              <li><button onClick={() => scrollToId("consultation")} className="hover:text-white transition-colors cursor-pointer text-left">AI Strategic Consultation</button></li>
              <li><button onClick={() => scrollToId("hardware")} className="hover:text-white transition-colors cursor-pointer text-left">Specs &amp; Hardware</button></li>
            </ul>
          </div>

          {/* Compliance Specs */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white">Regulatory Compliance</h4>
            <div className="space-y-3.5 text-xs">
              <div className="flex items-center space-x-2.5 bg-brand-card p-3 rounded-xl border border-white/5 text-gray-300">
                <ShieldCheck className="w-4 h-4 text-brand-gold" />
                <span>SOC 2 Type II Encrypted Control Plane</span>
              </div>
              <div className="flex items-center space-x-2.5 bg-brand-card p-3 rounded-xl border border-white/5 text-gray-300">
                <CheckCircle className="w-4 h-4 text-brand-gold" />
                <span>SEC &amp; CSRD Audit-Ready Telemetry</span>
              </div>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 mt-12 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-600 gap-4">
          <div>
            &copy; {new Date().getFullYear()} Aetheris Systems Inc. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">System Status</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
