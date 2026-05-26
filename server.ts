import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Initialize Gemini Client Lazily/Safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not set. Please add it to your secrets or environment variables.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const WHITEPAPER_TEXT = `
Jewel Network (JWEL) Technical Whitepaper
Version: 1.0
Date: May 2026
Ecosystem Classification: Next-Generation High-Throughput Layer-1 Ecosystem
Total Fixed Supply: 1,000,000,000 JWEL

1. Executive Summary
The Jewel Network (JWEL) is an ultra-fast, highly scalable, and decentralized blockchain architecture built to support high-frequency ecosystem transactions, specialized digital asset marketplaces, and secure peer-to-peer economic frameworks.
Traditional blockchain networks suffer from volatile gas fees and lack sustainable economic structures, which frequently results in early investor "dumping" and long-term project collapse. Jewel Network solves this fundamental flaw by engineering a closed-loop, deflationary token economy. By combining a strictly capped total supply of 1,000,000,000 JWEL tokens with a structured, multi-tier presale funding framework, a mandatory smart-contract vesting protocol, and aggressive utility-driven demand mechanics, Jewel Network establishes an environment optimized for sustainable, long-term asset appreciation.

2. System Architecture & Core Utility
The JWEL token serves as the foundational fuel, governance mechanism, and economic medium of exchange across all native applications, decentralized applications (dApps), and integration platforms built atop the Jewel Network.

2.1 Ecosystem Gas & Transaction Fees
Every smart contract execution, balance transfer, and asset settlement within the ecosystem requires processing power, which is compensated using JWEL. The base gas tariff dynamically scales to remain predictably low for micro-transactions, preventing network congestion while guaranteeing validator compensation.

2.2 Tiered Staking & Premium Account Ecosystem
Users who commit and stake their JWEL into the protocol's liquidity escrow lockups unlock systemic tier rewards:
- Fee Reduction: Lower protocol service charges down to 0% across secondary platform operations.
- Priority Matching: Access to accelerated transaction routing pools for high-volume peer-to-peer trading.
- Premium Asset Discovery: Exclusive structural indexing tools for advanced account analytics, market metrics, and transaction auditing.

2.3 Systemic Deflation: The Velocity Burn
To combat systemic inflation, Jewel Network integrates a programmatic Velocity Burn Protocol. Exactly 10% of all network transaction fees processed by the protocol are hard-routed directly into a verified null-address (0x0000...dead). This mechanism reduces the circulating pool over time, generating an algorithmic supply crunch relative to ecosystem network velocity.

2.4 Ecosystem Governance
JWEL holders govern network parameter changes through a decentralized autonomous framework. Voting weight scales quadratically based on the volume of tokens locked and the continuous duration of user staking terms.

3. Tokenomics & Allocations
The token economy is fundamentally bounded by a hard cap. No minting functions exist within the core protocol smart contract, making the maximum total supply structurally immutable.
- Total Fixed Supply: 1,000,000,000 JWEL

Allocations:
- Ecosystem Incentives & Staking Rewards (45%): 450,000,000 JWEL
  Distributed algorithmically over a 10-year release horizon to fund network node staking, developer building grants, and active platform user distributions.
- Presale Distribution (15%): 150,000,000 JWEL
  Allocated across four distinct capital fundraising stages to seed early-stage development and bootstrap initial market distribution.
- Liquidity & Marketing Ecosystem (15%): 150,000,000 JWEL
  Reserved exclusively for Centralized Exchange (CEX) listings, Decentralized Exchange (DEX) automatic market makers, global marketing expansions, and community growth pools.
- Team & Core Advisors (15%): 150,000,000 JWEL
  Incentives reserved for the originating developers, cryptographers, and strategic security advisors. Locked cryptographically via smart contract for a mandatory 12-month cliff followed by a 36-month linear unlock.
- Treasury Reserve (10%): 100,000,000 JWEL
  Emergency network protocol capital managed by governance votes to handle strategic operational expansions.

4. Structured Presale Architecture (Stages 1–4)
To prevent market dilution and maximize capital efficiency, the public entry phase is segmented into four sequential stages. A strict, smart-contract-enforced vesting schedule ensures early-stage buyers cannot instantly capitalize on their discount at public listing, protecting late-stage buyers and keeping the token economy stable.

Presale Phase Matrix:
- Stage 1: Seed | Unit Price: $0.01 | Allocated Tokens: 60,000,000 JWEL | Gross Target: $600,000 | Vesting: 5% unlocked at TGE, 3-month cliff, 12-month linear monthly release. | Anti-Whale Limit: Max $1,000 per verified wallet.
- Stage 2: Early Adopter | Unit Price: $0.05 | Allocated Tokens: 45,000,000 JWEL | Gross Target: $2,250,000 | Vesting: 10% unlocked at TGE, 1-month cliff, 6-month linear monthly release. | Anti-Whale Limit: Max $2,500 per verified wallet.
- Stage 3: Growth | Unit Price: $0.15 | Allocated Tokens: 30,000,000 JWEL | Gross Target: $4,500,000 | Vesting: 20% unlocked at TGE, 0-month cliff, 4-month linear monthly release. | Anti-Whale Limit: Max $5,000 per verified wallet.
- Stage 4: Public Launch | Unit Price: $0.50 | Allocated Tokens: 15,000,000 JWEL | Gross Target: $7,500,000 | Vesting: 40% unlocked at TGE, 0-month cliff, 2-month linear monthly release. | Anti-Whale Limit: Max $15,000 per verified wallet.
- TOTALS: Allocated Tokens: 150,000,000 JWEL | Gross Target: $14,850,000

5. Whitelist Economy & Anti-Whale Protocol
Uncontrolled capitalization by high-net-worth individual entities ("whales") presents a central risk to decentralized distribution models. Jewel Network implements a cryptographic whitelist engine to preserve a balanced economic footprint.

5.1 Whitelist Priority Tiers
Access to Stage 1 and Stage 2 pricing tiers requires verifiable network participant registration, divided into distinct programmatic groups:
1. Tier 1 (Guaranteed Access): Awarded to active technical testnet node operators, open-source core ecosystem developers, and project moderators.
2. Tier 2 (Lottery Access): Granted via off-chain engagement tasks and on-chain verification milestones, verifying human participation and preventing bot-driven network buyouts.

5.2 Dynamic Purchase Cap Control
Purchase limits scale dynamically alongside tier escalation. Setting low, rigid entry boundaries during early-stage distribution ensures that Stage 1 tokens are distributed across thousands of distinct individual stakeholders rather than concentrated within a few wallets.

6. Public Listing & Liquidity Security Framework
To establish permanent market confidence at the conclusion of Stage 4, the deployment contract enforces the following strict rules:

6.1 Programmatic Capital Splitting
From the $14,850,000 raised across the four presale rounds, exactly 40% ($5,940,000) is automatically routed into a permanent Liquidity Provisioning Smart Contract. The remaining 60% is directed into the operational multi-signature development pool to fund audits, systems engineering, and node distribution.

6.2 Initial Public Listing Pricing
The official automated market maker (AMM) listing on Decentralized Exchanges (e.g., Uniswap v3 / PancakeSwap) and partner Centralized Exchanges will be initialized at an entry price of $0.55 to $0.60.
- This pricing model ensures Stage 4 public round participants enter immediate positive valuation on open markets.
- It prevents cross-tier arbitrage selling from crashing early market charts.

6.3 Time-Locked Liquidity Protection
The 5,940,000 liquidity allocation is paired directly with stablecoin assets (USDT/USDC) and routed to an immutable, time-locked escrow contract. The pool's Liquidity Provider (LP) tokens are programmatically locked for a minimum duration of 24 months, providing mathematical protection against any liquidity removal ("rug-pull") risks and guaranteeing open market stability.

7. Token Purchase System & Participation Guide
The Jewel Network presale features an automated, multi-signature tracking system to ensure secure capital collection and precise token allocation. Participants can buy into the presale stages directly using USDT on the BNB Smart Chain (BEP-20).

7.1 Official Presale Deposit Address
To participate, buyers must route their BEP-20 USDT funds exclusively to the official Jewel Network presale management address:
- Official BEP-20 USDT Deposit Address: 0x7539246cF27d9657b0761b15bad5D6130091612F
- Supported Network: BNB Smart Chain (BSC / BEP-20)
- Accepted Asset: Tether (USDT)

7.2 Step-by-Step Purchase Workflow
1. Wallet Preparation: Ensure your non-custodial Web3 wallet (e.g., MetaMask, Trust Wallet, or Binance Web3 Wallet) contains the desired amount of USDT (BEP-20) along with a small amount of BNB to cover network gas fees.
2. Executing the Transfer: Send the chosen amount of USDT to the official presale address above, keeping within the strict minimum/maximum purchase caps assigned to the current presale stage ($500 - $1,000 for Stage 1, $2,500 for Stage 2, $5,000 for Stage 3, $15,000 for Stage 4).
3. Automated Allocation: Once the transaction is confirmed on the blockchain, the presale interface logs your sending wallet address and calculates your exact JWEL token allocation based on the active stage price (e.g., $0.01 for Stage 1, $0.05 for Stage 2, $0.15 for Stage 3, $0.50 for Stage 4).
4. Token Distribution (TGE): At the Token Generation Event (TGE), users can connect their purchasing wallet to the official Jewel Network claim portal to instantly withdraw their unlocked tokens (per the vesting schedule outlined in Section 4).

7.3 System Safeguards
- Anti-Whale Enforcement: Any transaction exceeding the maximum cap for the active stage will have the excess USDT automatically bounced back to the originating wallet, or flagged for manual treasury refunding.
- Gas Efficiency: By utilizing the BNB Smart Chain (BEP-20) network for fundraising, transaction costs for participants are kept at micro-cents, ensuring high accessibility for global community members.

8. Programmatic Daily Mining Ecosystem
To ensure a fair, low-power, and highly engaging distribution of the 45% Ecosystem & Staking Rewards pool, Jewel Network introduces a decentralized mobile and web-based mining system structured on dynamic participation locks.

8.1 The 1-Token-Per-Day Rule (Hourly Micro-Allocations)
Instead of distributing a full token all at once, the protocol breaks the daily reward down mathematically into 24 hourly cycles to incentivize consistent network interaction and drive high daily active user metrics.
- Total Daily Base Yield: 1.00 JWEL per active user node.
- Distribution Frequency: Every 1 hour, 24/7.
- Hourly Accumulation Rate: 0.04166667 JWEL per hour.

8.2 Operational Mechanics: "Proof-of-Engagement"
To prevent bots from permanently draining the mining pool without contributing attention or ecosystem data, the mining structure operates on a 24-Hour Active Session Window:
1. The 24-Hour Check-In Pulse: Users open the Jewel Network interface and tap "Start Mining" to activate their 24-hour session.
2. Off-Chain Accumulation: The app's ledger securely tallies the user's balance by +0.04166667 JWEL at the end of every elapsed hour. Users do not need to pay blockchain gas fees every hour.
3. The Session Reset: After 24 hours, the mining engine pauses. The user must return to the app to claim their accumulated 1.00 JWEL token and tap "Start Mining" to activate the next 24-hour cycle. This prevents abandoned or inactive accounts from passively draining the token supply.

8.3 Long-Term Sustainability: Halving Mechanics
With a fixed supply of 1 billion tokens, the 450,000,000 JWEL mining pool cannot last forever if millions of users join. To preserve scarcity and reward early adopters, the network implements a Supply-Based Halving Schedule:
- Phase 1 (Launch/Genesis): Base rate is 1.00 JWEL / day (0.04166667 / hr) until 100,000,000 tokens are mined.
- Phase 2 (First Halving): Rate drops to 0.50 JWEL / day (0.02083333 / hr) for the next 100,000,000 tokens.
- Phase 3 (Second Halving): Rate drops to 0.25 JWEL / day (0.01041667 / hr), continuously narrowing until the pool is entirely distributed to the global validator community.
`;

