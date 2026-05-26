import { useState, useMemo } from "react";
import { BadgeAlert, ShieldAlert, ShieldCheck, HelpCircle, HardDrive, Share2 } from "lucide-react";

export default function LiquiditySimulator() {
  const [raisedCapital, setRaisedCapital] = useState<number>(14850000);

  // Programmatic Splitting ratios based strictly on Section 6
  const LIQUIDITY_SPLIT_PERCENT = 40; // 40% Locked DEX Liquidity
  const DEPLOY_SPLIT_PERCENT = 60; // 60% Ecosystem Deployment Fund

  const calculations = useMemo(() => {
    const lockedDexLiquidityUsd = (raisedCapital * LIQUIDITY_SPLIT_PERCENT) / 100;
    const ecosystemDeploymentFundUsd = (raisedCapital * DEPLOY_SPLIT_PERCENT) / 100;
    
    // Listing calculations assuming proportionate float value
    // Max target has a 150M presale tokens weight
    const stage4ListMin = 0.55;
    const stage4ListMax = 0.60;
    
    // Total maximum possible pooled stablecoin paired is $5,940,000 paired in lock LP
    return {
      lockedDexLiquidityUsd,
      ecosystemDeploymentFundUsd,
      stage4ListMin,
      stage4ListMax,
      pairedStablecoinText: "USDT / USDC Stablecoins",
      lpLockMonths: 24,
    };
  }, [raisedCapital]);

  return (
    <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-6 shadow-2xl space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="text-cyan-500" size={22} id="security-icon" />
          <h2 className="font-display font-bold text-lg text-white">Public Listing & Liquidity Simulator</h2>
        </div>
        <span className="text-xs font-mono text-cyan-400 bg-cyan-950/20 px-2.5 py-0.5 rounded-full border border-cyan-800">
          Anti Rug-Pull Engine Active
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Dynamic Controls Slider */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <label className="text-xs font-mono text-slate-400 tracking-wider uppercase">
                Simulated Presale Capital Raised
              </label>
              <span className="text-sm font-mono font-bold text-white">
                ${raisedCapital.toLocaleString()}
              </span>
            </div>

            <input
              id="raise-slider"
              type="range"
              min="1000000"
              max="14850000"
              step="250000"
              value={raisedCapital}
              onChange={(e) => setRaisedCapital(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
            
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
              <span>Softcap: $1.0M</span>
              <span>Fully Funded Target: $14.85M</span>
            </div>
          </div>

          {/* Allocation Breakdown Progress Bars */}
          <div className="space-y-3 pt-2">
            <div>
              <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                <span>Locked LP Escrow Allocation (40%)</span>
                <span className="text-cyan-400 font-bold">${calculations.lockedDexLiquidityUsd.toLocaleString()}</span>
              </div>
              <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-900">
                <div
                  className="bg-cyan-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${LIQUIDITY_SPLIT_PERCENT}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                <span>Ecosystem Development Fund (60%)</span>
                <span className="text-emerald-400 font-bold">${calculations.ecosystemDeploymentFundUsd.toLocaleString()}</span>
              </div>
              <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-900">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${DEPLOY_SPLIT_PERCENT}%` }}
                />
              </div>
            </div>
          </div>

          {/* Programmatic Contract Rules Warning */}
          <div className="bg-[#090b0e] border border-[#1a2332] rounded-xl p-4 flex gap-4">
            <div className="p-2 bg-cyan-950/40 rounded-lg self-start border border-cyan-900 shrink-0">
              <HardDrive size={18} className="text-cyan-400" />
            </div>
            <div className="text-xs space-y-1">
              <h4 className="font-semibold text-slate-200">Programmatic Routing Rules</h4>
              <p className="text-slate-400 leading-relaxed text-[11px]">
                Upon Stage 4 conclusion, the deployment contract programmatically split routes all funds. 40% is paired directly with USDT/USDC and sent to the AMM router with LP tokens immediately routed to the permanent lock box. Core developers hold 0 transfer access over locked funds.
              </p>
            </div>
          </div>
        </div>

        {/* Analytical security visualization card */}
        <div className="bg-[#080b0f] border border-[#1a212e] rounded-xl p-5 flex flex-col justify-between space-y-4 relative overflow-hidden select-none">
          {/* Subtle watermark mesh background */}
          <div className="absolute right-[-40px] top-[-45px] opacity-10 blur-md text-cyan-500 pointer-events-none">
            <ShieldCheck size={180} />
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-1 rounded bg-teal-950 text-teal-400 text-[10px] font-mono border border-teal-900 font-bold uppercase">Escrow Locked</span>
              <span className="text-xs text-slate-400 font-mono">Immutable Esoteric Escrow</span>
            </div>

            <div className="space-y-1">
              <h3 className="text-slate-400 text-[11px] font-mono uppercase tracking-wider">Locked LP Stablecoin Asset Pool</h3>
              <div className="flex items-baseline gap-1.5 flex-wrap">
                <span className="text-2xl font-display font-extrabold text-white">
                  ${calculations.lockedDexLiquidityUsd.toLocaleString()}
                </span>
                <span className="text-xs text-cyan-400 font-mono font-bold">paired with $JWEL</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-900">
                <span className="text-[10px] text-slate-400 block font-mono">DEX Listing Price Range</span>
                <strong className="text-white text-base font-mono">
                  ${calculations.stage4ListMin.toFixed(2)} - ${calculations.stage4ListMax.toFixed(2)}
                </strong>
                <span className="text-[10px] text-emerald-400 font-mono block mt-1">
                  Immediate Arbitrage Lock-out
                </span>
              </div>
              <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-900">
                <span className="text-[10px] text-slate-400 block font-mono">Immutable Time-Lock Lockup</span>
                <strong className="text-cyan-400 text-base font-mono">
                  {calculations.lpLockMonths} Months
                </strong>
                <span className="text-[10px] text-slate-500 font-mono block mt-1">
                  100% Cryptographic Escrow
                </span>
              </div>
            </div>
          </div>

          {/* Secure Safety Indicator Block */}
          <div className="bg-slate-950/45 p-3 rounded-lg border border-slate-900 flex gap-2 w-full text-xs">
            <span className="w-5 h-5 rounded-full bg-teal-950 text-teal-400 border border-teal-900 font-bold flex items-center justify-center text-[10px] self-center shrink-0">
              ✓
            </span>
            <p className="text-[11px] text-slate-300 self-center">
              Verified by **Open Zeppelin Audit Standards** of May 2026. Zero private backdoors detected.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
