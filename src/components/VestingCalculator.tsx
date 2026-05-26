import { useState, useMemo } from "react";
import { PresaleStageDetail, RoleType, WhitelistProfile } from "../types";
import { AlertCircle, Calendar, CheckCircle, Shield, ShoppingCart, Info } from "lucide-react";

export default function VestingCalculator() {
  const [selectedStage, setSelectedStage] = useState<number>(1);
  const [selectedRole, setSelectedRole] = useState<RoleType>("general_participant");
  const [purchaseAmountUsd, setPurchaseAmountUsd] = useState<number>(500);

  // Stages definition based strictly on the Whitepaper
  const stages: PresaleStageDetail[] = [
    {
      stage: 1,
      name: "Stage 1: Seed",
      price: 0.01,
      allocatedTokens: 60000000,
      grossTargetUsd: 600000,
      vestingRuleDescription: "5% unlocked at Token Generation Event (TGE), 3-month cliff, 12-month linear monthly release.",
      tgeUnlockPercent: 5,
      cliffMonths: 3,
      linearMonths: 12,
      purchaseCapUsd: 1000,
    },
    {
      stage: 2,
      name: "Stage 2: Early Adopter",
      price: 0.05,
      allocatedTokens: 45000000,
      grossTargetUsd: 2250000,
      vestingRuleDescription: "10% unlocked at TGE, 1-month cliff, 6-month linear monthly release.",
      tgeUnlockPercent: 10,
      cliffMonths: 1,
      linearMonths: 6,
      purchaseCapUsd: 2500,
    },
    {
      stage: 3,
      name: "Stage 3: Growth",
      price: 0.15,
      allocatedTokens: 30000000,
      grossTargetUsd: 4500000,
      vestingRuleDescription: "20% unlocked at TGE, 0-month cliff, 4-month linear monthly release.",
      tgeUnlockPercent: 20,
      cliffMonths: 0,
      linearMonths: 4,
      purchaseCapUsd: 5000,
    },
    {
      stage: 4,
      name: "Stage 4: Public Launch",
      price: 0.50,
      allocatedTokens: 15000000,
      grossTargetUsd: 7500000,
      vestingRuleDescription: "40% unlocked at TGE, 0-month cliff, 2-month linear monthly release.",
      tgeUnlockPercent: 40,
      cliffMonths: 0,
      linearMonths: 2,
      purchaseCapUsd: 15000,
    },
  ];

  // Whitelist Roles based strictly on Section 5
  const whitelistProfiles: WhitelistProfile[] = [
    {
      id: "node_operator",
      name: "Testnet Node Operator",
      description: "Active server validator. Earned Priority Tier 1 Guaranteed access.",
      tier: "Tier 1 (Guaranteed Access)",
      stageAccess: "Stage 1 & Stage 2 Enabled (All Open)",
      purchaseCapUsd: 15000,
    },
    {
      id: "core_developer",
      name: "Core Infrastructure Builder",
      description: "Open-source developer. Earned Priority Tier 1 Guaranteed access.",
      tier: "Tier 1 (Guaranteed Access)",
      stageAccess: "Stage 1 & Stage 2 Enabled (All Open)",
      purchaseCapUsd: 15000,
    },
    {
      id: "project_moderator",
      name: "Ecosystem Moderator",
      description: "Ecosystem moderator. Earned Priority Tier 1 Guaranteed access.",
      tier: "Tier 1 (Guaranteed Access)",
      stageAccess: "Stage 1 & Stage 2 Enabled (All Open)",
      purchaseCapUsd: 15000,
    },
    {
      id: "active_community",
      name: "Community Whitelist Winner",
      description: "Winner of community lottery verification. Human verification passed.",
      tier: "Tier 2 (Lottery Access)",
      stageAccess: "Stage 1 & Stage 2 Enabled (All Open)",
      purchaseCapUsd: 15000,
    },
    {
      id: "general_participant",
      name: "General Public Participant",
      description: "Unverified wallet. Has permission to participate in Open Public Rounds.",
      tier: "Stage 3/4 Open Public Admission",
      stageAccess: "Only Stage 3 & Stage 4 Enabled",
      purchaseCapUsd: 15000,
    },
    {
      id: "malicious_bot",
      name: "Automated Sybil Bot",
      description: "Bot attempting multiple buyouts. Standard spam detection triggered.",
      tier: "Stage 3/4 Open Public Admission",
      stageAccess: "Restricted from Whitelist rounds (Stages 1 and 2)",
      purchaseCapUsd: 0,
    },
    {
      id: "whale",
      name: "Speculative Cap Whitelist Team",
      description: "High-capital investor subject to strict anti-dumping checks.",
      tier: "Stage 3/4 Open Public Admission",
      stageAccess: "Fully checked by Anti-whale Protocol limit tiers",
      purchaseCapUsd: 15000,
    },
  ];

  const activeStage = stages.find((s) => s.stage === selectedStage)!;
  const activeRoleProfile = whitelistProfiles.find((r) => r.id === selectedRole)!;

  // Determine whitelist eligibility for current stage
  const validationOutcome = useMemo(() => {
    const isEarlyStage = selectedStage === 1 || selectedStage === 2;
    const isTier1 = selectedRole === "node_operator" || selectedRole === "core_developer" || selectedRole === "project_moderator";
    const isTier2 = selectedRole === "active_community";
    const isEligibleForEarlyRound = isTier1 || isTier2;

    if (isEarlyStage && !isEligibleForEarlyRound) {
      if (selectedRole === "malicious_bot") {
        return {
          eligible: false,
          reason: "Critical Security Alarm: Bot-driven Sybil registry flagged. Wallet access blacklisted for secure Stage 1 & 2 rounds to protect decentralization.",
          maxAllowedUsd: 0,
        };
      }
      return {
        eligible: false,
        reason: "Whitelist Restriction: Seed & Early Adopter rounds require Tier 1 (Guaranteed) or Tier 2 (Lottery) cryptographic sign-off. Registration available for Stage 3 & 4.",
        maxAllowedUsd: 0,
      };
    }

    if (selectedRole === "malicious_bot") {
      return {
        eligible: false,
        reason: "Security Guard: Sybil bot patterns detected. Transaction blocked.",
        maxAllowedUsd: 0,
      };
    }

    // Apply strict stage-level anti-whale cap
    const originalStageCap = activeStage.purchaseCapUsd;
    let actualCap = originalStageCap;

    return {
      eligible: true,
      reason: null,
      maxAllowedUsd: actualCap,
    };
  }, [selectedStage, selectedRole, activeStage]);

  // Handle cap coercion
  const effectivePurchaseUsd = useMemo(() => {
    if (!validationOutcome.eligible) return 0;
    return Math.min(purchaseAmountUsd, validationOutcome.maxAllowedUsd);
  }, [purchaseAmountUsd, validationOutcome]);

  const purchasedTokensCount = useMemo(() => {
    if (effectivePurchaseUsd <= 0) return 0;
    return Math.floor(effectivePurchaseUsd / activeStage.price);
  }, [effectivePurchaseUsd, activeStage]);

  // Calculate vesting releases
  const vestingTimelineAndStats = useMemo(() => {
    if (purchasedTokensCount <= 0) {
      return {
        tgeUnlockedTokens: 0,
        cliffLockedTokens: 0,
        monthsList: [],
      };
    }

    const tgeUnlockedTokens = Math.floor((purchasedTokensCount * activeStage.tgeUnlockPercent) / 100);
    const cliffLockedTokens = purchasedTokensCount - tgeUnlockedTokens;
    const itemsCount = activeStage.linearMonths;
    const monthlyTokens = itemsCount > 0 ? Math.floor(cliffLockedTokens / itemsCount) : 0;

    const monthsList = [];
    let accumulatedUnlocked = tgeUnlockedTokens;

    // Month 0 (TGE)
    monthsList.push({
      monthLabel: "TGE (Month 0)",
      description: "Genesis Allocation",
      unlockedThisMonth: tgeUnlockedTokens,
      runningTotalUnlocked: accumulatedUnlocked,
      runningPercentage: activeStage.tgeUnlockPercent,
      phase: "TGE Release",
    });

    // Cliff months
    for (let c = 1; c <= activeStage.cliffMonths; c++) {
      monthsList.push({
        monthLabel: `Month ${c}`,
        description: `Cliff Period (Locked)`,
        unlockedThisMonth: 0,
        runningTotalUnlocked: accumulatedUnlocked,
        runningPercentage: Math.round((accumulatedUnlocked / purchasedTokensCount) * 100),
        phase: `Cliff Lock`,
      });
    }

    // Linear monthly discharge
    const startMonth = activeStage.cliffMonths + 1;
    const endMonth = activeStage.cliffMonths + activeStage.linearMonths;

    for (let m = startMonth; m <= endMonth; m++) {
      const isLast = m === endMonth;
      // Re-align on last month to adjust integer division remaining balances
      const monthCharge = isLast ? purchasedTokensCount - accumulatedUnlocked : monthlyTokens;
      accumulatedUnlocked += monthCharge;

      monthsList.push({
        monthLabel: `Month ${m}`,
        description: `Linear Release Unlocking`,
        unlockedThisMonth: monthCharge,
        runningTotalUnlocked: accumulatedUnlocked,
        runningPercentage: Math.round((accumulatedUnlocked / purchasedTokensCount) * 100),
        phase: `Monthly Unlock`,
      });
    }

    return {
      tgeUnlockedTokens,
      cliffLockedTokens,
      monthsList,
    };
  }, [purchasedTokensCount, activeStage]);

  return (
    <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-6 shadow-2xl space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <ShoppingCart className="text-emerald-500" size={22} id="cart-icon" />
          <h2 className="font-display font-bold text-lg text-white">Presale & Vesting Simulator</h2>
        </div>
        <span className="text-xs font-mono text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-900">
          Smart Contract Enforced
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Configuration Controls */}
        <div className="space-y-4">
          {/* Phase Picker */}
          <div>
            <label className="block text-xs font-mono text-slate-400 tracking-wider uppercase mb-2">
              Choose Presale Phase
            </label>
            <div className="grid grid-cols-2 gap-2" id="stages-selector-group">
              {stages.map((stg) => {
                const isSelected = selectedStage === stg.stage;
                return (
                  <button
                    id={`stage-card-${stg.stage}`}
                    key={stg.stage}
                    onClick={() => {
                      setSelectedStage(stg.stage);
                      // Auto scale initial values to safe bounds
                      if (purchaseAmountUsd > stg.purchaseCapUsd) {
                        setPurchaseAmountUsd(Math.floor(stg.purchaseCapUsd / 2));
                      }
                    }}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-emerald-950/20 border-emerald-500/80 text-white shadow-[0_0_15px_-3px_rgba(16,185,129,0.1)]"
                        : "bg-[#090b0e] border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/50"
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-200">{stg.name.split(":")[1]}</div>
                    <div className="flex justify-between items-baseline mt-2">
                      <span className="text-[10px] text-slate-400 font-mono">Price</span>
                      <strong className="text-sm font-mono text-white">${stg.price}</strong>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Profile Picker */}
          <div>
            <label className="block text-xs font-mono text-slate-400 tracking-wider uppercase mb-1.5 flex justify-between items-center">
              <span>Whitelist Wallet Character</span>
              <span className="text-[10px] text-slate-500 font-normal">Section 5 Compliance</span>
            </label>
            <select
              id="role-select"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as RoleType)}
              className="w-full bg-[#090b0e] border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 outline-none focus:border-cyan-500 transition-colors"
            >
              {whitelistProfiles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name} ({role.tier.split(" ")[0]})
                </option>
              ))}
            </select>
            <p className="text-[10px] text-slate-500 mt-1 italic leading-tight">
              {activeRoleProfile.description} Stages accessible: <strong className="text-slate-400">{activeRoleProfile.stageAccess}</strong>
            </p>
          </div>

          {/* Investment Input */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-mono text-slate-400 tracking-wider uppercase">
                Simulated Raise Investment (USD)
              </label>
              {validationOutcome.eligible && (
                <span className="text-[10px] font-mono text-red-400 bg-red-950/25 px-1.5 py-0.5 rounded">
                  Anti-Whale Cap: ${activeStage.purchaseCapUsd.toLocaleString()}
                </span>
              )}
            </div>

            {validationOutcome.eligible ? (
              <div className="space-y-3">
                <div className="flex gap-2 items-center">
                  <div className="relative flex-1">
                    <span className="absolute left-3.5 top-2 text-slate-500 font-mono text-sm leading-none">$</span>
                    <input
                      id="usd-input"
                      type="number"
                      min="10"
                      max={validationOutcome.maxAllowedUsd}
                      value={purchaseAmountUsd}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || 0;
                        setPurchaseAmountUsd(val);
                      }}
                      className="w-full bg-[#090b0e] border border-slate-850 rounded-xl pl-8 pr-4 py-2 text-sm font-mono text-white outline-none focus:border-emerald-500"
                    />
                  </div>
                  <span className="text-slate-400 text-sm font-mono">USD</span>
                </div>

                <div className="px-3 py-1.5 bg-[#080d14] rounded-lg border border-slate-850 flex justify-between text-xs font-mono items-center">
                  <span className="text-slate-400">Total Purchase Token Weight</span>
                  <span className="text-emerald-400 font-bold">{purchasedTokensCount.toLocaleString()} $JWEL</span>
                </div>

                <input
                  id="usd-range"
                  type="range"
                  min="10"
                  max={activeStage.purchaseCapUsd}
                  step="10"
                  value={Math.min(purchaseAmountUsd, activeStage.purchaseCapUsd)}
                  onChange={(e) => setPurchaseAmountUsd(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/30 flex gap-3 text-xs leading-relaxed text-red-300">
                <AlertCircle className="text-red-400 shrink-0 mt-0.5" size={16} />
                <p>{validationOutcome.reason}</p>
              </div>
            )}
          </div>
        </div>

        {/* Calculation Outcome Display */}
        <div className="bg-[#090b0f] border border-[#161d2a] rounded-xl p-4 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-xs font-mono text-slate-400 tracking-wider uppercase mb-2">
              Vesting Diagnostics
            </h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-[#0c0f14] p-3 rounded-lg border border-slate-850 select-none">
                <span className="text-[10px] text-slate-400 block font-mono">TGE Instant Unlock</span>
                <strong className="text-slate-100 text-lg font-mono">
                  {vestingTimelineAndStats.tgeUnlockedTokens.toLocaleString()}
                </strong>
                <span className="text-[10px] text-cyan-400 block font-mono mt-1">
                  {activeStage.tgeUnlockPercent}% at launch
                </span>
              </div>
              <div className="bg-[#0c0f14] p-3 rounded-lg border border-slate-850 select-none">
                <span className="text-[10px] text-slate-400 block font-mono">Vesting Escrow Locks</span>
                <strong className="text-slate-100 text-lg font-mono">
                  {vestingTimelineAndStats.cliffLockedTokens.toLocaleString()}
                </strong>
                <span className="text-[10px] text-purple-400 block font-mono mt-1">
                  {100 - activeStage.tgeUnlockPercent}% locked weight
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400 font-mono">
                <span>Vesting Model</span>
                <span className="text-slate-200">Continuous Smart Contract Escrow</span>
              </div>
              <div className="flex justify-between text-xs text-slate-400 font-mono">
                <span>Vesting Rules</span>
                <span className="text-slate-200 text-right shrink-0 max-w-[200px] leading-snug">
                  {activeStage.vestingRuleDescription.split(".")[0]}
                </span>
              </div>
              <div className="flex justify-between text-xs text-slate-400 font-mono">
                <span>Required Cliff Duration</span>
                <span className="text-slate-200 font-bold">
                  {activeStage.cliffMonths > 0 ? `${activeStage.cliffMonths} months` : "NO Cliff (0-cliff)"}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-850 text-xs">
            <div className="flex gap-2 items-start text-slate-400">
              <Info size={16} className="text-slate-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <strong className="text-slate-200 block">Listing Value Advantage</strong>
                <p className="leading-relaxed">
                  Assuming listing occurs at <strong className="text-emerald-400">$0.575</strong>, your simulated purchase would hold an opening valuation of <strong className="text-white">${(purchasedTokensCount * 0.575).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</strong> (representing immediate positive leverage).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Vesting Journey Map */}
      {purchasedTokensCount > 0 && (
        <div className="bg-slate-950/30 border border-slate-850 rounded-xl p-4 space-y-3">
          <label className="text-xs font-mono text-slate-400 tracking-wider uppercase mb-1 block">
            Vesting Milestone Map (Releases Tracker)
          </label>
          
          <div className="flex overflow-x-auto gap-4 py-2 px-1 min-w-full">
            {vestingTimelineAndStats.monthsList.map((m, idx) => {
              const isTge = idx === 0;
              const isCliff = m.phase.includes("Cliff");
              return (
                <div
                  key={idx}
                  className={`flex-shrink-0 w-36 p-3 rounded-lg border text-center relative flex flex-col justify-between ${
                    isTge
                      ? "bg-cyan-950/20 border-cyan-800/80"
                      : isCliff
                      ? "bg-red-950/10 border-red-950/60 text-slate-500"
                      : "bg-slate-900/40 border-slate-800"
                  }`}
                >
                  <div>
                    <span className="text-[10px] font-mono block text-slate-400">
                      {m.monthLabel}
                    </span>
                    <span className={`text-[10px] font-medium block mt-0.5 ${
                      isTge ? "text-cyan-400" : isCliff ? "text-red-400/80" : "text-emerald-400"
                    }`}>
                      {m.phase}
                    </span>
                  </div>

                  <div className="my-3 font-mono">
                    <span className="text-sm font-bold text-slate-200 block">
                      {m.unlockedThisMonth.toLocaleString()}
                    </span>
                    <span className="text-[9px] text-slate-500 block">Released JWEL</span>
                  </div>

                  <div className="border-t border-slate-900 pt-2 text-[10px] font-mono">
                    <span className="text-slate-400">Maturity Cumulative</span>
                    <span className="block font-bold text-slate-200 mt-0.5">
                      {m.runningPercentage}% ({m.runningTotalUnlocked.toLocaleString()})
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
