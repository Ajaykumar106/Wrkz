"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Search, Sparkles, Loader2, Lock, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { searchGlobalOpportunities } from "@/app/actions/globalSearch";

export function GlobalTab() {
  const [query, setQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState<"all" | "india" | "international">("all");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<string>("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [searchesUsed, setSearchesUsed] = useState(0);
  const [isPro, setIsPro] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);

  useEffect(() => {
    const savedSearches = localStorage.getItem('wrkz_ai_searches');
    const proStatus = localStorage.getItem('wrkz_pro_status');
    if (savedSearches) setSearchesUsed(parseInt(savedSearches, 10) || 0);
    if (proStatus === 'true') setIsPro(true);
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    if (!isPro && searchesUsed >= 1) {
      setShowPaywall(true);
      return;
    }

    setIsLoading(true);
    setStatusMessage(null);
    try {
      const response = await searchGlobalOpportunities(query, regionFilter);
      if (response.success) {
        setResults(response.content || "No results found.");
        const newCount = searchesUsed + 1;
        setSearchesUsed(newCount);
        localStorage.setItem('wrkz_ai_searches', newCount.toString());
      } else {
        setResults("Failed to analyze global opportunities. Please try again.");
      }
    } catch {
      setResults("An error occurred while searching.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpgrade = () => {
    setIsPro(true);
    setShowPaywall(false);
    localStorage.setItem('wrkz_pro_status', 'true');
    setStatusMessage("WRKZ Pro unlocked! Unlimited India & International AI matchmaking is now active.");
  };

  return (
    <div className="pb-32 min-h-[80vh] flex flex-col">
      {/* Header */}
      <div className="p-7 md:p-8 rounded-3xl bg-gradient-to-br from-indigo-950 via-purple-950 to-black text-white relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 opacity-20 rounded-full blur-3xl -mr-20 -mt-20"></div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[12px] font-bold tracking-wide uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-blue-300" />
            AI Matchmaker
          </div>
          <h2 className="text-[28px] md:text-[36px] font-bold leading-tight mb-3">
            Find verified work or hire talent.
          </h2>
          <p className="text-[14px] md:text-[15px] text-white/75 max-w-xl">
            For Clients: Match with verified WRKZ professionals via Escrow.<br />
            For Earners: Get separate India (INR/UPI) & International (USD) paths with real links and requirements.
          </p>
        </div>
      </div>

      {/* Region Selector + Search Input */}
      <div className="py-5 space-y-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "Both (India + International)" },
            { id: "india", label: "India Only (INR / UPI)" },
            { id: "international", label: "International Only (USD)" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setRegionFilter(opt.id as any)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold transition-colors ${
                regionFilter === opt.id
                  ? "bg-black text-white"
                  : "bg-black/5 text-gray-700 hover:bg-black/10"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearch} className="relative z-10">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Globe className="w-5 h-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Video editing work in India OR AI training jobs in USD..."
            className="w-full h-14 pl-12 pr-28 rounded-2xl border-2 border-black/10 focus:border-black outline-none text-[15px] shadow-sm transition-all bg-white"
            disabled={isLoading || showPaywall}
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim() || showPaywall}
            className="absolute inset-y-1.5 right-1.5 px-5 rounded-xl bg-black text-white text-[14px] font-bold flex items-center gap-2 hover:bg-gray-800 disabled:opacity-50 transition-colors"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Match"}
          </button>
        </form>

        <div className="text-[12px] text-gray-500 font-medium px-1 flex justify-between items-center">
          {!isPro ? (
            <>
              <span>{Math.min(searchesUsed, 1)}/1 Free Matchmaker Search Used</span>
              <button
                type="button"
                onClick={() => setShowPaywall(true)}
                className="text-orange-600 font-bold flex items-center gap-1 hover:underline"
              >
                <Lock className="w-3 h-3" /> Unlock Unlimited ($99/yr)
              </button>
            </>
          ) : (
            <span className="text-green-600 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> WRKZ Pro Active — Unlimited AI Searches
            </span>
          )}
        </div>

        {statusMessage && (
          <div className="p-3 rounded-xl bg-green-50 border border-green-200 text-green-800 text-[13px] font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {statusMessage}
          </div>
        )}
      </div>

      {/* Results Section */}
      <div className="flex-1 relative z-0">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 flex flex-col items-center justify-center text-gray-500"
            >
              <div className="w-12 h-12 rounded-full border-4 border-black/10 border-t-black animate-spin mb-4"></div>
              <p className="text-[15px] font-medium animate-pulse">Analyzing verified opportunities & WRKZ talent...</p>
            </motion.div>
          ) : results ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl border border-black/10 p-6 shadow-sm space-y-3 [&_h3]:text-[18px] [&_h3]:font-bold [&_h3]:mt-4 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_li]:text-[14px] [&_li]:leading-relaxed [&_p]:text-[14px] [&_p]:text-gray-700 [&_a]:text-blue-600 [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: results }}
            />
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-12 bg-white rounded-3xl border border-black/10 flex flex-col items-center justify-center text-gray-500 text-center px-6"
            >
              <Search className="w-10 h-10 mb-3 opacity-30" />
              <p className="text-[15px] font-semibold text-black">Try a verified search</p>
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {[
                  "AI training remote jobs USD",
                  "Work from home India UPI",
                  "Need a video editor on Escrow",
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setQuery(preset)}
                    className="px-3.5 py-1.5 rounded-full bg-black/5 hover:bg-black/10 text-[12px] font-medium text-black transition-colors"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Paywall Modal */}
      <AnimatePresence>
        {showPaywall && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-3xl w-full max-w-md p-1 relative overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-600 rounded-3xl opacity-80"></div>

              <div className="bg-white rounded-[23px] relative z-10 p-8">
                <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center mb-5 shadow-md">
                  <Sparkles className="w-7 h-7 text-yellow-400" />
                </div>

                <h3 className="text-[26px] font-bold leading-tight mb-2">Unlock WRKZ Pro</h3>
                <p className="text-gray-600 mb-6 leading-relaxed text-[14px]">
                  You have used your 1 free AI Matchmaker search. Upgrade to yearly Pro for unlimited AI matchmaking, India + Global feeds, and Pro verification.
                </p>

                <div className="space-y-3 mb-6 text-[14px]">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-green-600 shrink-0" />
                    <span className="font-medium">Verified Pro Badge on Profile</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-blue-600 shrink-0" />
                    <span className="font-medium">Unlimited AI India + Global Searches</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Lock className="w-5 h-5 text-orange-600 shrink-0" />
                    <span className="font-medium">Priority Escrow Dispute Protection</span>
                  </div>
                </div>

                <div className="flex items-end gap-2 mb-6">
                  <span className="text-[40px] font-black leading-none">$99</span>
                  <span className="text-gray-500 font-bold pb-1 uppercase tracking-wider text-[12px]">/ year</span>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowPaywall(false)}
                    className="px-5 py-3.5 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleUpgrade}
                    className="flex-1 py-3.5 rounded-xl bg-black text-white font-bold shadow-md hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                  >
                    Activate Pro (Razorpay) <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
