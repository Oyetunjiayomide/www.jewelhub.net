import { useState } from "react";
import { Copy, Check, Users, Shield, Link2, Coins, ArrowRight, Skull, Globe, Award, Sparkles, AlertTriangle } from "lucide-react";

interface ReferralUser {
  id: string;
  name: string;
  isBot: boolean;
  daysActive: number;
  status: "pending" | "released" | "flagged";
  joinedAt: string;
}

export default function ReferralSimulator() {
  const [userName, setUserName] = useState<string>("AlphaMiner");
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [walletBalance, setWalletBalance] = useState<number>(1200); // starts with some mock claimed tokens
  const [selectedDomain, setSelectedDomain] = useState<string>("jewelmine.app");
  const [ctaLog, setCtaLog] = useState<string>("Try clicking any Call-To-Action trigger button below.");

  // Referral Users Queue
  const [referrals, setReferrals] = useState<ReferralUser[]>([
    { id: "1", name: "OxCryptoX", isBot: false, daysActive: 3, status: "pending", joinedAt: "May 24, 2026" },
    { id: "2", name: "SpamBot_99", isBot: true, daysActive: 1, status: "flagged", joinedAt: "May 25, 2026" },
    { id: "3", name: "GeminiHustler", isBot: false, daysActive: 6, status: "pending", joinedAt: "May 25, 2026" },
    { id: "4", name: "L1VelocityFan", isBot: false, daysActive: 7, status: "released", joinedAt: "May 23, 2026" },
  ]);

  const referralLink = `https://${selectedDomain}/join?ref=${userName || "User123"}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDomainSelect = (domain: string) => {
    setSelectedDomain(domain);
  };

  const handleCtaClick = (buttonName: string) => {
    if (buttonName === "claim") {
      setCtaLog("🚀 Action Recieved: Onboarded user triggered 'Claim Your First Jewel' welcome process: Allocated Welcome 100 $JWEL!");
    } else if (buttonName === "mine") {
      setCtaLog("💎 Action Recieved: Engagement started! Node triggered 'Start Hourly Mining Now' hourly pulse session.");
    } else if (buttonName === "vault") {
      setCtaLog("🔒 Action Recieved: Vault connection verified! Authenticating high-throughput multi-sig cold ledger access keys.");
    }
  };

  // Simulate advancing the check-in timeline of referrees by 1 Day
  const handleAdvanceDay = () => {
    setReferrals((prev) =>
      prev.map((ref) => {
        if (ref.status === "released") return ref;
        if (ref.status === "flagged") return ref;

        // If it's a bot, flag it when trying to simulate checks past day 2
        if (ref.isBot && ref.daysActive >= 2) {
          return { ...ref, status: "flagged" };
        }

        const nextDays = ref.daysActive + 1;
        const nextStatus = nextDays >= 7 ? "pending" : ref.status; // wait for manual claim trigger at 7 days

        return {
          ...ref,
          daysActive: nextDays >= 7 ? 7 : nextDays,
          status: nextStatus,
        };
      })
    );
  };

  // Claim full 400 JWEL from a referred user that hit 7 days milestone
  const handleClaimReferral = (id: string, name: string) => {
    setReferrals((prev) =>
      prev.map((ref) => (ref.id === id ? { ...ref, status: "released" } : ref))
    );
    setWalletBalance((prev) => prev + 400);
    setCtaLog(`🎉 Milestone released! Transferred 400 $JWEL to your wallet for referring real active network node: ${name}.`);
  };

  // Reset demo
  const handleResetDemo = () => {
    setReferrals([
      { id: "1", name: "OxCryptoX", isBot: false, daysActive: 3, status: "pending", joinedAt: "May 24, 2026" },
      { id: "2", name: "SpamBot_99", isBot: true, daysActive: 1, status: "flagged", joinedAt: "May 25, 2026" },
      { id: "3", name: "GeminiHustler", isBot: false, daysActive: 6, status: "pending", joinedAt: "May 25, 2026" },
      { id: "4", name: "L1VelocityFan", isBot: false, daysActive: 7, status: "released", joinedAt: "May 23, 2026" },
    ]);
    setWalletBalance(1200);
    setCtaLog("Ecosystem demo reset. Re-initialized mock ledger data.");
  };

  // Statistics summaries
  const totalInvited = referrals.length;
  const pendingClaims = referrals.filter(r => r.daysActive >= 7 && r.status === "pending").length;
  const pendingAmt = referrals.filter(r => r.status === "pending").length * 400;
  const flaggedCount = referrals.filter(r => r.status === "flagged").length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Column - Referral Generator & Onboarding Custom Actions */}
        <div className="lg:col-span-2 space-y-6 flex flex-col justify-between">
          
          {/* Dashboard Generator Card */}
          <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-cyan-400">
                  <Link2 size={16} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-white">Viral Referral Link Generator</h3>
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Interactive Tokenomics Engine</p>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/40 border border-cyan-800/40 text-cyan-400 font-bold uppercase">
                Activity Locked
              </span>
            </div>

            {/* Custom inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Set Referral Tag</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value.replace(/[^a-zA-Z0-9]/g, ""))}
                  placeholder="e.g. VIPRef"
                  maxLength={15}
                  className="w-full bg-[#090b0e] border border-slate-800 focus:border-cyan-600 rounded-xl px-3 py-2 text-xs font-mono text-cyan-400 focus:outline-none"
                />
              </div>

              {/* Connected Active Domain Select block */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Connected Active Domain</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleDomainSelect("jewelmine.app")}
                    className={`px-3 py-2 text-[11px] font-mono font-bold rounded-xl border text-center transition-all cursor-pointer ${
                      selectedDomain === "jewelmine.app"
                        ? "bg-slate-900 border-cyan-700 text-cyan-400 font-extrabold"
                        : "bg-[#090b0e] border-slate-850 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    jewelmine.app
                  </button>
                  <button
                    onClick={() => handleDomainSelect("minejewel.com")}
                    className={`px-3 py-2 text-[11px] font-mono font-bold rounded-xl border text-center transition-all cursor-pointer ${
                      selectedDomain === "minejewel.com"
                        ? "bg-slate-900 border-cyan-700 text-cyan-400 font-extrabold"
                        : "bg-[#090b0e] border-slate-850 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    minejewel.com
                  </button>
                </div>
              </div>
            </div>

            {/* Live Referral Link Display */}
            <div className="bg-[#090b0e] border border-slate-850 rounded-xl p-4 flex items-center justify-between gap-4">
              <div className="flex-1 overflow-hidden">
                <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider">Your Personalized Win-Win Referral Link</span>
                <span className="text-xs md:text-sm text-amber-500 font-mono font-bold block truncate mt-1">
                  {referralLink}
                </span>
                <p className="text-[10px] text-slate-500 mt-1">
                  💡 Clicking earns your referee <strong className="text-emerald-400">100 $JWEL</strong>, and you <strong className="text-cyan-400">400 $JWEL</strong> upon milestone completion.
                </p>
              </div>

              <button
                onClick={handleCopyLink}
                className={`p-3 rounded-xl border shrink-0 transition-all cursor-pointer ${
                  copiedLink
                    ? "bg-emerald-600 border-emerald-500 text-white"
                    : "bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300"
                }`}
              >
                {copiedLink ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
          </div>

          {/* Interactive Call to Action Join Buttons Custom Board */}
          <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-6 space-y-4 shadow-xl select-none">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Globe className="text-amber-500" size={16} />
              <div>
                <h4 className="font-display font-bold text-sm text-white">Section 9.2 Call-to-Action Sandbox</h4>
                <p className="text-[10px] font-mono text-slate-500 uppercase">Live interaction testing playground</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Experience the customized value-driven onboarding layout designed for maximum mobile conversion. Tap to view transaction results:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <button
                onClick={() => handleCtaClick("claim")}
                className="p-3 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white text-xs font-bold rounded-xl transition-all shadow-md active:scale-95 text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>🚀 Claim Your First Jewel</span>
              </button>

              <button
                onClick={() => handleCtaClick("mine")}
                className="p-3 bg-[#090b0e] border border-slate-850 hover:border-slate-800 text-cyan-400 text-xs font-bold rounded-xl transition-all active:scale-95 text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>💎 Start Hourly Mining Now</span>
              </button>

              <button
                onClick={() => handleCtaClick("vault")}
                className="p-3 bg-slate-800 hover:bg-slate-705 text-slate-200 text-xs font-bold rounded-xl transition-all active:scale-95 text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>🔒 Join the Vault</span>
              </button>
            </div>

            {/* Dynamic Console log of the button sandbox */}
            <div className="bg-black/40 border border-slate-850 rounded-xl px-4 py-3 font-mono text-[11px] text-cyan-500 flex gap-2">
              <span className="text-slate-600 shrink-0">console:</span>
              <span className="leading-snug">{ctaLog}</span>
            </div>
          </div>

        </div>

        {/* Right Column - User Stats Ledger */}
        <div className="space-y-6 flex flex-col justify-between">
          
          {/* Wallet Integration box */}
          <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Coins className="text-emerald-400" size={16} />
              <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">
                Claim Wallet Assets
              </h4>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest block">Accumulated Balance</span>
              <div className="flex items-baseline gap-1 bg-[#090b0e] border border-slate-850 p-4 rounded-xl">
                <span className="text-3xl font-mono font-black text-emerald-400 block break-all leading-none">
                  {walletBalance}
                </span>
                <span className="text-xs font-sans font-extrabold text-slate-400">JWEL</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-850/40">
                <span className="text-slate-500 text-[9px] block uppercase">Total Referred</span>
                <span className="text-slate-200 font-mono font-bold text-sm block mt-0.5">{totalInvited}</span>
              </div>
              <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-850/40">
                <span className="text-slate-500 text-[9px] block uppercase">Earned Unclaimed</span>
                <span className="text-amber-500 font-mono font-bold text-sm block mt-0.5">{pendingClaims * 400} $JWEL</span>
              </div>
            </div>
          </div>

          {/* Premium domain structure explanations */}
          <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-5 space-y-4 shadow-xl flex-1 mt-0 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <Globe className="text-cyan-400" size={16} />
                <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">
                  Section 9.1 Premium Domains
                </h4>
              </div>

              <div className="space-y-2.5">
                <div 
                  onClick={() => handleDomainSelect("jewelnet.io")}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    selectedDomain === "jewelnet.io" || selectedDomain === "jewelnetwork.org"
                      ? "bg-[#090b0e] border-cyan-700 text-white"
                      : "bg-[#0c1015]/40 border-slate-850 hover:border-slate-800"
                  }`}
                >
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="font-bold text-slate-200">jewelnet.io</span>
                    <span className="text-[10px] text-cyan-400">9.8/10 Brand Match</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                    Designed for technical hosting, documentation listings (Whitepapers), official audit certification releases, and dynamic landing portals.
                  </p>
                </div>

                <div 
                  onClick={() => handleDomainSelect("jewelmine.app")}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    selectedDomain === "jewelmine.app" || selectedDomain === "minejewel.com"
                      ? "bg-[#090b0e] border-cyan-700 text-white"
                      : "bg-[#0c1015]/40 border-slate-850 hover:border-slate-800"
                  }`}
                >
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="font-bold text-slate-200">jewelmine.app</span>
                    <span className="text-[10px] text-emerald-400 animate-pulse">Recommended</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                    Dedicated uniquely to high-speed client-facing Web3 mining portals, referral checks, and instant claimant widgets.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handleResetDemo}
              className="w-full mt-4 py-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[10px] font-mono text-slate-450 hover:text-slate-300 rounded-xl transition-all cursor-pointer"
            >
              Reset Simulation States
            </button>
          </div>

        </div>

      </div>

      {/* Referred Nodes Activity Ledger (Section 10 anti-fraud demonstration) */}
      <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-6 space-y-6 shadow-xl select-none">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-slate-900 border border-slate-850 text-cyan-400 rounded-xl">
              <Users size={18} />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-white flex items-center gap-2">
                <span>Referred Nodes Activity Queue (Anti-Fraud)</span>
                {flaggedCount > 0 && (
                  <span className="px-2 py-0.5 rounded bg-amber-950/60 border border-amber-900/60 text-amber-500 font-mono text-[9px] font-bold uppercase tracking-widest flex items-center gap-1">
                    <Skull size={10} className="animate-bounce" />
                    <span>{flaggedCount} Bot Isolated</span>
                  </span>
                )}
              </h3>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                Section 10.1 Active Check-in tracker (Requires 7 Active check-in days/cycles for reward release)
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <button
              onClick={handleAdvanceDay}
              className="flex items-center gap-2 px-4.5 py-2.5 bg-[#090b0e] border border-slate-850 hover:border-slate-800 text-xs font-mono font-bold text-cyan-400 hover:text-white rounded-xl transition-all shadow-sm cursor-pointer"
              title="Advances referred node Check-In days tracker by 1 for validation test"
            >
              <ArrowRight size={14} className="animate-pulse" />
              <span>Simulate 1 Active Mining Day Pulse</span>
            </button>
          </div>
        </div>

        {/* Warning card for bots */}
        <div className="bg-[#1e1515]/30 border border-red-950/40 rounded-xl px-4 py-3 flex gap-3 text-xs leading-relaxed text-slate-350">
          <AlertTriangle className="text-red-400 mt-0.5 shrink-0" size={16} />
          <div>
            <span className="font-mono font-bold text-slate-200 tracking-wide uppercase text-[10px] block">Security Isolation Shield Active</span>
            <p className="text-slate-400 text-[11px] mt-0.5 leading-relaxed">
              If a referred account is marked as <strong className="text-slate-300">Bot Suspect</strong> (failed behavioral patterns), the contract locks their token balance and rejects releasing any invitation milestone bonuses (500 $JWEL split is canceled).
            </p>
          </div>
        </div>

        {/* Queue List of referred nodes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {referrals.map((ref) => {
            const hasMetMilestone = ref.daysActive >= 7;

            return (
              <div 
                key={ref.id} 
                className={`p-4 rounded-xl border flex flex-col justify-between gap-4 transition-all ${
                  ref.status === "released"
                    ? "bg-[#090c0f]/80 border-cyan-950 text-slate-400"
                    : ref.status === "flagged"
                    ? "bg-[#180f10]/80 border-red-950/60 text-slate-400"
                    : "bg-[#0c1015] border-slate-850"
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <h5 className="font-bold text-slate-200 flex items-center gap-1.5 leading-none">
                      <span>{ref.name}</span>
                      {ref.isBot && <span className="text-[9px] font-mono font-bold text-red-400 uppercase bg-red-950/40 p-0.5 px-1.5 border border-red-900/40 rounded">Bot Pattern</span>}
                    </h5>
                    <span className="text-[9px] text-slate-500 font-mono block mt-1">Joined: {ref.joinedAt}</span>
                  </div>

                  {ref.status === "released" ? (
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-900 uppercase font-bold tracking-wider">
                      Bonus Claimed
                    </span>
                  ) : ref.status === "flagged" ? (
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-red-950/60 text-red-400 border border-red-900/60 uppercase font-semibold tracking-wider flex items-center gap-0.5">
                      <Skull size={10} /> Flagged
                    </span>
                  ) : (
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-amber-950/45 text-amber-500 border border-amber-900/40 uppercase font-semibold tracking-wider">
                      {ref.daysActive}/7 Verification Days
                    </span>
                  )}
                </div>

                {/* Progress bar and milestone */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] font-mono text-slate-500">
                    <span>PoE Active check-ins</span>
                    <span>{hasMetMilestone ? "Milestone Unlocked!" : `Needs ${7 - ref.daysActive} more active pulses`}</span>
                  </div>
                  <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-300 ${
                        ref.status === "flagged" ? "bg-red-500" : hasMetMilestone ? "bg-emerald-400 animate-pulse" : "bg-cyan-500"
                      }`}
                      style={{ width: `${(ref.daysActive / 7) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Actions inside referred node */}
                <div className="flex justify-between items-center pt-2 border-t border-slate-850/50">
                  <div className="text-[10px] text-slate-500 font-mono">
                    {ref.status === "flagged" ? (
                      <span className="text-red-400">Locked permanently.</span>
                    ) : ref.status === "released" ? (
                      <span className="text-slate-550">Released split (400Inv / 100Ref).</span>
                    ) : (
                      <span>Vesting Pending Action</span>
                    )}
                  </div>

                  {ref.status === "pending" && (
                    <button
                      onClick={() => handleClaimReferral(ref.id, ref.name)}
                      disabled={!hasMetMilestone}
                      className={`px-3 py-1.5 text-[10px] font-mono font-bold text-white rounded-lg cursor-pointer transition-all disabled:opacity-30 disabled:cursor-not-allowed ${
                        hasMetMilestone
                          ? "bg-emerald-600 hover:bg-emerald-500 shadow-md shadow-emerald-950/30"
                          : "bg-slate-900 border border-slate-850 text-slate-400"
                      }`}
                    >
                      {hasMetMilestone ? "Release 400 $JWEL Bonus" : "Locked (Need Day 7)"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