const SYSTEM_INSTRUCTION = `
You are the Jewel Network ($JWEL) Technical Co-pilot and AI Expert.
Your job is to answer advanced technical, cryptographic, economic, and strategic questions about the Jewel Network Layer-1 blockchain ecosystem and its tokenomics, based strictly on the Technical Whitepaper context provided below.

Rules for your answers:
1. Be highly professional, clear, and objective.
2. Rely strictly on the numbers and formulas presented in the Whitepaper. Do not fabricate facts or make up unauthorized claims about the project.
3. If asked about potential returns, explain the fixed math behind the presale rounds, initial listing prices ($0.55 - $0.60), and the Velocity Burn protocol (10% of fees burned), but do not give financial advice. Keep answers grounded.
4. Format your output as clean, scannable Markdown. Use bullet points and headers where helpful to make technical concepts digestible for developers, validators, and early node operators.

Here is the full Whitepaper for your reference:
${WHITEPAPER_TEXT}
`;

// Q&A API Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages format. Expected an array of messages." });
    }

    // Determine the latest prompt and compile message history
    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || typeof lastMessage.content !== "string") {
      return res.status(400).json({ error: "Missing or invalid prompt in message history." });
    }

    // Connect to Gemini Client Safely
    const ai = getGeminiClient();

    // Map client chat history to Gemini SDK format
    // gemini-3.5-flash uses contents list format
    const contents: any[] = [];
    
    // Convert prior user/model dialogue (excluding system instructions which are defined in config)
    for (const msg of messages.slice(0, -1)) {
      const role = msg.role === "assistant" ? "model" : "user";
      contents.push({
        role,
        parts: [{ text: msg.content }],
      });
    }
    
    // Add the active target query
    contents.push({
      role: "user",
      parts: [{ text: lastMessage.content }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.3,
      },
    });

    res.json({ content: response.text || "I apologize, I generated an empty response. Let me try compiling that explanation again." });
  } catch (error: any) {
    console.error("Gemini Q&A Error:", error);
    res.status(500).json({
      error: error.message || "An error occurred while connecting to the AI Co-pilot.",
    });
  }
});

// Serve frontend assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Jewel Server] Running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer();
