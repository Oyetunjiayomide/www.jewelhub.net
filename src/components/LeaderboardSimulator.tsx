import { useState, useEffect, FormEvent } from "react";
import { 
  Users, 
  Lock, 
  Unlock, 
  Database, 
  Search, 
  Award, 
  Check, 
  AlertCircle, 
  Eye, 
  EyeOff, 
  Play, 
  Pause, 
  Shield, 
  Activity, 
  Sparkles, 
  UserPlus, 
  LogIn, 
  RefreshCw,
  Clock
} from "lucide-react";

// Types matching Section 3 & 4 Backend Database Document with VIP premium attributes
interface AccountDetails {
  first_name: string;
  last_name: string;
  username: string;
  gmail_address: string;
  password_hash: string;
  registration_date: string;
}

interface MiningMetrics {
  current_balance: number;
  last_mining_pulse_timestamp: string;
  is_active_mining: boolean;
  mining_multiplier: number;
  hourly_accumulation_rate: number;
}

interface ReferralMetrics {
  personal_referral_code: string;
  pending_referrals: number;
  successful_referrals_completed: number;
  tokens_earned_from_referrals: number;
}

interface PaymentStatus {
  has_paid_premium: boolean;
  premium_tx_hash: string;
  amount_paid_usd: number;
}

interface MigrationFramework {
  migration_priority_queue: number;
  target_wallet_address: string;
}

interface UserDatabaseDocument {
  user_id: string;
  account_tier: string;
  payment_status: PaymentStatus;
  account_details: AccountDetails;
  mining_metrics: MiningMetrics;
  referral_metrics: ReferralMetrics;
  migration_framework: MigrationFramework;
}

// Global ranking entry
interface LeaderboardEntry {
  rank: number;
  username: string;
  fullName: string;
  totalMined: number;
  activeReferrals: number;
  isActive: boolean;
  isCurrentUser?: boolean;
  isVip?: boolean;
}

