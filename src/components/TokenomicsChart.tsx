import { useState } from "react";
import { AllocationItem } from "../types";
import { Coins, Flame, Layers, ShieldCheck, Users, Vote } from "lucide-react";

export default function TokenomicsChart() {
  const [selectedId, setSelectedId] = useState<number>(0);

  const allocations: AllocationItem[] = [
    {
      name: "Ecosystem & Staking Rewards",
      percentage: 45,
      tokens: 450000000,
      description: "Distributed algorithmically over a continuous 10-year release horizon to fund network validator staking pools, developer building grants, and active community gas subsidizations. This keeps node operations sustainable.",
      color: "#0ea5e9", // Sky Blue
    },
    {
      name: "Presale Distribution",
      percentage: 15,
      tokens: 150000000,
      description: "Allocated across four distinct early capital fundraising stages. This initiates project liquidity, guarantees balanced initial float distribution, and finances early security audits and core protocol scaling.",
      color: "#22c55e", // Green
    },
    {
      name: "Liquidity & Marketing",
      percentage: 15,
      tokens: 150000000,
      description: "Reserved exclusively for Automated Market Maker (AMM) pairs (e.g. USDT/JWEL, USDC/JWEL), decentralized exchanges, premier CEX listings, global community outreach expansions, and continuous growth developer relays.",
      color: "#eab308", // Yellow
    },
    {
      name: "Team & Core Advisors",
      percentage: 15,
      tokens: 150000000,
      description: "Incentive mechanisms reserved for the originating cryptographers, protocol engineers, and strategic security advisors. Locked securely via smart contract for a mandatory 12-month CLIFF, followed by 36-month linear vesting.",
      color: "#a855f7", // Purple
    },
    {
      name: "Treasury Reserve",
      percentage: 10,
      tokens: 100000000,
      description: "Emergency protocol reserve managed by decentralized governance votes to fund long-term strategic expansions or secure liquidity networks in volatile market periods.",
      color: "#f43f5e", // Rose
    },
  ];

  const activeAllocation = allocations[selectedId];

  // Render icons relative to mapping
  const getIcon = (idx: number, size = 20) => {
    switch (idx) {
      case 0: return <Layers size={size} className="text-sky-400" />;
      case 1: return <Coins size={size} className="text-emerald-400" />;
      case 2: return <Flame size={size} className="text-yellow-400" />;
      case 3: return <Users size={size} className="text-purple-400" />;
      case 4: return <Vote size={size} className="text-rose-400" />;
      default: return <ShieldCheck size={size} />;
    }
  };

  return (
    <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-6 shadow-2xl">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        {/* Interactive Radial/Donut SVG Vis */}
        <div className="relative w-64 h-64 flex-shrink-0 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
            {/* Center Core Display */}
            <circle cx="100" cy="100" r="70" fill="#0c0f14" className="stroke-[#1e293b] stroke-1" />
            
            {/* Segment Rendering with absolute paths */}
            {(() => {
              let accumulatedPercent = 0;
              return allocations.map((alloc, idx) => {
                const strokeDasharray = `${alloc.percentage} ${100 - alloc.percentage}`;
                const strokeDashoffset = -accumulatedPercent;
                accumulatedPercent += alloc.percentage;
                
                const isSelected = selectedId === idx;
                
                return (
                  <circle
                    key={idx}
                    cx="100"
                    cy="100"
                    r="80"
                    fill="transparent"
                    stroke={alloc.color}
                    strokeWidth={isSelected ? "18" : "12"}
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    pathLength="100"
                    className="transition-all duration-300 cursor-pointer hover:stroke-[16] stroke-linecap-round"
                    style={{ strokeLinecap: "round" }}
                    onClick={() => setSelectedId(idx)}
                  />
                );
              });
            })()}
          </svg>
          
          {/* Donut Hole Analytics Display */}
          <div className="absolute text-center flex flex-col items-center select-none">
            <span className="font-mono text-xs text-slate-400 uppercase tracking-widest">Total Supply</span>
            <span className="font-display font-bold text-lg md:text-xl text-white">1,000,000,000</span>
            <span className="font-mono text-xs text-cyan-400 font-bold tracking-wider mt-1">$JWEL Tokens</span>
          </div>
        </div>

        {/* Breakdown Panel */}
        <div className="flex-1 w-full space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <span>Ecosystem Allocations</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono">Immutable Smart Contract</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Select or hover segments to review algorithmic distribution locks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {allocations.map((alloc, idx) => {
              const isSelected = selectedId === idx;
              return (
                <button
                  id={`alloc-btn-${idx}`}
                  key={idx}
                  onClick={() => setSelectedId(idx)}
                  className={`text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? "bg-slate-900 border-slate-700 ring-1 ring-slate-700/50"
                      : "bg-[#090b0e] border-[#161d2a] hover:bg-slate-950 hover:border-slate-800"
                  }`}
                >
                  {/* Color Flag Bar */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1"
                    style={{ backgroundColor: alloc.color }}
                  />

                  <div className="flex justify-between items-start pl-1.5 mb-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {getIcon(idx, 15)}
                      <span className="text-xs font-semibold text-slate-200 truncate">{alloc.name.split(" ")[0]}</span>
                    </div>
                    <span className="font-mono text-xs font-bold text-white px-1.5 py-0.5 rounded bg-slate-950 border border-slate-850">
                      {alloc.percentage}%
                    </span>
                  </div>
                  <div className="pl-1.5 mt-2">
                    <span className="font-mono text-xs text-slate-400">
                      {alloc.tokens.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-slate-500 block">tokens</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Info Display Container */}
          <div className="bg-[#090b10] border border-[#1a2332] rounded-xl p-4 flex gap-4 mt-2">
            <div className="p-2.5 rounded-xl bg-slate-900 self-start border border-slate-850 shadow-inner flex-shrink-0">
              {getIcon(selectedId, 24)}
            </div>
            <div className="space-y-1">
              <div className="flex gap-2 items-center flex-wrap">
                <h4 className="font-display font-semibold text-sm text-white">{activeAllocation.name}</h4>
                <div className="flex gap-1.5">
                  <span className="text-xs px-2 py-0.5 rounded-md bg-slate-900 text-cyan-400 font-mono border border-slate-850 font-medium">
                    {activeAllocation.percentage}% of allocation
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-md bg-slate-900 text-teal-400 font-mono border border-slate-850 font-medium">
                    {(activeAllocation.tokens).toLocaleString()} JWEL
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pt-1.5">
                {activeAllocation.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
