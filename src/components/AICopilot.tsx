import { useState, useRef, useEffect } from "react";
import { Message } from "../types";
import { Bot, User, Send, Sparkles, Trash2, ArrowRight, HelpCircle, AlertCircle } from "lucide-react";

export default function AICopilot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-message",
      role: "assistant",
      content: "Hello! I am your **Jewel Network AI Technical Co-pilot**, loaded with the entire May 2026 specifications. Ask me any advanced questions on our high-throughput protocol layer, Velocity Burn deflation, vesting structures, listing pools, or our hourly Proof-of-Engagement mining mechanics!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestionPrompts = [
    { label: "Explain Velocity Burn", q: "How does the Velocity Burn Protocol reduce circulating supply?" },
    { label: "PoE Hourly Mining", q: "Explain the Hourly Mining Protocol and how the 24-Hour Active check-in and Halving rules prevent passive draining." },
    { label: "Anti-Whale Mechanics", q: "How does the Whitelist Priority Tiers and dynamic purchase caps prevent Whales from dumping on listing?" },
    { label: "DEX Liquidity Split", q: "What happens to the $14.85M raised in the presale, and how is it secured from rug-pulls?" },
  ];

  const valueMessageSync = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    valueMessageSync();
  }, [messages, loading]);

  const handleSendMessage = async (rawQuery: string) => {
    if (!rawQuery.trim() || loading) return;

    setErrorText(null);
    const userMsg: Message = {
      id: Math.random().toString(),
      role: "user",
      content: rawQuery.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(({ role, content }) => ({ role, content })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "An error occurred during transaction processing. Please verify the server state.");
      }

      const copilotMsg: Message = {
        id: Math.random().toString(),
        role: "assistant",
        content: data.content,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, copilotMsg]);
    } catch (err: any) {
      console.error(err);
      setErrorText(err.message || "Failed to establish a secure link to the Gemini processor. Please check that you have added your GEMINI_API_KEY inside the secrets panel.");
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "welcome-message",
        role: "assistant",
        content: "Hello! I am your **Jewel Network AI Technical Co-pilot**, loaded with the entire May 2026 specifications. Ask me any advanced questions on our high-throughput protocol layer, Velocity Burn deflation, vesting structures, or listing pools!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setErrorText(null);
  };

  return (
    <div className="bg-[#0f131a] border border-[#1e293b] rounded-2xl flex flex-col h-[580px] overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="bg-slate-900/40 border-b border-slate-800 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-cyan-950/80 border border-cyan-800/80 flex items-center justify-center text-cyan-400">
            <Sparkles size={16} className="animate-pulse" />
          </div>
          <div>
            <h3 className="font-display font-bold text-sm text-white flex items-center gap-1.5">
              <span>$JWEL Technical Co-pilot</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </h3>
            <span className="text-[10px] text-slate-500 font-mono">Powered by Gemini 3.5 Flash</span>
          </div>
        </div>
        <button
          onClick={handleClearChat}
          className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
          title="Reset chat stream"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Messages viewable container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isModel = msg.role === "assistant";
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[85%] ${isModel ? "mr-auto" : "ml-auto flex-row-reverse"}`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                  isModel
                    ? "bg-cyan-950/60 border-cyan-900 text-cyan-400"
                    : "bg-slate-800 border-slate-700 text-slate-200"
                }`}
              >
                {isModel ? <Bot size={14} /> : <User size={14} />}
              </div>

              <div className="space-y-1">
                <div
                  className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    isModel
                      ? "bg-[#090b0e] border border-slate-850 text-slate-300"
                      : "bg-cyan-600 border border-cyan-500 text-white shadow-md shadow-cyan-950/20"
                  }`}
                >
                  {/* Clean custom markdown inline tags */}
                  {msg.content.split("\n").map((para, pIdx) => {
                    // Quick check to replace standard markdown strong tags in rendering
                    let cleaned = para;
                    const parts = [];
                    let lastIdx = 0;
                    const regex = /\*\*(.*?)\*\*/g;
                    let match;

                    while ((match = regex.exec(cleaned)) !== null) {
                      if (match.index > lastIdx) {
                        parts.push(cleaned.substring(lastIdx, match.index));
                      }
                      parts.push(
                        <strong key={match.index} className={isModel ? "text-cyan-400 font-bold" : "text-white font-extrabold"}>
                          {match[1]}
                        </strong>
                      );
                      lastIdx = regex.lastIndex;
                    }

                    if (lastIdx < cleaned.length) {
                      parts.push(cleaned.substring(lastIdx));
                    }

                    return (
                      <p key={pIdx} className={pIdx > 0 ? "mt-2" : ""}>
                        {parts.length > 0 ? parts : cleaned}
                      </p>
                    );
                  })}
                </div>
                <span className="text-[9px] text-slate-500 font-mono block pl-1">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {/* Loading Bubble */}
        {loading && (
          <div className="flex gap-3 max-w-[85%] mr-auto">
            <div className="w-7 h-7 rounded-lg bg-cyan-950/60 border border-cyan-900 text-cyan-400 flex items-center justify-center shrink-0">
              <Bot size={14} />
            </div>
            <div className="bg-[#090b0e] border border-slate-850 text-slate-400 p-3 rounded-2xl text-xs flex items-center gap-1.5 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              <span className="ml-1 font-mono text-[10px]">analyzing tokenomics...</span>
            </div>
          </div>
        )}

        {/* Error Notification */}
        {errorText && (
          <div className="p-3 rounded-xl bg-red-950/20 border border-red-500/30 text-xs text-red-300 flex gap-2 leading-relaxed">
            <AlertCircle className="text-red-400 shrink-0 mt-0.5" size={16} />
            <div className="space-y-1">
              <p>{errorText}</p>
              <button
                onClick={() => handleSendMessage(messages[messages.length - 1]?.content || "")}
                className="text-red-400 font-bold underline hover:text-red-300 mt-1 block"
              >
                Retry Request
              </button>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion tabs if chat is at the start */}
      {messages.length === 1 && (
        <div className="p-4 border-t border-slate-900 bg-[#090b0e]/35 space-y-2 select-none">
          <span className="text-[10px] text-slate-500 font-mono block tracking-wider uppercase">
            Curated Research Queries
          </span>
          <div className="grid grid-cols-2 gap-2">
            {suggestionPrompts.map((sug, sidx) => (
              <button
                key={sidx}
                onClick={() => handleSendMessage(sug.q)}
                className="p-2 bg-[#090b0e] hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-left text-[11px] rounded-lg text-slate-300 transition-colors flex justify-between items-center group cursor-pointer"
              >
                <span className="truncate pr-1">{sug.label}</span>
                <ArrowRight size={10} className="text-slate-500 group-hover:text-cyan-400 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input controls */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputValue);
        }}
        className="border-t border-slate-800 p-3 bg-slate-950 flex gap-2 items-center"
      >
        <input
          id="chat-input"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask about Velocity Burn, Vesting math, LP lockup limits..."
          disabled={loading}
          className="flex-1 bg-[#090b0e] border border-slate-850 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none focus:border-cyan-500 transition-colors placeholder-slate-500"
        />
        <button
          id="send-chat-btn"
          type="submit"
          disabled={loading || !inputValue.trim()}
          className="p-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 disabled:text-slate-500 text-white transition-all duration-200 flex items-center justify-center cursor-pointer shrink-0"
        >
          <Send size={14} />
        </button>
      </form>
    </div>
  );
}