export default function LeaderboardSimulator() {
  // Step tracker: "register" | "logged_in"
  const [appState, setAppState] = useState<"register" | "logged_in">("register");
  
  // Registration Form Inputs
  const [firstName, setFirstName] = useState<string>("John");
  const [lastName, setLastName] = useState<string>("Doe");
  const [username, setUsername] = useState<string>("JewelMinerX");
  const [gmail, setGmail] = useState<string>("john.doe.crypto@gmail.com");
  const [password, setPassword] = useState<string>("supersecure123");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  
  // Validation Errors
  const [errors, setErrors] = useState<{
    firstName?: string;
    lastName?: string;
    username?: string;
    gmail?: string;
    password?: string;
  }>({});

  // Account Settings Panel
  const [privacyShieldActive, setPrivacyShieldActive] = useState<boolean>(true);
  const [isMiningActive, setIsMiningActive] = useState<boolean>(() => {
    return localStorage.getItem("jwel_is_active_mining") === "true";
  });
  const [balance, setBalance] = useState<number>(() => {
    const saved = localStorage.getItem("jwel_balance");
    return saved ? parseFloat(saved) : 524.16666684;
  });

  // VIP & Leaderboard Filter states (satisfies Section 2 and 4 of checklist)
  const [isVip, setIsVip] = useState<boolean>(() => {
    return localStorage.getItem("jwel_is_vip") === "true";
  });
  const [leaderboardFilter, setLeaderboardFilter] = useState<"all" | "free">("all");

  // Search/Filter for Leaderboard Table
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Simulated Database document representing active state
  const [dbDocument, setDbDocument] = useState<UserDatabaseDocument | null>(null);

  // Dynamic Password Hash simulation using salt-glow
  const [simulatedHash, setSimulatedHash] = useState<string>("$2b$12$K3v9R2oE8L01sBvWpM7kDuAeRxT9YpM5uL11s8w1");

  // Mock Global Leaderboard Data (includes VIP states & balances as requested in Section 1 and 2)
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([
    { rank: 1, username: "@CryptoKing", fullName: "Sheu A.", totalMined: 24250.84, activeReferrals: 240, isActive: true, isVip: true },
    { rank: 2, username: "@JewelHunter", fullName: "Amina B.", totalMined: 17110.50, activeReferrals: 42, isActive: true, isVip: true },
    { rank: 3, username: "@BlockMaster", fullName: "David O.", totalMined: 11120.33, activeReferrals: 195, isActive: true, isVip: false },
    { rank: 4, username: "@ZeusMiner", fullName: "Chidi K.", totalMined: 9840.12, activeReferrals: 110, isActive: false, isVip: false },
    { rank: 5, username: "@AlphaDev", fullName: "Tunde W.", totalMined: 8400.00, activeReferrals: 85, isActive: true, isVip: false },
  ]);

  // Handle Input validations
  const validateForm = () => {
    const tempErrors: typeof errors = {};
    
    // First Name / Last Name
    if (!firstName.trim()) tempErrors.firstName = "First name is strictly required for legal identity.";
    if (!lastName.trim()) tempErrors.lastName = "Last name is strictly required for legal identity.";
    
    // Username constraints: 3-15 alphanumeric characters
    const usernameRegex = /^[a-zA-Z0-9]{3,15}$/;
    if (!username.trim()) {
      tempErrors.username = "Username display is required.";
    } else if (!usernameRegex.test(username)) {
      tempErrors.username = "Must be 3-15 alphanumeric characters. No special characters allowed.";
    }

    // Gmail suffix verification
    if (!gmail.trim()) {
      tempErrors.gmail = "Gmail is required for security verification.";
    } else if (!gmail.toLowerCase().endsWith("@gmail.com")) {
      tempErrors.gmail = "Must strictly end with '@gmail.com' to prevent burner spam bots.";
    }

    // Password: min 8 characters
    if (password.length < 8) {
      tempErrors.password = "Security protocols require a minimum of 8 characters.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Generate simulated bcrypt-style hash when password changes
  useEffect(() => {
    if (password.length > 0) {
      // Create readable mock hash based on password input
      const simpleStringSum = password.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const uniqueSuffix = simpleStringSum.toString(16).padEnd(24, "f");
      setSimulatedHash(`$2b$12$K3v9R2oE8L01sBvWpM7kDu.${uniqueSuffix.slice(0, 20)}`);
    } else {
      setSimulatedHash("");
    }
  }, [password]);

  // Build simulated document state
  const updateDbDocument = (nameFirst: string, nameLast: string, userTag: string, userMail: string, userHash: string, isMin: boolean, userBal: number) => {
    const currentIsVip = localStorage.getItem("jwel_is_vip") === "true";
    const currentVipTx = localStorage.getItem("jwel_vip_tx") || "";
    const currentVipWallet = localStorage.getItem("jwel_vip_wallet") || "";

    const doc: UserDatabaseDocument = {
      user_id: "jwel_9845102",
      account_tier: currentIsVip ? "VIP_PREMIUM" : "FREE_TIER",
      payment_status: {
        has_paid_premium: currentIsVip,
        premium_tx_hash: currentVipTx,
        amount_paid_usd: currentIsVip ? 12.00 : 0.00
      },
      account_details: {
        first_name: nameFirst,
        last_name: nameLast,
        username: userTag,
        gmail_address: userMail,
        password_hash: userHash,
        registration_date: new Date().toISOString()
      },
      mining_metrics: {
        current_balance: Number(userBal.toFixed(8)),
        last_mining_pulse_timestamp: new Date().toISOString(),
        is_active_mining: isMin,
        mining_multiplier: currentIsVip ? 100.0 : 1.0,
        hourly_accumulation_rate: currentIsVip ? 4.16666667 : 0.04166667
      },
      referral_metrics: {
        personal_referral_code: `jewelhub.net/join?ref=${userTag}`,
        pending_referrals: 3,
        successful_referrals_completed: 12,
        tokens_earned_from_referrals: 6000.00
      },
      migration_framework: {
        migration_priority_queue: currentIsVip ? 1 : 99,
        target_wallet_address: currentVipWallet
      }
    };
    setDbDocument(doc);
  };

  // Trigger registration submit
  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Proceed to registered state
    updateDbDocument(firstName, lastName, username, gmail, simulatedHash, isMiningActive, balance);
    setAppState("logged_in");
  };

  // Sync user status with Global Leaderboard list dynamically
  useEffect(() => {
    if (appState === "logged_in") {
      // Insert or update current user in global leaderboard lists dynamically
      const currentUserRow: LeaderboardEntry = {
        rank: 0, // calculated later based on balance Sorting
        username: `@${username}`,
        fullName: `${firstName} ${lastName.charAt(0)}.`,
        totalMined: Number(balance.toFixed(2)),
        activeReferrals: 12, // matches database successful_referrals_completed
        isActive: isMiningActive,
        isCurrentUser: true,
        isVip: isVip
      };

      // Filter out current user if already exists, append new one, sort all by balance
      const filtered = leaderboard.filter(item => !item.isCurrentUser);
      const combined = [...filtered, currentUserRow];
      
      // Sort by totalMined descending
      combined.sort((a, b) => b.totalMined - a.totalMined);
      
      // Assign ranks based on sorted sequence
      const ranked = combined.map((item, idx) => ({
        ...item,
        rank: idx + 1
      }));

      setLeaderboard(ranked);
    }
  }, [appState, username, firstName, lastName, balance, isMiningActive, isVip]);

  // Sync dbDocument if variables change
  useEffect(() => {
    if (appState === "logged_in") {
      updateDbDocument(firstName, lastName, username, gmail, simulatedHash, isMiningActive, balance);
    }
  }, [balance, isMiningActive, privacyShieldActive, isVip]);

  // Synchronize state dynamically with localStorage to remain aligned across simulator panels (satisfies Section 3)
  useEffect(() => {
    const handleSync = () => {
      const savedBalance = localStorage.getItem("jwel_balance");
      if (savedBalance) {
        const parsed = parseFloat(savedBalance);
        if (Math.abs(parsed - balance) > 0.0001) {
          setBalance(parsed);
        }
      }

      const savedVip = localStorage.getItem("jwel_is_vip") === "true";
      if (savedVip !== isVip) {
        setIsVip(savedVip);
      }

      const savedMining = localStorage.getItem("jwel_is_active_mining") === "true";
      if (savedMining !== isMiningActive) {
        setIsMiningActive(savedMining);
      }
    };

    handleSync();
    const interval = setInterval(handleSync, 450);
    return () => clearInterval(interval);
  }, [balance, isVip, isMiningActive]);

  useEffect(() => {
    localStorage.setItem("jwel_balance", balance.toString());
  }, [balance]);

  useEffect(() => {
    localStorage.setItem("jwel_is_active_mining", isMiningActive.toString());
  }, [isMiningActive]);

  // Simulation controls to boost balance
  const handleSimulateHours = () => {
    if (!isMiningActive) return;
    const rate = isVip ? 4.16666667 : 0.04166667;
    const nextBal = balance + rate * 240; // Simulate 10 days of mining (approx 10 jwel or 1000 jwel if VIP)
    setBalance(nextBal);
    localStorage.setItem("jwel_balance", nextBal.toString());
  };

  // Toggle user state (🟢 Active / 🔴 Paused)
  const handleToggleMining = () => {
    const nextMining = !isMiningActive;
    setIsMiningActive(nextMining);
    localStorage.setItem("jwel_is_active_mining", nextMining.toString());
  };

  // Handle profile logout back to form
  const handleLogout = () => {
    setAppState("register");
  };

  // Handle automatic query list filtering (satisfies Section 2 and 4 of checklist)
  const filteredLeaderboard = leaderboard.filter(user => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = (
      user.username.toLowerCase().includes(q) ||
      user.fullName.toLowerCase().includes(q)
    );
    if (!matchesSearch) return false;

    // Filter by VIP status
    if (leaderboardFilter === "free") {
      return !user.isVip;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Intro Overview Panel */}
      <div className="bg-gradient-to-r from-cyan-950/20 to-slate-900 border border-[#1e293b] rounded-2xl p-6 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800 text-[10px] font-mono font-bold uppercase tracking-wider">
              Ecosystem Rulebook
            </span>
            <span className="text-slate-500 font-mono text-[10px]">VERIFIED MAY 2026</span>
          </div>
          <h2 className="text-xl font-display font-black text-white leading-tight">
            User Authentication & Global Leaderboard Engine
          </h2>
          <p className="text-slate-400 text-xs max-w-2xl leading-relaxed">
            Protecting the token distribution requires rigid signup constraints. Here we pair behavioral KYC parameters (Gmail validation, alphanumeric unique usernames, bcrypt security hashes) with interactive gamified leaderboard updates.
          </p>
        </div>
        
        <div className="p-3.5 bg-slate-900/60 border border-slate-850 rounded-xl space-y-1 text-center shrink-0 min-w-[140px] hidden md:block">
          <span className="text-[9px] font-mono text-slate-500 uppercase block">Leaderboard Status</span>
          <span className="text-emerald-400 text-xs font-mono font-bold block flex items-center justify-center gap-1.5 mt-0.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
            <span>Ledger Standby</span>
          </span>
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block pt-1 border-t border-slate-850 mt-1">
            www.jewelhub.net
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* 1. Account Creation Panel (Span 5 columns) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-6 shadow-xl space-y-5 flex flex-col justify-between h-full">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-cyan-400">
                  <Lock size={16} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-white">
                    {appState === "register" ? "Secure Registration Terminal" : "Active Mining Node Dashboard"}
                  </h3>
                  <p className="text-[10px] font-mono text-slate-500 uppercase">
                    {appState === "register" ? "Friction-Free KYC Sandbox" : "User Account Settings & Controls"}
                  </p>
                </div>
              </div>

              {appState === "logged_in" && (
                <button
                  onClick={handleLogout}
                  className="px-2.5 py-1 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-lg text-slate-400 hover:text-rose-400 text-[10px] font-mono uppercase transition-all cursor-pointer"
                >
                  Logout
                </button>
              )}
            </div>

            {appState === "register" ? (
              /* REGISTRATION SIGN-UP FORM */
              <form onSubmit={handleRegister} className="space-y-4">
                
                {/* Legal Identity / First Name & Last Name */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-400 uppercase block">First Name</label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value.replace(/[^a-zA-Z]/g, ""))}
                      className={`w-full bg-[#090b0e] border ${errors.firstName ? "border-red-900" : "border-slate-800"} focus:border-cyan-600 rounded-xl px-3 py-2 text-xs font-sans text-slate-300 focus:outline-none`}
                      placeholder="e.g. John"
                    />
                    {errors.firstName && <span className="text-[9px] text-red-400 block">{errors.firstName}</span>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-400 uppercase block">Last Name</label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value.replace(/[^a-zA-Z]/g, ""))}
                      className={`w-full bg-[#090b0e] border ${errors.lastName ? "border-red-900" : "border-slate-800"} focus:border-cyan-600 rounded-xl px-3 py-2 text-xs font-sans text-slate-300 focus:outline-none`}
                      placeholder="e.g. Doe"
                    />
                    {errors.lastName && <span className="text-[9px] text-red-400 block">{errors.lastName}</span>}
                  </div>
                </div>

                {/* Unique Display Username constraints */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-mono text-slate-400 uppercase block">Unique Leaderboard Username</label>
                    <span className="text-[8px] font-mono text-slate-500 uppercase">3-15 Alphanumeric</span>
                  </div>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value.replace(/[^a-zA-Z0-9]/g, ""))}
                    className={`w-full bg-[#090b0e] border ${errors.username ? "border-red-900" : "border-slate-800"} focus:border-cyan-600 rounded-xl px-3 py-2 text-xs font-mono text-cyan-400 focus:outline-none`}
                    placeholder="e.g. JewelHunter"
                  />
                  {errors.username ? (
                    <span className="text-[9px] text-red-400 block">{errors.username}</span>
                  ) : (
                    <span className="text-[8px] text-slate-500 block leading-tight">No spaces or special characters allowed. Format-safe display.</span>
                  )}
                </div>

                {/* Gmail domain validation endpoint */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-mono text-slate-400 uppercase block">Gmail Address</label>
                    <span className="text-[8px] font-mono text-amber-500 uppercase">Strict @gmail.com Filter</span>
                  </div>
                  <input
                    type="email"
                    value={gmail}
                    onChange={(e) => setGmail(e.target.value)}
                    className={`w-full bg-[#090b0e] border ${errors.gmail ? "border-red-900" : "border-slate-800"} focus:border-cyan-600 rounded-xl px-3 py-2 text-xs font-mono text-slate-300 focus:outline-none`}
                    placeholder="someone@gmail.com"
                  />
                  {errors.gmail ? (
                    <span className="text-[9px] text-red-400 block">{errors.gmail}</span>
                  ) : (
                    <span className="text-[8px] text-slate-500 block leading-tight">Burner bot protection blocks all other domains (e.g., outlook, protonmail).</span>
                  )}
                </div>

                {/* Verification/Password Input and display of bcrypt simulation */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-mono text-slate-400 uppercase block">Account Password</label>
                    <span className="text-[8px] font-mono text-slate-500 uppercase">Min 8 Characters</span>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`w-full bg-[#090b0e] border ${errors.password ? "border-red-900" : "border-slate-800"} focus:border-cyan-600 rounded-xl px-3.5 py-2 pr-10 text-xs font-mono text-slate-300 focus:outline-none`}
                      placeholder="••••••••••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-2.5 text-slate-500 hover:text-slate-300"
                    >
                      {showPassword ? <EyeOff size={13} /> : <Eye size={13} />}
                    </button>
                  </div>
                  {errors.password && <span className="text-[9px] text-red-400 block">{errors.password}</span>}
                </div>

                {/* Password Cryptographic Encrypt Preview block */}
                <div className="bg-[#090b0e] border border-slate-850 p-3.5 rounded-xl space-y-1">
                  <span className="text-[9px] font-mono text-slate-500 uppercase block">Simulated Hashed Password (database write output)</span>
                  <div className="font-mono text-[10px] text-emerald-500 block break-all leading-relaxed whitespace-pre-wrap select-all">
                    {simulatedHash || "[Awaiting input]"}
                  </div>
                  <span className="text-[8px] text-slate-500 leading-snug block mt-1">
                    ⚡ Real-time bcrypt simulation hashing salt: <code className="text-[9px] text-slate-400">$2b$12$...</code> for maximum secure protection of user secrets.
                  </span>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
                >
                  <UserPlus size={14} />
                  <span>Onboard & Open /mine Node Access</span>
                </button>

              </form>
            ) : (
              /* ACTIVE LOGGED-IN CONTROL RIG */
              <div className="space-y-5">
                
                {/* Active Session Info Box */}
                <div className="bg-[#090b0e] border border-slate-850 p-4 rounded-xl space-y-3.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-mono font-bold text-slate-300">Logged In: @{username}</span>
                    <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900/65 px-1.5 py-0.5 rounded uppercase">Verified Gmail</span>
                  </div>

                  <div className="space-y-1 pt-1.5">
                    <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest block">Live Miner Balance</span>
                    <div className="flex items-baseline justify-between">
                      <span className="text-3xl font-mono font-black text-cyan-400 animate-pulse block break-all">
                        {balance.toFixed(8)}
                      </span>
                      <span className="text-xs font-sans font-extrabold text-slate-400 block uppercase shrink-0">JWEL</span>
                    </div>
                  </div>

                  {/* Toggle Mining switch */}
                  <div className="flex items-center justify-between border-t border-slate-850 pt-3 text-xs">
                    <div className="space-y-0.5">
                      <span className="text-slate-300 font-bold block">Mining Session Heartbeat</span>
                      <span className="text-[10px] text-slate-500 block">Controls status indicator on board.</span>
                    </div>

                    <button
                      onClick={handleToggleMining}
                      className={`px-4.5 py-2.5 rounded-xl border font-mono font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
                        isMiningActive
                          ? "bg-slate-900 border-cyan-800 text-cyan-400 font-extrabold"
                          : "bg-[#181111] border-red-900 text-red-500"
                      }`}
                    >
                      {isMiningActive ? <Play size={12} className="animate-spin" /> : <Pause size={12} />}
                      <span>{isMiningActive ? "🟢 Active" : "🔴 Paused"}</span>
                    </button>
                  </div>
                </div>

                {/* Toggle Privacy Shield Section header */}
                <div className="space-y-3">
                  <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider block">Privacy Isolation</h4>
                  <div className="bg-black/40 border border-slate-850 p-4 rounded-xl flex items-start gap-3 text-xs">
                    <input
                      type="checkbox"
                      id="privacy-shield-check"
                      checked={privacyShieldActive}
                      onChange={(e) => setPrivacyShieldActive(e.target.checked)}
                      className="mt-0.5 w-4 h-4 bg-slate-900 border-slate-850 rounded focus:ring-cyan-500 text-cyan-500 cursor-pointer"
                    />
                    <label htmlFor="privacy-shield-check" className="cursor-pointer select-none space-y-1">
                      <span className="font-bold text-slate-200 block">Enable Privacy Shield Protection</span>
                      <p className="text-slate-400 leading-relaxed text-[10.5px]">
                        When enabled, your legal full name is dynamically obfuscated into <code className="text-cyan-400 text-[11px]">"{firstName} {lastName.charAt(0)}."</code>. Disabling discloses your identity publicly on the leaderboard table.
                      </p>
                    </label>
                  </div>
                </div>

                {/* Simulator controls */}
                <div className="space-y-3 border-t border-slate-850 pt-4">
                  <h4 className="font-display font-semibold text-xs text-slate-300 uppercase block">Leaderboard Simulation Tests</h4>
                  <button
                    onClick={handleSimulateHours}
                    disabled={!isMiningActive}
                    className="w-full py-2.5 bg-[#090b0e] border border-slate-850 hover:border-slate-800 disabled:opacity-40 rounded-xl text-xs font-mono font-bold text-cyan-400 hover:text-white flex items-center justify-center gap-1.5 cursor-pointer transition-all disabled:cursor-not-allowed"
                  >
                    <RefreshCw size={13} className="animate-pulse" />
                    <span>Simulate 10 Days Mining (+10 JWEL)</span>
                  </button>
                </div>

              </div>
            )}

            <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-850 text-[10.5px] leading-relaxed text-slate-400 flex gap-2.5 mt-auto">
              <AlertCircle size={15} className="text-cyan-400 shrink-0 mt-0.5" />
              <p>
                All account creations, authentication states, and mining metrics execute local client-side state hooks mirroring the real JSON document framework payload.
              </p>
            </div>

          </div>
        </div>

        {/* 2. Global Leaderboard Engine Table (Span 7 columns) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-6 shadow-xl flex-1 flex flex-col">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
              <div>
                <h3 className="font-display font-bold text-sm text-white flex items-center gap-2">
                  <Award size={16} className="text-amber-500" />
                  <span>Global Leaderboard Engine</span>
                </h3>
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-0.5">
                  URL: www.jewelhub.net/leaderboard
                </p>
              </div>

              {/* Filters segment & Search bar wrapper (satisfies Section 2 and 4 of checklist) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="flex bg-[#05070a] border border-slate-850 p-1 rounded-xl text-[10px] font-mono font-bold uppercase text-slate-400 shrink-0">
                  <button
                    onClick={() => setLeaderboardFilter("all")}
                    className={`px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${leaderboardFilter === "all" ? "bg-[#0c1322] text-cyan-400 border border-cyan-900/40 font-black" : "hover:text-slate-200"}`}
                  >
                    Global (All Users)
                  </button>
                  <button
                    onClick={() => setLeaderboardFilter("free")}
                    className={`px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${leaderboardFilter === "free" ? "bg-[#0c1322] text-cyan-400 border border-cyan-900/40 font-black" : "hover:text-slate-200"}`}
                  >
                    Free Only
                  </button>
                </div>

                {/* Live search input filter */}
                <div className="relative max-w-xs w-full">
                  <Search size={13} className="absolute left-3.5 top-2.5 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search user..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#090b0e] border border-slate-850 focus:border-cyan-600 rounded-xl pl-9 pr-3.5 py-1.5 text-xs font-mono text-slate-300 focus:outline-none placeholder-slate-600"
                  />
                </div>
              </div>
            </div>

            {/* Custom Interactive Table */}
            <div className="overflow-x-auto flex-1 min-h-[300px]">
              <table className="w-full text-xs text-left border-collapse select-none">
                <thead>
                  <tr className="border-b border-slate-850 text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                    <th className="py-2.5 px-2 text-center">Rank</th>
                    <th className="py-2.5 px-2">Public Username</th>
                    <th className="py-2.5 px-2">Verified Full Name</th>
                    <th className="py-2.5 px-2 text-right">Total Mined</th>
                    <th className="py-2.5 px-2 text-center">Referrals</th>
                    <th className="py-2.5 px-2 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850/60 font-medium">
                  {filteredLeaderboard.map((item) => {
                    const badgeRank = item.rank === 1 ? "🥇" : item.rank === 2 ? "🥈" : item.rank === 3 ? "🥉" : `${item.rank}`;
                    const isCurrentUserRow = item.isCurrentUser;
                    
                    // Enforce privacy shield toggle visibility rules
                    let displayName = item.fullName;
                    if (isCurrentUserRow) {
                      displayName = privacyShieldActive ? `${firstName} ${lastName.charAt(0)}.` : `${firstName} ${lastName}`;
                    }

                    return (
                      <tr 
                        key={item.username} 
                        className={`transition-all hover:bg-slate-900/40 ${
                          isCurrentUserRow 
                            ? "bg-cyan-950/25 text-cyan-300 hover:bg-cyan-950/30 font-bold border-l-2 border-cyan-500" 
                            : "text-slate-300"
                        }`}
                      >
                        <td className="py-3 px-2 text-center font-mono font-bold text-slate-400 text-[11px]">
                          {badgeRank}
                        </td>
                        <td className="py-3 px-2 font-mono text-slate-200">
                          <span className="flex items-center gap-1.5">
                            <span className={isCurrentUserRow ? "text-cyan-400 font-bold font-sans" : "font-sans font-medium"}>
                              {item.username}
                            </span>
                            {item.isVip && (
                              <span className="text-[10px] font-sans font-bold leading-none select-none text-cyan-400 animate-pulse" title="VIP Account badge">
                                💎
                              </span>
                            )}
                            {isCurrentUserRow && (
                              <span className="text-[8px] font-mono uppercase font-bold text-cyan-400 ml-1.5 bg-cyan-950 px-1 py-0.5 rounded leading-none border border-cyan-800">
                                You
                              </span>
                            )}
                          </span>
                        </td>
                        <td className="py-3 px-2 text-slate-400 italic">
                          <span>{displayName}</span>
                        </td>
                        <td className="py-3 px-2 text-right font-mono font-bold text-slate-100 text-[11.5px]">
                          {item.totalMined.toLocaleString(undefined, { minimumFractionDigits: 2 })} $JWEL
                        </td>
                        <td className="py-3 px-2 text-center font-mono text-[11px] text-slate-400">
                          {item.activeReferrals} users
                        </td>
                        <td className="py-3 px-2 text-center">
                          <span className={`inline-flex items-center gap-1.5 text-[9px] font-mono px-2 py-0.5 rounded ${
                            item.isActive 
                              ? "bg-emerald-950 text-emerald-400 font-bold" 
                              : "bg-red-950 text-red-500 font-bold"
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${item.isActive ? "bg-emerald-400 animate-pulse" : "bg-red-500"}`} />
                            <span>{item.isActive ? "ACTIVE" : "PAUSED"}</span>
                          </span>
                        </td>
                      </tr>
                    );
                  })}

                  {filteredLeaderboard.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-xs font-mono text-slate-500 uppercase">
                        No matches found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Bottom active explanation panel */}
            <div className="mt-4 pt-3.5 border-t border-slate-800 leading-relaxed text-[10px] text-slate-400 space-y-1">
              <span className="text-slate-200 font-bold uppercase text-[9px] font-mono block">Dynamic Status Mechanics:</span>
              <p>
                If a registered user fails to activate their 24H clock, their status immediately flashes <code className="text-red-400 font-bold font-mono">🔴 PAUSED</code>. This encourages constant daily app re-engagement, keeping active stats high!
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* JSON Blueprint Database Document (Section 3) */}
      <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-amber-500">
              <Database size={16} />
            </div>
            <div>
              <h4 className="font-display font-bold text-sm text-white">Section 3. Backend Database Architecture Blueprint</h4>
              <p className="text-[10px] font-mono text-slate-500 uppercase">Interactive JSON Document Generator</p>
            </div>
          </div>

          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-amber-950/40 border border-amber-900/60 text-amber-500 font-bold tracking-wider">
            JSON SCHEMA
          </span>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">
          When form data submits to the smart contracts or registration API, the backend provisions a structured profile document. This sandbox visualizes the exact live document stored on the Jewel Network distributed ledger:
        </p>

        {/* Dynamic Syntax Highlighting Screen */}
        <div className="bg-[#05070a] border border-slate-850 rounded-xl p-4 font-mono text-[11px] leading-relaxed text-slate-400 overflow-x-auto select-all">
          <pre className="text-left text-slate-300">
            {dbDocument ? (
              <code>
                <span className="text-cyan-400">{"{"}</span>{"\n"}
                {"  "}<span className="text-amber-500">"user_id"</span>: <span className="text-emerald-400">"{dbDocument.user_id}"</span>,{"\n"}
                {"  "}<span className="text-amber-500">"account_tier"</span>: <span className="text-emerald-400">"{dbDocument.account_tier}"</span>,{"\n"}
                {"  "}<span className="text-amber-500">"payment_status"</span>: <span className="text-cyan-400">{"{"}</span>{"\n"}
                {"    "}<span className="text-amber-500">"has_paid_premium"</span>: <span className="text-purple-400">{dbDocument.payment_status.has_paid_premium ? "true" : "false"}</span>,{"\n"}
                {"    "}<span className="text-amber-500">"premium_tx_hash"</span>: <span className="text-emerald-400">"{dbDocument.payment_status.premium_tx_hash}"</span>,{"\n"}
                {"    "}<span className="text-amber-500">"amount_paid_usd"</span>: <span className="text-amber-400">{dbDocument.payment_status.amount_paid_usd.toFixed(2)}</span>{"\n"}
                {"  "}<span className="text-cyan-400">{"}"}</span>,{"\n"}
                {"  "}<span className="text-amber-500">"account_details"</span>: <span className="text-cyan-400">{"{"}</span>{"\n"}
                {"    "}<span className="text-amber-500">"first_name"</span>: <span className="text-emerald-400">"{dbDocument.account_details.first_name}"</span>,{"\n"}
                {"    "}<span className="text-amber-500">"last_name"</span>: <span className="text-emerald-400">"{dbDocument.account_details.last_name}"</span>,{"\n"}
                {"    "}<span className="text-amber-500">"username"</span>: <span className="text-emerald-400">"{dbDocument.account_details.username}"</span>,{"\n"}
                {"    "}<span className="text-amber-500">"gmail_address"</span>: <span className="text-emerald-400">"{dbDocument.account_details.gmail_address}"</span>,{"\n"}
                {"    "}<span className="text-amber-500">"password_hash"</span>: <span className="text-slate-500">"{dbDocument.account_details.password_hash}"</span>,{"\n"}
                {"    "}<span className="text-amber-500">"registration_date"</span>: <span className="text-slate-400">"{dbDocument.account_details.registration_date}"</span>{"\n"}
                {"  "}<span className="text-cyan-400">{"}"}</span>,{"\n"}
                {"  "}<span className="text-amber-500">"mining_metrics"</span>: <span className="text-cyan-400">{"{"}</span>{"\n"}
                {"    "}<span className="text-amber-500">"current_balance"</span>: <span className="text-amber-400">{dbDocument.mining_metrics.current_balance}</span>,{"\n"}
                {"    "}<span className="text-amber-500">"mining_multiplier"</span>: <span className="text-amber-400">{dbDocument.mining_metrics.mining_multiplier.toFixed(1)}</span>,{"\n"}
                {"    "}<span className="text-amber-500">"hourly_accumulation_rate"</span>: <span className="text-amber-400">{dbDocument.mining_metrics.hourly_accumulation_rate.toFixed(8)}</span>,{"\n"}
                {"    "}<span className="text-amber-500">"last_mining_pulse_timestamp"</span>: <span className="text-slate-400">"{dbDocument.mining_metrics.last_mining_pulse_timestamp}"</span>,{"\n"}
                {"    "}<span className="text-amber-500">"is_active_mining"</span>: <span className="text-purple-400">{dbDocument.mining_metrics.is_active_mining ? "true" : "false"}</span>{"\n"}
                {"  "}<span className="text-cyan-400">{"}"}</span>,{"\n"}
                {"  "}<span className="text-amber-500">"referral_metrics"</span>: <span className="text-cyan-400">{"{"}</span>{"\n"}
                {"    "}<span className="text-amber-500">"personal_referral_code"</span>: <span className="text-emerald-400">"{dbDocument.referral_metrics.personal_referral_code}"</span>,{"\n"}
                {"    "}<span className="text-amber-500">"pending_referrals"</span>: <span className="text-amber-400">{dbDocument.referral_metrics.pending_referrals}</span>,{"\n"}
                {"    "}<span className="text-amber-500">"successful_referrals_completed"</span>: <span className="text-amber-400">{dbDocument.referral_metrics.successful_referrals_completed}</span>,{"\n"}
                {"    "}<span className="text-amber-500">"tokens_earned_from_referrals"</span>: <span className="text-amber-400">{dbDocument.referral_metrics.tokens_earned_from_referrals.toFixed(2)}</span>{"\n"}
                {"  "}<span className="text-cyan-400">{"}"}</span>,{"\n"}
                {"  "}<span className="text-amber-500">"migration_framework"</span>: <span className="text-cyan-400">{"{"}</span>{"\n"}
                {"    "}<span className="text-amber-500">"migration_priority_queue"</span>: <span className="text-amber-400">{dbDocument.migration_framework.migration_priority_queue}</span>,{"\n"}
                {"    "}<span className="text-amber-500">"target_wallet_address"</span>: <span className="text-emerald-400">"{dbDocument.migration_framework.target_wallet_address || ""}"</span>{"\n"}
                {"  "}<span className="text-cyan-400">{"}"}</span>{"\n"}
                <span className="text-cyan-400">{"}"}</span>
              </code>
            ) : (
              <code className="text-slate-500">
                {"// Submit user details above to compile corresponding L-1 ledger JSON document..."}
              </code>
            )}
          </pre>
        </div>
      </div>

    </div>
  );
}
