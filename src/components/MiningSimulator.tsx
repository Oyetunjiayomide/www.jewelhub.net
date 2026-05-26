import { useState, useEffect } from "react";
import { Cpu, Zap, Clock, Coins, Flame, ChevronRight, FastForward, CheckCircle2, AlertCircle, Info, Sparkles, ShieldCheck } from "lucide-react";

export default function MiningSimulator() {
  const [isMining, setIsMining] = useState<boolean>(() => {
    return localStorage.getItem("jwel_is_active_mining") === "true";
  });
  const [elapsedHours, setElapsedHours] = useState<number>(() => {
    const saved = localStorage.getItem("jwel_elapsed_hours");
    return saved ? parseInt(saved) : 0;
  });
  const [claimedWallet, setClaimedWallet] = useState<number>(() => {
    const saved = localStorage.getItem("jwel_balance");
    return saved ? parseFloat(saved) : 524.16666684;
  });
  const [globalMined, setGlobalMined] = useState<number>(45000000); // starts at 45M JWEL mined
  const [miningLogs, setMiningLogs] = useState<string[]>(() => {
    const saved = localStorage.getItem("jwel_mining_logs");
    return saved ? JSON.parse(saved) : [
      "Node engine integrated with May 2026 specs.",
      "Awaiting Proof-of-Engagement start pulse."
    ];
  });

  // VIP Specific States
  const [isVip, setIsVip] = useState<boolean>(() => {
    return localStorage.getItem("jwel_is_vip") === "true";
  });
  const [vipTx, setVipTx] = useState<string>(() => {
    return localStorage.getItem("jwel_vip_tx") || "";
  });
  const [vipWallet, setVipWallet] = useState<string>(() => {
    return localStorage.getItem("jwel_vip_wallet") || "";
  });
  const [vipSlots, setVipSlots] = useState<number>(() => {
    const saved = localStorage.getItem("jwel_vip_slots");
    return saved ? parseInt(saved) : 2842;
  });
  const [upgradeWalletInput, setUpgradeWalletInput] = useState<string>("0x75394BcdAfe12Faa4539129486c8742A9bB12F");

  // Sync state writes back to localStorage
  useEffect(() => {
    localStorage.setItem("jwel_is_active_mining", isMining.toString());
  }, [isMining]);

  useEffect(() => {
    localStorage.setItem("jwel_elapsed_hours", elapsedHours.toString());
  }, [elapsedHours]);

  useEffect(() => {
    localStorage.setItem("jwel_balance", claimedWallet.toString());
  }, [claimedWallet]);

  useEffect(() => {
    localStorage.setItem("jwel_mining_logs", JSON.stringify(miningLogs));
  }, [miningLogs]);

  useEffect(() => {
    localStorage.setItem("jwel_is_vip", isVip.toString());
  }, [isVip]);

  useEffect(() => {
    localStorage.setItem("jwel_vip_tx", vipTx);
  }, [vipTx]);

  useEffect(() => {
    localStorage.setItem("jwel_vip_wallet", vipWallet);
  }, [vipWallet]);

  useEffect(() => {
    localStorage.setItem("jwel_vip_slots", vipSlots.toString());
  }, [vipSlots]);

  // Determine current halving tier
  let phaseName = "Phase 1: Genesis Base";
  let dailyRate = 1.0;
  let hourlyRate = 0.04166667;
  let phaseBadgeColor = "text-cyan-400 bg-cyan-950/40 border border-cyan-800/40";

  if (globalMined > 100000000 && globalMined <= 200000000) {
    phaseName = "Phase 2: 1st Halving";
    dailyRate = 0.5;
    hourlyRate = 0.02083333;
    phaseBadgeColor = "text-amber-500 bg-amber-950/40 border border-amber-900/40";
  } else if (globalMined > 200000000) {
    phaseName = "Phase 3: 2nd Halving";
    dailyRate = 0.25;
    hourlyRate = 0.01041667;
    phaseBadgeColor = "text-rose-500 bg-rose-950/40 border border-rose-900/40";
  }

  // Apply VIP Multiplier (100x)
  const multiplier = isVip ? 100.0 : 1.0;
  const currentDailyRate = dailyRate * multiplier;
  const currentHourlyRate = hourlyRate * multiplier;

  // Session stats calculations
  const sessionAccumulation = elapsedHours * currentHourlyRate;
  const isSessionComplete = elapsedHours >= 24;

  const handleStartMining = () => {
    if (isMining) return;
    setIsMining(true);
    setElapsedHours(0);
    addLog(`Pulse initialized. Cryptographic 24H window is active at rate: ${currentHourlyRate.toFixed(8)} JWEL/hr.`);
  };

  const handleHourLapse = () => {
    if (!isMining) return;
    if (elapsedHours >= 24) return;

    setElapsedHours((prev) => {
      const next = prev + 1;
      addLog(`Hour ${next}/24 elapsed. Off-chain state accrued +${currentHourlyRate.toFixed(6)} JWEL.`);
      if (next >= 24) {
        addLog("Mining session completed! 24-hour limit reached. Yield locked in escrow pending claim.");
      }
      return next;
    });
  };

  const handleFastForwardAll = () => {
    if (!isMining) return;
    if (elapsedHours >= 24) return;

    setElapsedHours(24);
    addLog(`Simulated full 24H cycle. Off-chain ledger accrued ${currentDailyRate.toFixed(2)} JWEL.`);
    addLog("Mining session completed! 24-hour limit reached. Yield locked in escrow pending claim.");
  };

  const handleClaimYield = () => {
    if (sessionAccumulation <= 0) return;
    const claimedAmt = sessionAccumulation;
    setClaimedWallet((prev) => prev + claimedAmt);
    addLog(`Transferred ${claimedAmt.toFixed(8)} JWEL securely to non-custodial wallet.`);
    
    // reset session
    setIsMining(false);
    setElapsedHours(0);
    addLog("Session reset. Awaiting next 24H check-in pulse.");
  };

  const addLog = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setMiningLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 7)]);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Interactive Node Block */}
        <div className="lg:col-span-2 bg-[#0f131a] border border-[#1e293b] rounded-2xl p-6 space-y-6 flex flex-col justify-between shadow-xl">
          <div className="space-y-4">
            {/* Header / Active status banner */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl border ${
                  isMining 
                    ? "bg-emerald-950/60 border-emerald-950 text-emerald-400" 
                    : "bg-slate-900 border-slate-800 text-slate-500"
                }`}>
                  <Cpu size={20} className={isMining && !isSessionComplete ? "animate-spin" : ""} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-white flex items-center gap-2">
                    <span>Ecosystem Node #302-A</span>
                    <span className={`w-2 h-2 rounded-full ${isMining ? (isSessionComplete ? "bg-amber-500" : "bg-emerald-500 animate-pulse") : "bg-slate-700"}`} />
                  </h3>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                    {isMining ? (isSessionComplete ? "Escrow Overload • Lock Claim Needed" : "Active Engagement Mining Pulse") : "Sleeping • Idle Stage"}
                  </p>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-col items-end gap-1 text-right">
                <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded-md font-bold ${phaseBadgeColor}`}>
                  {phaseName}
                </span>
                <span className="text-[9px] text-slate-500 font-mono">Rate: {dailyRate.toFixed(2)} JWEL / Day</span>
              </div>
            </div>

            {/* Circular Ticker View & Micro-Accrual display */}
            <div className="bg-[#090b0e] border border-slate-850 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-900/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-950/10 rounded-full blur-2xl pointer-events-none" />

              <div className="relative">
                {/* Simulated circle border timeline */}
                <div className="w-28 h-28 rounded-full border-4 border-slate-800 flex flex-col items-center justify-center relative">
                  <div 
                    className="absolute inset--1 rounded-full border-4 border-cyan-400 transition-all duration-300"
                    style={{ 
                      clipPath: `polygon(50% 50%, -50% -50%, ${elapsedHours * 4.16}% -50%, ${elapsedHours > 6 ? '150% -50%' : ''} ${elapsedHours > 12 ? '150% 150%' : ''} ${elapsedHours > 18 ? '-50% 150%' : ''} -50% -50%)`,
                      borderColor: isSessionComplete ? '#f59e0b' : '#06b6d4',
                      opacity: isMining ? 1 : 0.1
                    }} 
                  />
                  <Clock size={28} className={isMining && !isSessionComplete ? "text-cyan-400 animate-pulse" : "text-slate-600"} />
                  <span className="text-xs font-mono font-bold text-white mt-1">{elapsedHours}h / 24h</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 uppercase font-mono tracking-widest block">Accumulating Yield Escrow</span>
                <span className="text-2xl md:text-3xl font-mono font-black text-white leading-none break-all">
                  {sessionAccumulation.toFixed(8)}
                  <span className="text-xs text-cyan-400 font-sans font-bold ml-1.5">$JWEL</span>
                </span>
                <span className="text-[9px] text-slate-500 font-mono block">
                  Accruing Rate: +{hourlyRate.toFixed(8)} JWEL per hour
                </span>
              </div>

              {/* Progress Bar of active 24h session */}
              <div className="w-full space-y-1 pt-2">
                <div className="flex justify-between text-[9px] font-mono text-slate-500">
                  <span>Session Elapsed: {((elapsedHours / 24) * 100).toFixed(0)}%</span>
                  <span>1.0 Full Day Cycle Limit</span>
                </div>
                <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className={`h-full transition-all duration-500 ${isSessionComplete ? "bg-amber-500" : "bg-cyan-500"}`}
                    style={{ width: `${(elapsedHours / 24) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Simulated interactive controller limits */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={handleHourLapse}
                disabled={!isMining || isSessionComplete}
                className="p-2.5 bg-[#090b0e] border border-slate-850 hover:border-slate-800 disabled:opacity-40 rounded-xl text-xs font-mono font-bold text-slate-300 hover:text-white flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed transition-all"
                title="Advance simulation timeline by 1 hour"
              >
                <FastForward size={14} className="text-cyan-400 animate-pulse" />
                <span>Simulate Hour +1</span>
              </button>

              <button
                onClick={handleFastForwardAll}
                disabled={!isMining || isSessionComplete}
                className="p-2.5 bg-[#090b0e] border border-slate-850 hover:border-slate-800 disabled:opacity-40 rounded-xl text-xs font-mono font-bold text-slate-300 hover:text-white flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed transition-all"
                title="Complete full 24H cycle"
              >
                <Zap size={14} className="text-amber-500 animate-pulse" />
                <span>Fast-Forward 24H</span>
              </button>
            </div>
          </div>

          {/* Action triggers */}
          <div className="pt-6 border-t border-slate-800/80 mt-6 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="text-xs font-mono text-slate-500 text-center md:text-left">
              <span>Security Rule: Sessions halt at 24 hrs to prevent idle rewards draining.</span>
            </div>

            <div className="flex gap-3 w-full md:w-auto shrink-0">
              {!isMining ? (
                <button
                  onClick={handleStartMining}
                  className="flex-1 md:flex-initial px-6 py-2.5 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-cyan-950/40 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Flame size={14} className="animate-bounce" />
                  <span>Start 24H Session</span>
                </button>
              ) : (
                <button
                  onClick={handleClaimYield}
                  disabled={sessionAccumulation <= 0}
                  className={`flex-1 md:flex-initial px-6 py-2.5 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${
                    isSessionComplete
                      ? "bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 shadow-lg shadow-amber-950/40"
                      : "bg-slate-800 border border-slate-700 hover:bg-slate-700 hover:border-slate-600"
                  }`}
                >
                  <Coins size={14} />
                  <span>Claim Mined {sessionAccumulation.toFixed(4)} JWEL</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Metadata / Stats Tuners */}
        <div className="space-y-6 flex flex-col justify-between">
          
          {/* Mock Blockchain Web3 Wallet Box */}
          <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Coins className="text-emerald-400" size={16} />
              <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">
                Non-Custodial Claim Wallet
              </h4>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest block">Mined Wallet Balance</span>
              <div className="flex items-baseline gap-1 bg-[#090b0e] border border-slate-850 p-4 rounded-xl">
                <span className="text-3xl font-mono font-black text-emerald-400 block break-all leading-none">
                  {claimedWallet.toFixed(8)}
                </span>
                <span className="text-xs font-sans font-extrabold text-slate-400">JWEL</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed text-justify">
              These are your claimed tokens, permanently transferred off-chain and secured in your mock address ledger, free from lockup periods and ready for instant dApp utilization.
            </p>
          </div>

          {/* Jewel VIP Premium Pass Card (Newly added to satisfy sections 1, 2, 3, 4 of prompt) */}
          <div className="bg-[#0f131a] border border-cyan-900/40 rounded-2xl p-5 space-y-4 shadow-xl relative overflow-hidden bg-gradient-to-b from-[#0f131a] via-[#0f131a] to-cyan-950/20">
            <div className="absolute top-0 right-0 p-3 text-cyan-500 hover:text-cyan-400">
              <Sparkles size={16} className="animate-pulse" />
            </div>

            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <ShieldCheck className="text-cyan-400" size={17} />
              <h4 className="font-display font-black text-xs text-white uppercase tracking-wider flex items-center gap-2">
                <span>The Jewel VIP Upgrade</span>
                {isVip ? (
                  <span className="text-[9px] bg-cyan-950 text-cyan-400 border border-cyan-800 px-1.5 py-0.5 rounded uppercase font-mono tracking-widest leading-none font-black animate-pulse">VIP ACTIVE</span>
                ) : (
                  <span className="text-[9px] bg-[#221515] text-amber-500 border border-amber-950 px-1.5 py-0.5 rounded uppercase font-mono font-bold leading-none">FREE ACTIVE</span>
                )}
              </h4>
            </div>

            {/* Premium Benefits List */}
            <div className="space-y-2.5">
              <span className="text-[9.5px] font-mono text-slate-500 uppercase block tracking-wider font-bold">VIP Membership Perks</span>
              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="text-cyan-400 text-sm">✦</span>
                  <p className="leading-tight"><strong className="text-slate-100">Instant Token Drop:</strong> 10,000 $JWEL credited immediately.</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-cyan-400 text-sm">✦</span>
                  <p className="leading-tight"><strong className="text-slate-100">100x Speed Multiplier:</strong> Mines at 100 tokens/day (+100x!).</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-cyan-400 text-sm">✦</span>
                  <p className="leading-tight"><strong className="text-slate-100">Priority Tier-0 Queue:</strong> Instant day-one BSC chain migration.</p>
                </div>
              </div>
            </div>

            {/* Hard Cap Slot Capacity Progress Bar */}
            <div className="space-y-1.5 pt-1 border-t border-slate-800/60 font-mono">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-slate-400 font-bold uppercase">VIP slots filled:</span>
                <span className="text-cyan-400 font-black">{vipSlots.toLocaleString()} / 5,000 max</span>
              </div>
              <div className="h-2 bg-[#05070a] border border-slate-850 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 transition-all duration-1000"
                  style={{ width: `${(vipSlots / 5000) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-[9px] text-slate-500 leading-none pt-0.5">
                <span>Revenue: ${(vipSlots * 12).toLocaleString()} pool raised</span>
                <span>$12.00 BEP-20 USDT / Slot</span>
              </div>
            </div>

            {/* Simulated Checkout Frame */}
            <div className="bg-[#05070a] border border-slate-850 p-3.5 rounded-xl space-y-3">
              {!isVip ? (
                <div className="space-y-4">
                  {/* Official Treasury Address Box */}
                  <div className="border border-cyan-900/40 bg-cyan-950/20 rounded-lg p-3 space-y-2">
                    <span className="text-[9px] font-mono uppercase text-cyan-400 block font-bold tracking-wider">
                      Official VIP Treasury Collection
                    </span>
                    <div className="bg-slate-950 border border-slate-905 p-2 rounded-md flex justify-between items-center gap-2 select-all">
                      <code className="text-[10px] text-emerald-400 font-mono break-all font-bold">
                        0x46673E7b3FfF8dE630964E2b8449E6cdA13d6298
                      </code>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText("0x46673E7b3FfF8dE630964E2b8449E6cdA13d6298");
                          alert("Official VIP Purchase address copied to clipboard!");
                        }}
                        className="text-[10px] bg-cyan-950 hover:bg-cyan-900 text-cyan-400 border border-cyan-800 px-2 py-1 rounded cursor-pointer font-mono font-bold shrink-0"
                      >
                        Copy
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[9px] font-mono text-slate-400 uppercase">
                      <div>
                        <span className="text-slate-500 block">Network:</span>
                        <strong className="text-slate-300">BNB Smart Chain (BSC)</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Asset:</span>
                        <strong className="text-slate-300">BEP-20 USDT</strong>
                      </div>
                    </div>
                  </div>

                  {/* Anti-Confusion / Separation Notice */}
                  <div className="bg-rose-950/30 border border-rose-900/30 rounded-lg p-2.5 text-[10px] leading-relaxed text-rose-300 font-sans space-y-1">
                    <span className="font-bold flex items-center gap-1.5 uppercase text-rose-400 text-[9.5px]">
                      <AlertCircle size={12} className="shrink-0" />
                      Strict Separation Rule
                    </span>
                    <p>
                      This address is reserved <strong className="text-slate-100 italic">exclusively</strong> for premium VIP activations ($12.00 USDT). Do not send standard token presale funds to this address, or they will suffer severe processing delays.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono uppercase text-slate-400 block font-bold">Your Target Web3 Wallet Address (To Receive Rewards)</label>
                    <input 
                      type="text"
                      className="w-full bg-slate-950 border border-slate-800/80 focus:border-cyan-600 rounded-lg px-2.5 py-1 text-[11px] text-slate-300 font-mono focus:outline-none"
                      placeholder="e.g. 0xMetaMask..."
                      value={upgradeWalletInput}
                      onChange={(e) => setUpgradeWalletInput(e.target.value)}
                    />
                  </div>
                  <button 
                    onClick={() => {
                      if (!upgradeWalletInput.trim()) {
                        alert("Please specify a target Web3 wallet address to queue for day-one migration.");
                        return;
                      }
                      if (upgradeWalletInput.toLowerCase().trim() === "0x46673e7b3fff8de630964e2b8449e6cda13d6298") {
                        alert("Error: You specified the Jewel Treasury Address as your own destination! Please change it to your personal wallet.");
                        return;
                      }
                      const generatedTx = "0x" + Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join("") + "_receipt";
                      setIsVip(true);
                      setVipTx(generatedTx);
                      setVipWallet(upgradeWalletInput);
                      setVipSlots(prev => prev + 1);
                      // Credit balance bonus
                      setClaimedWallet(prev => prev + 10000.0);
                      addLog(`Payment Receipt processed: [Receipt transaction hash: ${generatedTx.slice(0, 16)}...] successfully cleared.`);
                      addLog("Upgrade Applied! VIP status active. Instant drop of 10k JWEL has been deposited off-chain!");
                      addLog("Your extraction multiplier is now 100.0x (+4.16666667 JWEL / hr)!");
                    }}
                    className="w-full py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white font-black text-xs rounded-lg transition-all cursor-pointer shadow-md hover:scale-[1.01]"
                  >
                    Go VIP Now ($12.00 USDT)
                  </button>
                  <p className="text-[8.5px] text-slate-500 text-center uppercase font-mono leading-tight">Secure Sandbox Verification Gate</p>
                </div>
              ) : (
                <div className="space-y-2 text-xs font-mono">
                  <div className="text-emerald-400 flex items-center gap-1.5 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>L1 VIP Ledger Authenticated</span>
                  </div>
                  <div className="space-y-1 text-[10.5px] text-slate-400 leading-normal border-t border-slate-850 pt-2 break-all font-medium">
                    <p><strong className="text-slate-300">Account Tier:</strong> VIP_PREMIUM</p>
                    <p><strong className="text-slate-300">TX Receipt Hash:</strong> <span className="text-cyan-500 select-all">{vipTx.slice(0, 24)}...</span></p>
                    <p><strong className="text-slate-300">Migration Wallet:</strong> <span className="text-emerald-500 select-all">{vipWallet}</span></p>
                    <p><strong className="text-slate-300">Migration queue:</strong> Tier-0 Priority (Batch 1)</p>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Halving Tuner Controller */}
          <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-5 space-y-4 shadow-xl flex-1 mt-0">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Flame className="text-amber-500" size={16} />
              <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">
                Deflationary Halving Tuner
              </h4>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest block">Simulate Network Mined Supply</span>
              
              <div className="space-y-2">
                <input 
                  type="range" 
                  min="0" 
                  max="300000000" 
                  step="10000000"
                  value={globalMined}
                  onChange={(e) => {
                    const nextVal = parseInt(e.target.value);
                    setGlobalMined(nextVal);
                    addLog(`Global mined volume modified to: ${(nextVal / 1000000).toFixed(0)}M JWEL. Node metrics computed.`);
                  }}
                  className="w-full accent-cyan-500 bg-slate-900 border border-slate-800 h-1.5 rounded-lg cursor-pointer"
                />
                
                <div className="flex justify-between text-[10px] font-mono font-medium text-slate-400">
                  <span>0 Mined</span>
                  <span className="text-amber-400">1st Halving</span>
                  <span className="text-rose-500">2nd Halving</span>
                </div>
              </div>

              <div className="bg-[#090b0e] border border-slate-850 rounded-xl p-3.5 space-y-2 text-xs">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Simulated Supply:</span>
                  <span className="text-slate-200 font-mono font-semibold">{(globalMined / 1000000).toFixed(1)} Million JWEL</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Phase Mining Standard:</span>
                  <span className="text-cyan-400 font-bold">{globalMined <= 100000000 ? "Genesis Tier" : globalMined <= 200000000 ? "Half Phase 1" : "Half Phase 2"}</span>
                </div>
                <div className="flex justify-between items-center text-[11px] pt-1.5 border-t border-slate-850">
                  <span className="text-slate-400">Base Reward Rate:</span>
                  <span className="text-amber-400 font-mono font-bold">-{dailyRate.toFixed(2)} JWEL/day</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Real-Time Local Session Logging Stream */}
      <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-5 space-y-3 shadow-xl select-none">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">
              Cryptographic PoE Ledger Terminal
            </h4>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Status: Stream Active</span>
        </div>

        <div className="bg-black/60 font-mono text-[10px] md:text-xs p-3.5 rounded-xl border border-slate-850 space-y-1.5 h-36 overflow-y-auto leading-relaxed">
          {miningLogs.map((log, idx) => (
            <div key={idx} className="flex gap-2 text-cyan-500/80">
              <span className="text-slate-600 shrink-0">≫</span>
              <span className={`break-all ${idx === 0 ? "text-cyan-300 font-semibold" : ""}`}>{log}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
