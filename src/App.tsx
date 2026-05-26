import { useState } from "react";
import WhitepaperReader from "./components/WhitepaperReader";
import TokenomicsChart from "./components/TokenomicsChart";
import VestingCalculator from "./components/VestingCalculator";
import LiquiditySimulator from "./components/LiquiditySimulator";
import MiningSimulator from "./components/MiningSimulator";
import ReferralSimulator from "./components/ReferralSimulator";
import LeaderboardSimulator from "./components/LeaderboardSimulator";
import AICopilot from "./components/AICopilot";
import { FileText, Coins, Percent, ShieldCheck, Sparkles, HelpCircle, Flame, Cpu, Users, Award } from "lucide-react";

type ActiveTabType = "paper" | "allocations" | "vesting" | "liquidity" | "mining" | "referral" | "leaderboard";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTabType>("paper");

  // Core specs data shown in the telemetry bar
  const headerSpecs = [
    { label: "Fixed Hard Cap", val: "1B $JWEL", color: "text-white" },
    { label: "Target Funding", val: "$14.85 Million", color: "text-emerald-400" },
    { label: "Constant Burn Rate", val: "10% of TX Fees", color: "text-amber-500" },
    { label: "Target Listing Price", val: "$0.55 - $0.60", color: "text-cyan-400" },
  ];

  return (
    <div id="app-root-container" className="min-h-screen bg-[#0c0f14] text-slate-150 flex flex-col font-sans relative antialiased leading-relaxed overflow-x-hidden selection:bg-cyan-600/30">
      {/* Decorative Glow Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-950/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container Header */}
      <header className="border-b border-[#1e293b]/60 bg-[#0f131a]/80 backdrop-blur sticky top-0 z-40 select-none">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              <h1 className="font-display font-black text-xl tracking-tight text-white flex items-center gap-1.5">
                <span>JEWEL NETWORK</span>
                <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-cyan-400 font-bold uppercase">L1 Specs</span>
              </h1>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-0.5 tracking-wider">
              May 2026 Ecosystem Ledger & Economics Framework
            </p>
          </div>

          {/* Core telemetries row */}
          <div className="flex flex-wrap gap-4 text-xs">
            {headerSpecs.map((spec, sidx) => (
              <div key={sidx} className="bg-[#090b0e] border border-slate-850 px-3.5 py-1.5 rounded-xl flex flex-col justify-center">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{spec.label}</span>
                <span className={`font-mono font-bold mt-0.5 ${spec.color}`}>{spec.val}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Primary Workspace Panel */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8 flex flex-col lg:grid lg:grid-cols-3 xl:grid-cols-4 gap-8">
        
        {/* Left Interactive Panel (75% Grid Width) */}
        <div className="lg:col-span-2 xl:col-span-3 space-y-6 flex flex-col">
          
          {/* Dashboard Navigation Tabs */}
          <div className="bg-[#0f131a] border border-[#1e293b] p-1.5 rounded-2xl flex flex-wrap gap-1 select-none">
            <button
              id="tab-btn-paper"
              onClick={() => setActiveTab("paper")}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all duration-250 cursor-pointer ${
                activeTab === "paper"
                  ? "bg-slate-900 border border-slate-800 text-cyan-400 shadow-md font-extrabold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-950/40"
              }`}
            >
              <FileText size={15} />
              <span>Technical Whitepaper (v1.0)</span>
            </button>

            <button
              id="tab-btn-allocations"
              onClick={() => setActiveTab("allocations")}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all duration-250 cursor-pointer ${
                activeTab === "allocations"
                  ? "bg-slate-900 border border-slate-800 text-cyan-400 shadow-md font-extrabold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-950/40"
              }`}
            >
              <Percent size={15} />
              <span>Token Allocations</span>
            </button>

            <button
              id="tab-btn-vesting"
              onClick={() => setActiveTab("vesting")}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all duration-250 cursor-pointer ${
                activeTab === "vesting"
                  ? "bg-slate-900 border border-slate-800 text-cyan-400 shadow-md font-extrabold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-950/40"
              }`}
            >
              <Coins size={15} />
              <span>Vesting Schedule Calculator</span>
            </button>

            <button
              id="tab-btn-liquidity"
              onClick={() => setActiveTab("liquidity")}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all duration-250 cursor-pointer ${
                activeTab === "liquidity"
                  ? "bg-slate-900 border border-slate-800 text-cyan-400 shadow-md font-extrabold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-950/40"
              }`}
            >
              <ShieldCheck size={15} />
              <span>Listing & Liquidity Security</span>
            </button>

            <button
              id="tab-btn-mining"
              onClick={() => setActiveTab("mining")}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all duration-250 cursor-pointer ${
                activeTab === "mining"
                  ? "bg-slate-900 border border-slate-800 text-cyan-400 shadow-md font-extrabold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-950/40"
              }`}
            >
              <Cpu size={15} className="text-cyan-400 animate-pulse" />
              <span>PoE Mining Simulator</span>
            </button>

            <button
              id="tab-btn-referral"
              onClick={() => setActiveTab("referral")}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all duration-250 cursor-pointer ${
                activeTab === "referral"
                  ? "bg-slate-900 border border-slate-800 text-cyan-400 shadow-md font-extrabold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-950/40"
              }`}
            >
              <Users size={15} className="text-amber-500 animate-pulse" />
              <span>Viral Referral Simulator</span>
            </button>

            <button
              id="tab-btn-leaderboard"
              onClick={() => setActiveTab("leaderboard")}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all duration-250 cursor-pointer ${
                activeTab === "leaderboard"
                  ? "bg-slate-900 border border-slate-800 text-cyan-400 shadow-md font-extrabold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-950/40"
              }`}
            >
              <Award size={15} className="text-emerald-400 animate-pulse" />
              <span>Leaderboard & Auth</span>
            </button>
          </div>

          {/* Render Tab Contents */}
          <div className="flex-1">
            {activeTab === "paper" && <WhitepaperReader />}
            {activeTab === "allocations" && <TokenomicsChart />}
            {activeTab === "vesting" && <VestingCalculator />}
            {activeTab === "liquidity" && <LiquiditySimulator />}
            {activeTab === "mining" && <MiningSimulator />}
            {activeTab === "referral" && <ReferralSimulator />}
            {activeTab === "leaderboard" && <LeaderboardSimulator />}
          </div>
        </div>

        {/* Right AI Sidebar Panel (25% Width) */}
        <div className="lg:col-span-1 xl:col-span-1 space-y-4">
          <div className="sticky top-[96px] space-y-4">
            {/* AI Assistant Chat Component */}
            <AICopilot />

            {/* Smart Contract Audit Compliance Ribbon */}
            <div className="bg-[#0f131a] border border-[#1e293b]/70 rounded-2xl p-4 flex gap-3 text-xs leading-relaxed select-none overflow-hidden">
              <div className="p-2 h-max bg-emerald-950/45 text-emerald-400 rounded-lg border border-emerald-900/50 shrink-0">
                <Flame size={16} className="animate-pulse" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-semibold text-slate-150">Velocity Burn Protection</h4>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  The L1 deployment engine programmatically ensures that every gas micro-transaction routes 10% directly to null lockboxes. Supply reduces relative to usage velocities, establishing solid algorithmic scarcity protection over a long operational horizon.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-[#07090d] select-none text-slate-500 py-6 mt-12 text-xs font-mono text-center">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>© {new Date().getFullYear()} Jewel L1 Ecosystem. Open Source Whitepaper Standard Specs.</span>
          <div className="flex gap-4">
            <span className="hover:text-cyan-400 transition-colors cursor-pointer">Security Cert</span>
            <span className="hover:text-cyan-400 transition-colors cursor-pointer text-slate-600">|</span>
            <span className="hover:text-cyan-400 transition-colors cursor-pointer">Developer Node Register</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
