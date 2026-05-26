import { useState, useEffect, useRef } from "react";
import { BookOpen, ChevronRight, FileText, FileCode2, BookMarked, Layers, Award, ShieldAlert, Copy, Check, Wallet, AlertTriangle } from "lucide-react";

interface SectionItem {
  id: string;
  title: string;
  subSections?: { id: string; title: string }[];
}

export default function WhitepaperReader() {
  const [activeSection, setActiveSection] = useState<string>("executive-summary");
  const [copied, setCopied] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const sections: SectionItem[] = [
    { id: "executive-summary", title: "1. Executive Summary" },
    {
      id: "system-architecture",
      title: "2. System Architecture",
      subSections: [
        { id: "gas-fees", title: "2.1 Ecosystem Gas & Fees" },
        { id: "tiered-staking", title: "2.2 Tiered Staking & Accounts" },
        { id: "velocity-burn", title: "2.3 Systemic Deflation (Velocity Burn) " },
        { id: "governance", title: "2.4 Ecosystem Governance" },
      ],
    },
    { id: "tokenomics", title: "3. Tokenomics & Allocations" },
    { id: "presale-architecture", title: "4. Structured Presale Stages" },
    {
      id: "whitelist-economy",
      title: "5. Whitelist & Anti-Whale Protocol",
      subSections: [
        { id: "priority-tiers", title: "5.1 Whitelist Priority Tiers" },
        { id: "purchase-caps", title: "5.2 Dynamic Purchase Cap Control" },
      ],
    },
    {
      id: "liquidity-framework",
      title: "6. Listing & Liquidity Framework",
      subSections: [
        { id: "capital-splitting", title: "6.1 Programmatic Capital Splitting" },
        { id: "listing-pricing", title: "6.2 Initial Listing & Floor Pricing" },
        { id: "time-locked-security", title: "6.3 Time-Locked Protection Escrow" },
      ],
    },
    {
      id: "purchase-system",
      title: "7. Token Purchase System",
      subSections: [
        { id: "deposit-address", title: "7.1 Official Presale Address" },
        { id: "purchase-workflow", title: "7.2 Step-by-Step Workflow" },
        { id: "system-safeguards", title: "7.3 Safeguards & Anti-Whale" },
      ],
    },
    {
      id: "mining-ecosystem",
      title: "8. Programmatic Daily Mining Ecosystem",
      subSections: [
        { id: "hourly-allocations", title: "8.1 1-Token-Per-Day Rule" },
        { id: "proof-of-engagement", title: "8.2 Proof-of-Engagement Mechanics" },
        { id: "halving-schedule", title: "8.3 Long-Term Halving Schedule" },
      ],
    },
    {
      id: "domain-infrastructure",
      title: "9. Digital Domain & Web Infrastructure",
      subSections: [
        { id: "domains", title: "9.1 Premium Domain Recommendations" },
        { id: "cta-onboarding", title: "9.2 Call to Action Join Triggers" },
      ],
    },
    {
      id: "referral-protocol",
      title: "10. 500 JWEL Viral Referral Protocol",
      subSections: [
        { id: "anti-fraud-referral", title: "10.1 Activity-Locked Anti-Fraud Rules" },
        { id: "win-win-split", title: "10.2 Win-Win Dynamic Incentive Split" },
      ],
    },
    {
      id: "web-navigation",
      title: "11. Web Navigation Flow Architecture",
      subSections: [
        { id: "paths", title: "11.1 Core Decentralized Landing Paths" },
      ],
    },
  ];

  const handleCopyAddress = () => {
    navigator.clipboard.writeText("0x7539246cF27d9657b0761b15bad5D6130091612F");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollIntoSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sticky Table of Contents Outline (Left Side) */}
      <aside className="w-full lg:w-72 shrink-0">
        <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-4 sticky top-4 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <BookMarked className="text-cyan-400" size={18} />
            <h3 className="font-display font-semibold text-sm text-white uppercase tracking-wider">
              Document Index
            </h3>
          </div>

          <nav className="space-y-1 text-xs">
            {sections.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <div key={sec.id} className="space-y-1">
                  <button
                    onClick={() => scrollIntoSection(sec.id)}
                    className={`w-full text-left py-2 px-3 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                      isActive
                        ? "bg-slate-900 text-cyan-400 font-semibold"
                        : "text-slate-400 hover:bg-slate-950 hover:text-slate-200"
                    }`}
                  >
                    <span>{sec.title}</span>
                    <ChevronRight size={12} className={isActive ? "text-cyan-400" : "text-slate-600"} />
                  </button>

                  {/* Render Subsections */}
                  {sec.subSections && (
                    <div className="pl-4 space-y-0.5 borderline-left border-slate-800/60 leading-relaxed mb-2">
                      {sec.subSections.map((sub) => {
                        const isSubActive = activeSection === sub.id;
                        return (
                          <button
                            key={sub.id}
                            onClick={() => scrollIntoSection(sub.id)}
                            className={`w-full text-left py-1 px-2.5 rounded text-[11px] block transition-colors cursor-pointer ${
                              isSubActive
                                ? "text-cyan-400 font-semibold bg-slate-900/50"
                                : "text-slate-500 hover:text-slate-300"
                            }`}
                          >
                            {sub.title}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-slate-850 text-[10px] text-slate-500 flex justify-between font-mono">
            <span>Status: Final V1.0</span>
            <span>May 2026</span>
          </div>
        </div>
      </aside>

      {/* Main Whitepaper Text Flow (Right Side) */}
      <div className="flex-1 bg-[#0f131a] border border-[#1e293b] rounded-2xl p-6 md:p-8 space-y-12 shadow-2xl overflow-hidden leading-relaxed max-w-4xl">
        
        {/* Paper title banner */}
        <div className="border-b border-slate-800 pb-6 text-center lg:text-left select-none">
          <div className="flex items-center justify-center lg:justify-start gap-2.5 text-cyan-400 text-xs font-mono mb-2 uppercase tracking-widest">
            <FileCode2 size={16} />
            <span>Layer-1 Ecosystem Technical Standard Specifications</span>
          </div>
          <h1 className="font-display font-extrabold text-2xl md:text-3xl text-white tracking-tight leading-tight">
            Jewel Network ($JWEL) Technical Whitepaper
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-3 uppercase tracking-wider flex justify-center lg:justify-start gap-4 flex-wrap">
            <span><strong>Version:</strong> 1.0</span>
            <span><strong>Date:</strong> May 2026</span>
            <span><strong>Classification:</strong> High-Throughput L1 Protocol</span>
          </p>
        </div>

        {/* 1. Executive Summary */}
        <section id="executive-summary" className="space-y-4 pt-4">
          <h2 className="text-lg font-display font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <span className="text-cyan-500">1.</span> Executive Summary
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed text-justify">
            The <strong className="text-cyan-400 font-semibold">Jewel Network (JWEL)</strong> is an ultra-fast, highly scalable, and decentralized blockchain architecture engineered from the ground up to support high-frequency ecosystem transactions, specialized digital asset marketplaces, and secure peer-to-peer economic frameworks.
          </p>
          <div className="bg-slate-950/45 p-4 rounded-xl border border-slate-850 text-xs leading-relaxed text-slate-400 space-y-2">
            <span className="text-cyan-400 font-bold uppercase tracking-wider block text-[10px] font-mono">The Structural Problem</span>
            Traditional blockchain networks suffer from volatile gas patterns and unstable economic distributions which frequently results in early investor dumpings, sudden supply deluges, and long-term project collapse. Jewel Network solves this fundamental flaw by engineering a closed-loop, deflationary token economy.
          </div>
          <p className="text-slate-300 text-sm text-justify">
            By combining a strictly capped total supply of <strong className="text-white">1,000,000,000 JWEL tokens</strong> with a structured, multi-tier presale funding framework, a mandatory smart-contract vesting protocol, and aggressive utility-driven demand mechanics, Jewel Network establishes an environment optimized for sustainable, long-term asset appreciation.
          </p>
        </section>

        {/* 2. System Architecture & Core Utility */}
        <section id="system-architecture" className="space-y-6 pt-4">
          <h2 className="text-lg font-display font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <span className="text-cyan-500">2.</span> System Architecture & Core Utility
          </h2>
          <p className="text-slate-300 text-sm">
            The JWEL token serves as the foundational fuel, governance mechanism, and economic medium of exchange across all native applications, decentralized applications (dApps), and integration platforms built atop the Jewel Network.
          </p>

          {/* ASCII Scheme Block */}
          <div className="bg-black/40 p-3.5 rounded-xl border border-slate-850 font-mono text-[9px] md:text-xs overflow-x-auto text-cyan-400 leading-snug">
            {`                  ┌───────────────────────────────────────┐
                  │       JEWEL NETWORK ECOSYSTEM         │
                  └───────────────────┬───────────────────┘
                                      │
         ┌────────────────────────────┼────────────────────────────┐
         ▼                            ▼                            ▼
┌──────────────────┐        ┌──────────────────┐        ┌──────────────────┐
│   NETWORK GAS    │        │  TIERED STAKING  │        │ DEFLATIONARY     │
│   & TRANSACTIONS │        │  & ACCOUNTS      │        │ BUYBACK & BURN   │
├──────────────────┤        ├──────────────────┤        ├──────────────────┤
│ All gas fees paid│        │ Holding threshold│        │ 10% of network   │
│ in $JWEL.        │        │ unlock premium   │        │ fees permanently │
│ Scaled for low micro-tx.  │ reduced tx fees  │        │ destroyed from   │
└──────────────────┘        └──────────────────┘        └──────────────────┘`}
          </div>

          {/* 2.1 Gas & TX fees */}
          <div id="gas-fees" className="space-y-2 pl-3 border-l-2 border-slate-800">
            <h3 className="font-semibold text-sm text-slate-100">
              2.1 Ecosystem Gas & Transaction Fees
            </h3>
            <p className="text-slate-300 text-xs leading-relaxed text-justify">
              Every smart contract execution, balance transfer, and asset settlement within the ecosystem requires processing power, which is compensated using JWEL. The base gas tariff dynamically scales to remain predictably low for micro-transactions, preventing network congestion while guaranteeing validator compensation.
            </p>
          </div>

          {/* 2.2 Tiered Staking */}
          <div id="tiered-staking" className="space-y-2 pl-3 border-l-2 border-slate-800">
            <h3 className="font-semibold text-sm text-slate-100">
              2.2 Tiered Staking & Premium Account Ecosystem
            </h3>
            <p className="text-slate-300 text-xs leading-relaxed">
              Users who commit and stake their JWEL into the protocol's liquidity escrow lockups unlock systemic tier rewards:
            </p>
            <ul className="list-disc list-inside text-xs text-slate-400 pl-2 space-y-1">
              <li><strong className="text-slate-200">Fee Reduction:</strong> Lower protocol service charges down to 0% across secondary platform operations.</li>
              <li><strong className="text-slate-200">Priority Matching:</strong> Access to accelerated transaction routing pools for high-volume peer-to-peer trading.</li>
              <li><strong className="text-slate-200">Premium Asset Discovery:</strong> Exclusive structural indexing tools for advanced account analytics, market metrics, and transaction auditing.</li>
            </ul>
          </div>

          {/* 2.3 Velocity Burn */}
          <div id="velocity-burn" className="space-y-2 pl-3 border-l-2 border-slate-800">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 className="font-semibold text-sm text-slate-100">
                2.3 Systemic Deflation: The Velocity Burn
              </h3>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-950/40 text-amber-400 border border-amber-900/40">Deflationary</span>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed text-justify">
              To combat systemic inflation, Jewel Network integrates a programmatic <strong className="text-cyan-400 font-semibold font-mono">Velocity Burn Protocol</strong>. Exactly <strong className="text-white">10% of all network transaction fees</strong> processed by the protocol are hard-routed directly into a verified null-address (<span className="text-slate-400 font-mono">0x000000000000000000000000000000000000dead</span>). This mechanism reduces the circulating pool over time, generating an algorithmic supply crunch relative to ecosystem network velocity.
            </p>
          </div>

          {/* 2.4 Governance */}
          <div id="governance" className="space-y-2 pl-3 border-l-2 border-slate-800">
            <h3 className="font-semibold text-sm text-slate-100">
              2.4 Ecosystem Governance
            </h3>
            <p className="text-slate-300 text-xs leading-relaxed text-justify">
              JWEL holders govern network parameter changes through a decentralized autonomous framework. Voting weight scales quadratically based on the volume of tokens locked and the continuous duration of user staking terms, discouraging short-term voting acquisition attempts.
            </p>
          </div>
        </section>

        {/* 3. Tokenomics & Allocations */}
        <section id="tokenomics" className="space-y-6 pt-4">
          <h2 className="text-lg font-display font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <span className="text-cyan-500">3.</span> Tokenomics & Allocations
          </h2>
          <p className="text-slate-300 text-sm">
            The token economy is fundamentally bounded by a hard cap. No minting functions exist within the core protocol smart contract, making the maximum total supply structurally immutable.
          </p>

          <div className="bg-[#090b0e] border border-slate-800 p-4 rounded-xl flex items-center gap-4 text-xs">
            <div className="p-3 bg-slate-900 rounded-lg text-emerald-400 font-bold border border-slate-850 font-mono text-center min-w-[120px]">
              1,000,000,000
              <span className="block text-[10px] text-slate-500 font-normal">Capped Hard Supply</span>
            </div>
            <p className="text-slate-400 leading-snug">
              Smart contract parameters block any multi-sign mint structures. Mint functions are deprecated and completely omitted from compiling schemas.
            </p>
          </div>

          {/* ASCII Scheme Block */}
          <div className="bg-black/40 p-3.5 rounded-xl border border-slate-850 font-mono text-[9px] md:text-xs overflow-x-auto text-cyan-400 leading-snug">
            {`               ┌───────────────────────────────────────────────────┐
               │    TOTAL FIXED SUPPLY: 1,000,000,000 $JWEL        │
               └─────────────────────────┬─────────────────────────┘
                                         │
    ┌───────────────┬────────────────────┼───────────────┬──────────────────┐
    ▼               ▼                    ▼               ▼                  ▼
┌──────────────┐┌──────────────┐   ┌──────────────┐┌──────────────┐   ┌──────────────┐
│  ECOSYSTEM   ││   PRESALE    │   │ LIQUIDITY &  ││ TEAM & CORE  │   │  TREASURY    │
│  & REWARDS   ││  DISTRIB.   │   │  MARKETING   ││  ADVISORS    │   │  RESERVE     │
├──────────────┤├──────────────┤   ├──────────────┤├──────────────┤   ├──────────────┤
│ 45%          ││ 15%          │   │ 15%          ││ 15%          │   │ 10%          │
│ 450,000,000  ││ 150,000,000  │   │ 150,000,000  ││ 150,000,000  │   │ 100,000,000  │
└──────────────┘└──────────────┘   └──────────────┘└──────────────┘   └──────────────┘`}
          </div>

          <div className="space-y-3.5 text-xs text-slate-300 leading-relaxed">
            <div className="flex gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0" />
              <p>
                <strong className="text-slate-150">Ecosystem Incentives & Staking Rewards (45%):</strong> Distributed algorithmically over a 10-year release horizon to fund network node staking, developer building grants, and active platform user distributions.
              </p>
            </div>
            <div className="flex gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
              <p>
                <strong className="text-slate-150">Presale Distribution (15%):</strong> Allocated across four distinct capital fundraising stages to seed early-stage development and bootstrap initial market distribution.
              </p>
            </div>
            <div className="flex gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-1.5 shrink-0" />
              <p>
                <strong className="text-slate-150">Liquidity & Marketing Ecosystem (15%):</strong> Reserved exclusively for Centralized Exchange (CEX) listings, DEX automatic market makers, global marketing expansions, and community growth pools.
              </p>
            </div>
            <div className="flex gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 shrink-0" />
              <p>
                <strong className="text-slate-150">Team & Core Advisors (15%):</strong> Locked cryptographically via smart contract for a mandatory 12-month cliff followed by a 36-month linear unlock.
              </p>
            </div>
            <div className="flex gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
              <p>
                <strong className="text-slate-150">Treasury Reserve (10%):</strong> Emergency network protocol capital managed by governance votes to handle strategic operational expansions.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Structured Presale Architecture (Stages 1–4) */}
        <section id="presale-architecture" className="space-y-4 pt-4">
          <h2 className="text-lg font-display font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <span className="text-cyan-500">4.</span> Structured Presale Architecture (Stages 1–4)
          </h2>
          <p className="text-slate-300 text-sm mb-4">
            To prevent trading manipulation and maximize capital efficiency, the public entry phase is segmented into four sequential stages. A strict, smart-contract-enforced vesting schedule ensures early-stage buyers cannot instantly capitalize on their discount at public listing, protecting late-stage buyers.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-350 border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-200">
                  <th className="py-2.5 pr-2">round phase</th>
                  <th className="py-2.5">price</th>
                  <th className="py-2.5 text-right">tokens</th>
                  <th className="py-2.5 text-right">target (USD)</th>
                  <th className="py-2.5 px-4">lock structure</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                <tr>
                  <td className="py-3 font-semibold text-slate-100">Stage 1: Seed</td>
                  <td className="py-3 font-mono font-bold text-cyan-400">$0.01</td>
                  <td className="py-3 text-right font-mono">60,000,000</td>
                  <td className="py-3 text-right font-mono">$600,000</td>
                  <td className="py-3 text-xs pl-4 leading-normal text-slate-400">
                    5% unlock TGE, 3-mo cliff, 12-mo linear release. Max $1,000 buy.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 font-semibold text-slate-100">Stage 2: Early Adopter</td>
                  <td className="py-3 font-mono font-bold text-cyan-400">$0.05</td>
                  <td className="py-3 text-right font-mono">45,000,000</td>
                  <td className="py-3 text-right font-mono">$2,250,000</td>
                  <td className="py-3 text-xs pl-4 leading-normal text-slate-400">
                    10% unlock TGE, 1-mo cliff, 6-mo linear release. Max $2,500 buy.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 font-semibold text-slate-100">Stage 3: Growth</td>
                  <td className="py-3 font-mono font-bold text-cyan-400">$0.15</td>
                  <td className="py-3 text-right font-mono">30,000,000</td>
                  <td className="py-3 text-right font-mono">$4,500,000</td>
                  <td className="py-3 text-xs pl-4 leading-normal text-slate-400">
                    20% unlock TGE, 0-mo cliff, 4-mo linear release. Max $5,000 buy.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 font-semibold text-slate-100">Stage 4: Public Launch</td>
                  <td className="py-3 font-mono font-bold text-cyan-400">$0.50</td>
                  <td className="py-3 text-right font-mono">15,000,000</td>
                  <td className="py-3 text-right font-mono">$7,500,000</td>
                  <td className="py-3 text-xs pl-4 leading-normal text-slate-400">
                    40% unlock TGE, 0-mo cliff, 2-mo linear release. Max $15,000 buy.
                  </td>
                </tr>
                <tr className="font-bold border-t border-slate-750 text-slate-100 bg-slate-900/40">
                  <td className="py-2.5">total rounds</td>
                  <td className="py-2.5">—</td>
                  <td className="py-2.5 text-right font-mono">150,000,000</td>
                  <td className="py-2.5 text-right font-mono">$14,850,000</td>
                  <td className="py-2.5 px-4 text-emerald-400 font-mono text-[10px] uppercase">
                    100% smart contract locked
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. Whitelist Economy & Anti-Whale Protocol */}
        <section id="whitelist-economy" className="space-y-4 pt-4">
          <h2 className="text-lg font-display font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <span className="text-cyan-500">5.</span> Whitelist Economy & Anti-Whale Protocol
          </h2>
          <p className="text-slate-300 text-sm text-justify">
            Uncontrolled capitalization by high-net-worth individual entities ("whales") presents a central risk to decentralized distribution models. Jewel Network implements a cryptographic whitelist engine to preserve a balanced economic footprint.
          </p>

          <div id="priority-tiers" className="space-y-3 pl-3 border-l-2 border-slate-800">
            <h3 className="font-semibold text-sm text-slate-100">
              5.1 Whitelist Priority Tiers
            </h3>
            <p className="text-slate-300 text-xs text-justify">
              Access to Stage 1 and Stage 2 pricing tiers requires verifiable network participant registration, divided into distinct programmatic groups:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
              <div className="bg-[#090b0e] border border-slate-850 p-3 rounded-lg">
                <strong className="text-cyan-400 block font-mono">Tier 1 (Guaranteed Access)</strong>
                <p className="text-slate-400 text-[11px] mt-1">
                  Awarded to active technical testnet node operators, open-source core ecosystem developers, and project moderators.
                </p>
              </div>
              <div className="bg-[#090b0e] border border-slate-850 p-3 rounded-lg">
                <strong className="text-cyan-400 block font-mono">Tier 2 (Lottery Access)</strong>
                <p className="text-slate-400 text-[11px] mt-1">
                  Granted via off-chain engagement tasks and on-chain verification milestones, verifying human participation and preventing bot-driven network buyouts.
                </p>
              </div>
            </div>
          </div>

          <div id="purchase-caps" className="space-y-2 pl-3 border-l-2 border-slate-800 pt-2">
            <h3 className="font-semibold text-sm text-slate-100">
              5.2 Dynamic Purchase Cap Control
            </h3>
            <p className="text-slate-300 text-xs text-justify">
              As defined in the <em>Presale Phase Matrix</em>, purchase limits scale dynamically alongside tier escalation. Setting low, rigid entry boundaries during early-stage distribution ensures that Stage 1 tokens are distributed across thousands of distinct individual stakeholders rather than concentrated within a few wallets.
            </p>
          </div>
        </section>

        {/* 6. Public Listing & Liquidity Security Framework */}
        <section id="liquidity-framework" className="space-y-4 pt-4">
          <h2 className="text-lg font-display font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <span className="text-cyan-500">6.</span> Public Listing & Liquidity Security Framework
          </h2>

          {/* ASCII Scheme Block */}
          <div className="bg-black/40 p-3.5 rounded-xl border border-slate-850 font-mono text-[9px] md:text-xs overflow-x-auto text-cyan-400 leading-snug">
            {`                          ┌────────────────────────┐
                          │ TOTAL PRESALE REVENUE  │
                          │      $14,850,000       │
                          └───────────┬────────────┘
                                      │
                 ┌────────────────────┴────────────────────┐
                 ▼                                         ▼
   ┌───────────────────────────┐             ┌───────────────────────────┐
   │  LOCKED DEX LIQUIDITY     │             │ ECOSYSTEM DEPLOYMENT FUND │
   │  40% ($5,940,000)         │             │ 60% ($8,910,000)          │
   ├───────────────────────────┤             ├───────────────────────────┤
   │ Paired with USDT/USDC in  │             │ Funds node development,   │
   │ an immutable time-lock    │             │ smart contract audits,    │
   │ contract for 24 months.   │             │ and ongoing engineering.  │
   └───────────────────────────┘             └───────────────────────────┘`}
          </div>

          <p className="text-slate-300 text-xs">
            To establish permanent market confidence at the conclusion of Stage 4, the deployment contract enforces the following strict rules:
          </p>

          <div id="capital-splitting" className="space-y-2 pl-3 border-l-2 border-slate-800">
            <h3 className="font-semibold text-sm text-slate-100">
              6.1 Programmatic Capital Splitting
            </h3>
            <p className="text-slate-300 text-xs text-justify">
              From the <strong className="text-white">$14,850,000</strong> raised across the four presale rounds, exactly <strong className="text-white">40% ($5,940,000)</strong> is automatically routed into a permanent Liquidity Provisioning Smart Contract. The remaining 60% is directed into the operational multi-signature development pool to fund audits, systems engineering, and node distribution.
            </p>
          </div>

          <div id="listing-pricing" className="space-y-2 pl-3 border-l-2 border-slate-800">
            <h3 className="font-semibold text-sm text-slate-100">
              6.2 Initial Public Listing Pricing
            </h3>
            <p className="text-slate-300 text-xs text-justify">
              The official automated market maker (AMM) listing on Decentralized Exchanges (e.g., Uniswap v3 / PancakeSwap) and partner Centralized Exchanges will be initialized at an entry price of <strong className="text-emerald-400">$0.55 to $0.60</strong>.
            </p>
            <ul className="list-disc list-inside text-[11px] text-slate-400 pl-2 space-y-1 text-justify">
              <li>This pricing model ensures Stage 4 public round participants enter immediate positive valuation on open markets.</li>
              <li>It prevents cross-tier arbitrage selling from crashing early market charts.</li>
            </ul>
          </div>

          <div id="time-locked-security" className="space-y-2 pl-3 border-l-2 border-slate-800">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 className="font-semibold text-sm text-slate-100">
                6.3 Time-Locked Liquidity Protection
              </h3>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-teal-950/45 text-teal-400 border border-teal-900/40">Secured</span>
            </div>
            <p className="text-slate-300 text-xs text-justify">
              The 5,940,000 liquidity allocation is paired directly with stablecoin assets (USDT/USDC) and routed to an immutable, time-locked escrow contract. The pool's Liquidity Provider (LP) tokens are programmatically locked for a <strong className="font-semibold text-white">minimum duration of 24 months</strong>, providing mathematical protection against any liquidity removal ("rug-pull") risks and guaranteeing open market stability.
            </p>
          </div>
        </section>

        {/* 7. Token Purchase System & Participation Guide */}
        <section id="purchase-system" className="space-y-6 pt-4">
          <h2 className="text-lg font-display font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <span className="text-cyan-500">7.</span> Token Purchase System & Participation Guide
          </h2>
          <p className="text-slate-300 text-sm">
            The Jewel Network presale features an automated, multi-signature tracking system to ensure secure capital collection and precise token allocation. Participants can buy into the presale stages directly using <strong className="text-white">USDT on the BNB Smart Chain (BEP-20)</strong>.
          </p>

          {/* Flowchart */}
          <div className="bg-black/40 p-3.5 rounded-xl border border-slate-850 font-mono text-[9px] md:text-xs overflow-x-auto text-cyan-400 leading-snug">
            {`  ┌──────────────────────┐        ┌──────────────────────┐        ┌──────────────────────┐
  │   1. SEND USDT       │        │   2. VALIDATION      │        │  3. TOKEN ESCROW     │
  │   (BEP-20)           │───────>│   & TRACKING         │───────>│  & VESTING           │
  ├──────────────────────┤        ├──────────────────────┤        ├──────────────────────┤
  │ User sends USDT to   │        │ Transaction is logged│        │ $JWEL tokens are     │
  │ official contract/   │        │ on-chain; allocation │        │ secured in escrow,   │
  │ deposit address.     │        │ calculated by stage. │        │ ready for TGE unlock.│
  └──────────────────────┘        └──────────────────────┘        └──────────────────────┘`}
          </div>

          {/* 7.1 Deposit Address */}
          <div id="deposit-address" className="space-y-4 pl-3 border-l-2 border-slate-800">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 className="font-semibold text-sm text-slate-100">
                7.1 Official Presale Deposit Address
              </h3>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-900/40 font-bold uppercase tracking-wider">Active</span>
            </div>

            {/* Critical Security Alert */}
            <div className="bg-red-950/20 border border-red-900/60 rounded-xl p-4 flex gap-3 text-xs leading-relaxed">
              <AlertTriangle className="text-red-400 shrink-0 mt-0.5 animate-pulse" size={18} />
              <div className="space-y-1">
                <span className="font-mono font-bold text-red-400 uppercase tracking-wider block text-[10px]">Critical Security Note</span>
                <p className="text-slate-350">
                  Always verify every single character of the official address before confirming any blockchain transactions. Funds routed to incorrect destinations or sent via unsupported networks (such as Ethereum ERC-20, Tron TRC-20) are permanently lost and cannot be recovered by the treasury.
                </p>
              </div>
            </div>

            {/* Address Display Box */}
            <div className="bg-[#090b0e] border border-slate-805 rounded-xl p-4 space-y-3">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div className="flex-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Official USDT (BEP-20) Contract & Deposit Address</span>
                  <span id="presale-address-string" className="text-xs md:text-sm text-cyan-400 font-mono font-bold select-all break-all tracking-tight block mt-1">
                    0x7539246cF27d9657b0761b15bad5D6130091612F
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className={`px-3.5 py-2.5 rounded-lg flex items-center justify-center gap-2 text-xs font-mono font-bold transition-all shrink-0 cursor-pointer border ${
                    copied
                      ? "bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-950/30"
                      : "bg-[#0f131a] border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white"
                  }`}
                >
                  {copied ? <Check size={14} className="text-white" /> : <Copy size={14} />}
                  <span>{copied ? "Copied!" : "Copy Address"}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2.5 border-t border-slate-850 text-xs">
                <div>
                  <span className="text-slate-500 font-mono text-[9px] uppercase tracking-wider">Supported Network</span>
                  <span className="text-slate-350 font-semibold block mt-1">BSC (BNB Smart Chain BEP-20)</span>
                </div>
                <div>
                  <span className="text-slate-500 font-mono text-[9px] uppercase tracking-wider">Accepted Asset</span>
                  <span className="text-slate-350 font-semibold block mt-1">Tether (USDT)</span>
                </div>
              </div>
            </div>
          </div>

          {/* 7.2 Step-by-Step Purchase Workflow */}
          <div id="purchase-workflow" className="space-y-4 pl-3 border-l-2 border-slate-800 pt-2">
            <h3 className="font-semibold text-sm text-slate-100">
              7.2 Step-by-Step Purchase Workflow
            </h3>
            
            <div className="space-y-4 text-xs">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 flex items-center justify-center font-bold font-mono text-[11px] shrink-0">
                  1
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-200">Wallet Preparation</span>
                  <p className="text-slate-400 leading-relaxed text-justify">
                    Ensure your non-custodial Web3 wallet (e.g., MetaMask, Trust Wallet, Binance Web3 Wallet) holds your intended <strong className="text-slate-300">USDT (BEP-20)</strong> balance plus a small fraction of <strong className="text-slate-300">BNB</strong> to pay for BSC network gas fees (gas costs are usually less than $0.10).
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 flex items-center justify-center font-bold font-mono text-[11px] shrink-0">
                  2
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-200">Executing the Transfer</span>
                  <p className="text-slate-400 leading-relaxed text-justify">
                    Send the chosen amount of USDT directly to the official presale address above. Make sure your transfer complies with the strict minimum and maximum purchase caps assigned to the current active presale stage ($500 - $1,000 for Stage 1, $2,500 for Stage 2, $5,000 for Stage 3, $15,000 for Stage 4).
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 flex items-center justify-center font-bold font-mono text-[11px] shrink-0">
                  3
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-200">Automated Allocation Logging</span>
                  <p className="text-slate-400 leading-relaxed text-justify">
                    Once verified on the blockchain, the ledger logging systems immediately associate your purchase wallet address with your exact <strong className="text-slate-300">JWEL</strong> allocation, calculated indexically in real-time according to the price metrics of the active stage (e.g., $0.01/Stage 1, $0.05/Stage 2, $0.15/Stage 3, $0.50/Stage 4).
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 flex items-center justify-center font-bold font-mono text-[11px] shrink-0">
                  4
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-200">Token Claims (TGE)</span>
                  <p className="text-slate-400 leading-relaxed text-justify">
                    At the Token Generation Event (TGE), users connect their purchasing wallet to the official Jewel Network claim portal and instantly claim their initial unlocked token batch. All remainder tokens are unlocked automatically relative to the vesting schedules (Section 4).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 7.3 System Safeguards */}
          <div id="system-safeguards" className="space-y-3.5 pl-3 border-l-2 border-slate-800 pt-2">
            <h3 className="font-semibold text-sm text-slate-100">
              7.3 System Safeguards
            </h3>
            
            <div className="space-y-3 text-xs text-slate-350 leading-relaxed">
              <div className="flex gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <p>
                  <strong className="text-slate-200">Anti-Whale Over-purchase Protection:</strong> Any incoming presale transaction exceeding the active stage purchase ceiling will trigger an automatic smart contract split. Excess USDT is automatically bounced back to the originating wallet, or flagged safely for a manual treasury refund.
                </p>
              </div>
              <div className="flex gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                <p>
                  <strong className="text-slate-200">Ultra-Low BSC Gas Efficiency:</strong> Capital collections are engineered exclusively on the BNB Smart Chain (BSC) network to protect participants. Average gas charges are stable at fractions of a cent, maximizing access and ensuring non-custodial efficiency.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Programmatic Daily Mining Ecosystem */}
        <section id="mining-ecosystem" className="space-y-6 pt-4">
          <h2 className="text-lg font-display font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <span className="text-cyan-500">8.</span> Programmatic Daily Mining Ecosystem
          </h2>
          <p className="text-slate-300 text-sm">
            To ensure a fair, low-power, and highly engaging distribution of the <strong className="text-white">45% Ecosystem & Staking Rewards</strong> pool, Jewel Network introduces a decentralized mobile and web-based mining system structured on dynamic participation locks.
          </p>

          {/* 8.1 The 1-Token-Per-Day Rule */}
          <div id="hourly-allocations" className="space-y-4 pl-3 border-l-2 border-slate-800">
            <h3 className="font-semibold text-sm text-slate-100">
              8.1 The 1-Token-Per-Day Rule (Hourly Micro-Allocations)
            </h3>
            <p className="text-slate-350 text-xs leading-relaxed">
              Instead of distributing a full token all at once, the protocol breaks the daily reward down mathematically into 24 hourly cycles to incentivize consistent, recurring network interaction and drive continuous engagement.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="bg-[#090b0e] border border-slate-850 p-3 rounded-xl">
                <span className="text-slate-500 font-mono text-[9px] uppercase tracking-wider block">Total Daily Base Yield</span>
                <span className="text-emerald-400 font-mono font-bold text-sm block mt-1">1.00 JWEL / Day</span>
              </div>
              <div className="bg-[#090b0e] border border-slate-850 p-3 rounded-xl">
                <span className="text-slate-500 font-mono text-[9px] uppercase tracking-wider block">Distribution Frequency</span>
                <span className="text-cyan-400 font-mono font-bold text-sm block mt-1">Every 1 Hour (24/7)</span>
              </div>
              <div className="bg-[#090b0e] border border-slate-850 p-3 rounded-xl">
                <span className="text-slate-500 font-mono text-[9px] uppercase tracking-wider block">Hourly Accumulation Rate</span>
                <span className="text-amber-500 font-mono font-bold text-sm block mt-1">0.04166667 JWEL / Hr</span>
              </div>
            </div>

            {/* Custom Diagram */}
            <div className="bg-black/40 p-3.5 rounded-xl border border-slate-850 font-mono text-[10px] md:text-xs overflow-x-auto text-cyan-400 leading-snug">
              {`🕒 24-HOUR MINING TIMELINE (CONSTITUTES 1 FULL TOKEN DAILY)
[Hr 1]  ──> 0.04166667 JWEL
[Hr 2]  ──> 0.04166667 JWEL
[Hr 3]  ──> 0.04166667 JWEL
...
[Hr 24] ──> 0.04166667 JWEL ── Total Daily Accumulated: 1.00 JWEL`}
            </div>
          </div>

          {/* 8.2 Operational Mechanics: "Proof-of-Engagement" */}
          <div id="proof-of-engagement" className="space-y-4 pl-3 border-l-2 border-slate-800 pt-2">
            <h3 className="font-semibold text-sm text-slate-100">
              8.2 Operational Mechanics: "Proof-of-Engagement"
            </h3>
            <p className="text-slate-350 text-xs leading-relaxed">
              To prevent automated botting vectors from draining the rewards pool, the mining system integrates a strict client-attested check-in mechanism that requires periodic active proofs:
            </p>

            <div className="space-y-3 text-xs">
              <div className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 flex items-center justify-center font-bold font-mono text-[10px] shrink-0">
                  1
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-200">The 24-Hour Check-In Pulse</span>
                  <p className="text-slate-400 leading-relaxed text-justify">
                    Users trigger active mining by tapping "Start Mining" in their interface, initializing a secure 24-hour cryptographic session.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 flex items-center justify-center font-bold font-mono text-[10px] shrink-0">
                  2
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-200">Off-Chain Accumulation Tally</span>
                  <p className="text-slate-400 leading-relaxed text-justify">
                    To save gas, yields accumulate off-chain on the network ledger at 0.04166667 JWEL per hour. Users do not pay transaction fees for hourly tallies.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 flex items-center justify-center font-bold font-mono text-[10px] shrink-0">
                  3
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-200">Session Expiry & Claims Lock</span>
                  <p className="text-slate-400 leading-relaxed text-justify">
                    At 24 hours, accumulation halts. The user must return to claim their accumulated balance and re-trigger "Start Mining" for the next cycle, filtering out dormant accounts.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 8.3 Long-Term Sustainability: Halving Mechanics */}
          <div id="halving-schedule" className="space-y-4 pl-3 border-l-2 border-slate-800 pt-2">
            <h3 className="font-semibold text-sm text-slate-100">
              8.3 Long-Term Sustainability: Halving Mechanics
            </h3>
            <p className="text-slate-350 text-xs leading-relaxed">
              With a hardcap restriction of 1 billion tokens, the 450M allocated staking/ecosystem pool utilizes programmatically governed halving tiers to ensure deflationary token value retention as user count scales:
            </p>

            <div className="bg-[#090b0e] border border-slate-850 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs bg-[#090b0e]/50">
                <thead>
                  <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[9px] font-mono">
                    <th className="p-3">Halving Phase</th>
                    <th className="p-3">Target Mined Boundary</th>
                    <th className="p-3 font-mono">Daily Yield Rate</th>
                    <th className="p-3 font-mono">Hourly Accumulator</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850 text-slate-300">
                  <tr>
                    <td className="p-3 font-semibold text-cyan-400">Phase 1 (Genesis)</td>
                    <td className="p-3">0 to 100,000,000 JWEL</td>
                    <td className="p-3 font-semibold text-slate-100">1.00 JWEL / Day</td>
                    <td className="p-3 font-mono text-[11px]">0.04166667 JWEL / Hr</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-amber-500">Phase 2 (1st Halving)</td>
                    <td className="p-3">100,000,001 to 200,000,000 JWEL</td>
                    <td className="p-3 font-semibold text-slate-350">0.50 JWEL / Day</td>
                    <td className="p-3 font-mono text-[11px]">0.02083333 JWEL / Hr</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-red-400">Phase 3 (2nd Halving)</td>
                    <td className="p-3">200,000,001 to 300,000,000 JWEL</td>
                    <td className="p-3 font-semibold text-slate-400">0.25 JWEL / Day</td>
                    <td className="p-3 font-mono text-[11px]">0.01041667 JWEL / Hr</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 9. Digital Domain & Web Infrastructure */}
        <section id="domain-infrastructure" className="space-y-6 pt-4">
          <h2 className="text-lg font-display font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <span className="text-cyan-500">9.</span> Digital Domain & Web Infrastructure
          </h2>
          <p className="text-slate-300 text-sm">
            Maintaining a catchy and direct web presence is crucial for mobile-focused mining engagement. The Jewel Network Web Client and onboarding processes prioritize simplicity, security, and low friction.
          </p>

          {/* 9.1 Premium Domain Recommendations */}
          <div id="domains" className="space-y-4 pl-3 border-l-2 border-slate-800">
            <h3 className="font-semibold text-sm text-slate-100">
              9.1 Premium Domain Recommendations
            </h3>
            <p className="text-slate-350 text-xs leading-relaxed">
              Official resources, guides, and mining clients are optimized across distributed, highly memorable domain structures:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#090b0e] border border-slate-850 p-4 rounded-xl space-y-2">
                <div className="flex items-center gap-2 justify-between">
                  <span className="text-cyan-400 font-mono font-bold">jewelnet.io</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">Ecosystem Hub</span>
                </div>
                <p className="text-slate-400 leading-relaxed text-[11px]">
                  Home to the main technical landing page, official smart-contract listings, explorer indexes, and the interactive presale whitelist client.
                </p>
              </div>

              <div className="bg-[#090b0e] border border-slate-850 p-4 rounded-xl space-y-2">
                <div className="flex items-center gap-2 justify-between">
                  <span className="text-cyan-400 font-mono font-bold">jewelmine.app</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-900">Mining Platform</span>
                </div>
                <p className="text-slate-400 leading-relaxed text-[11px]">
                  The ultra-low latency Web dApp where players connect their wallets to activate their Proof-of-Engagement hourly clocks.
                </p>
              </div>
            </div>
          </div>

          {/* 9.2 Call to Action Join Triggers */}
          <div id="cta-onboarding" className="space-y-4 pl-3 border-l-2 border-slate-800 pt-2">
            <h3 className="font-semibold text-sm text-slate-100">
              9.2 High-Energy Call-to-Action Buttons
            </h3>
            <p className="text-slate-350 text-xs leading-relaxed">
              Our onboarding components leverage clear value-driven calls to action to guarantee prompt conversion on mobile viewports:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-black/40 border border-slate-850 rounded-xl flex flex-col items-center justify-center text-center space-y-2">
                <span className="text-[10px] text-slate-500 font-mono uppercase">Early Incentive Claim</span>
                <span className="px-3.5 py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 text-white font-bold rounded-lg text-[11px] shadow-sm">
                  🚀 Claim Your First Jewel
                </span>
              </div>

              <div className="p-3 bg-black/40 border border-slate-850 rounded-xl flex flex-col items-center justify-center text-center space-y-2">
                <span className="text-[10px] text-slate-500 font-mono uppercase">Engagement Trigger</span>
                <span className="px-3.5 py-2 bg-slate-900 border border-slate-850 text-cyan-400 font-bold rounded-lg text-[11px] transition-all">
                  💎 Start Hourly Mining Now
                </span>
              </div>

              <div className="p-3 bg-black/40 border border-slate-850 rounded-xl flex flex-col items-center justify-center text-center space-y-2">
                <span className="text-[10px] text-slate-500 font-mono uppercase">Vault Protection Access</span>
                <span className="px-3.5 py-2 bg-slate-800 text-slate-200 font-bold rounded-lg text-[11px]">
                  🔒 Join the Vault
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 10. 500 JWEL Viral Referral Protocol */}
        <section id="referral-protocol" className="space-y-6 pt-4">
          <h2 className="text-lg font-display font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <span className="text-cyan-500">10.</span> 500 JWEL Viral Referral Protocol
          </h2>
          <p className="text-slate-300 text-sm">
            To drive viral social network growth without enabling sybil attacks or botting manipulation, Jewel Network utilizes an activity-locked referral mechanic.
          </p>

          {/* 10.1 Anti-Fraud Referral Rules */}
          <div id="anti-fraud-referral" className="space-y-4 pl-3 border-l-2 border-slate-800">
            <h3 className="font-semibold text-sm text-slate-100">
              10.1 Activity-Locked Anti-Fraud Rules
            </h3>
            <p className="text-slate-350 text-xs leading-relaxed">
              Offering <strong className="text-white">500 JWEL</strong> per successful invite is a massive viral driver. To prevent bad actors from registering empty bot networks, the 500 JWEL tokens stay in a <strong className="text-amber-500">Pending Escrow state</strong> until active validation rules are satisfied:
            </p>

            <div className="bg-[#090b0e] border border-slate-850 p-4 rounded-xl text-xs space-y-2 font-sans text-slate-300">
              <div className="flex gap-2">
                <span className="text-emerald-400 font-bold font-mono">STEP 1:</span>
                <p>
                  User A shares their personalized invite link (e.g., <code className="text-cyan-400">jewelmine.app/join?ref=UserA</code>) with User B.
                </p>
              </div>
              <div className="flex gap-2 border-t border-slate-850/60 pt-2">
                <span className="text-emerald-400 font-bold font-mono">STEP 2:</span>
                <p>
                  User B registers their wallet. The 500 JWEL reward enters <code className="text-amber-500 font-semibold">"Pending Release"</code> in User A’s dashboard.
                </p>
              </div>
              <div className="flex gap-2 border-t border-slate-850/60 pt-2">
                <span className="text-emerald-400 font-bold font-mono">STEP 3:</span>
                <p>
                  User B must perform <strong className="text-white">at least 7 days/7 cycles of active Proof-of-Engagement hourly mining sessions</strong>. If they remain dormant, the rewards expire and are recycled back into the staking treasury.
                </p>
              </div>
            </div>
          </div>

          {/* 10.2 Win-Win Dynamic Incentive Split */}
          <div id="win-win-split" className="space-y-3.5 pl-3 border-l-2 border-slate-800 pt-2">
            <h3 className="font-semibold text-sm text-slate-100">
              10.2 The Win-Win Incentive Split
            </h3>
            <p className="text-slate-350 text-xs leading-relaxed">
              To maximize click-through and signup conversion, both the inviter and invitee are structurally incentivized once milestones are achieved:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#090b0e] border border-slate-850 p-4 rounded-xl space-y-1">
                <span className="text-slate-500 font-mono text-[9px] uppercase tracking-wider block">Inviter Reward Share</span>
                <span className="text-cyan-400 font-mono font-black text-lg block">400 $JWEL</span>
                <p className="text-slate-450 text-[11px] leading-relaxed">
                  Released directly into the claims-free wallet once the referred node achieves their 7-day activity milestone.
                </p>
              </div>

              <div className="bg-[#090b0e] border border-slate-850 p-4 rounded-xl space-y-1">
                <span className="text-slate-500 font-mono text-[9px] uppercase tracking-wider block">New User Bonus Share</span>
                <span className="text-emerald-400 font-mono font-black text-lg block">100 $JWEL</span>
                <p className="text-slate-450 text-[11px] leading-relaxed">
                  Assigned instantly as an onboarding welcome bonus, encouraging use of real sign-up invites instead of standard links.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Web Navigation Flow Architecture */}
        <section id="web-navigation" className="space-y-6 pt-4">
          <h2 className="text-lg font-display font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <span className="text-cyan-500">11.</span> Web Navigation Flow Architecture
          </h2>
          <p className="text-slate-300 text-sm">
            Our Web-App Client organizes user pathways across clean, performance-optimized routes designed to handle custom actions:
          </p>

          <div id="paths" className="space-y-4 pl-3 border-l-2 border-slate-800">
            <div className="space-y-3 text-xs">
              <div className="bg-[#090b0e] border border-slate-850 p-4 rounded-xl space-y-2">
                <div className="flex items-center gap-1.5 justify-between">
                  <span className="font-mono text-cyan-400 font-bold">&#47;presale</span>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Investor Hub</span>
                </div>
                <p className="text-slate-400 leading-relaxed text-[11px]">
                  Bridges the BEP-20 collection smart contract, displays active whitelist dynamic maximum ceilings, and shows real-time BSC chain transaction state blocks.
                </p>
              </div>

              <div className="bg-[#090b0e] border border-slate-850 p-4 rounded-xl space-y-2">
                <div className="flex items-center gap-1.5 justify-between">
                  <span className="font-mono text-cyan-400 font-bold">&#47;mine</span>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Mining Interface</span>
                </div>
                <p className="text-slate-400 leading-relaxed text-[11px]">
                  Renders the primary 1-hour countdown gauge, the "Start Mining" active PoE hook, and displays elapsed checkpoint metrics.
                </p>
              </div>

              <div className="bg-[#090b0e] border border-slate-850 p-4 rounded-xl space-y-2">
                <div className="flex items-center gap-1.5 justify-between">
                  <span className="font-mono text-cyan-400 font-bold">&#47;share</span>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Referrals Portal</span>
                </div>
                <p className="text-slate-400 leading-relaxed text-[11px]">
                  Computes unique user referral invite links, displays real-time Pending vs Earned statistics, and integrates copy-paste invite text triggers.
                </p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
