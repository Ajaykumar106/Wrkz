"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Search, Loader2, ShieldCheck, CheckCircle2, Briefcase } from "lucide-react";
import { searchGlobalOpportunities } from "@/app/actions/globalSearch";

export function GlobalTab() {
  const [query, setQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState<"all" | "india" | "international">("all");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<string>("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    try {
      const response = await searchGlobalOpportunities(query, regionFilter);
      if (response.success) {
        setResults(response.content || "No results found.");
      } else {
        setResults("Could not search verified opportunities right now. Please try again.");
      }
    } catch {
      setResults("An error occurred while searching.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pb-4 flex flex-col">
      {/* Clean Trust Header (No AI Sparkle Hype) */}
      <div className="p-7 md:p-8 rounded-3xl bg-[#0A0A0A] text-white relative overflow-hidden shadow-lg">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[12px] font-bold tracking-wide uppercase mb-4">
            <Briefcase className="w-3.5 h-3.5 text-green-400" />
            Direct Work & Talent Finder
          </div>
          <h2 className="text-[26px] md:text-[34px] font-bold leading-tight mb-3">
            Search verified work, live roles & Escrow talent.
          </h2>
          <p className="text-[14px] md:text-[15px] text-white/75 max-w-xl">
            100% free search across verified India (INR/UPI) & International (USD) platforms, live open remote jobs, and WRKZ Escrow-protected specialists.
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
            placeholder="e.g. Video editing work India OR Remote React developer USD..."
            className="w-full h-14 pl-12 pr-28 rounded-2xl border-2 border-black/10 focus:border-black outline-none text-[15px] shadow-sm transition-all bg-white"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="absolute inset-y-1.5 right-1.5 px-5 rounded-xl bg-black text-white text-[14px] font-bold flex items-center gap-2 hover:bg-gray-800 disabled:opacity-50 transition-colors"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Find Work"}
          </button>
        </form>

        <div className="text-[12px] text-gray-500 font-medium px-1 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
          <span>Free unlimited search — no paywall, no fake listings, direct links only.</span>
        </div>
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
              <div className="w-10 h-10 rounded-full border-4 border-black/10 border-t-black animate-spin mb-4"></div>
              <p className="text-[14px] font-medium">Searching verified opportunities & real WRKZ profiles...</p>
            </motion.div>
          ) : results ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl border border-black/10 p-6 shadow-sm space-y-3 [&_h3]:text-[18px] [&_h3]:font-bold [&_h3]:mt-4 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_li]:text-[14px] [&_li]:leading-relaxed [&_p]:text-[14px] [&_p]:text-gray-700 [&_a]:text-blue-600 [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: results }}
            />
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-10 bg-white rounded-3xl border border-black/10 flex flex-col items-center justify-center text-gray-500 text-center px-6"
            >
              <Search className="w-9 h-9 mb-3 opacity-30" />
              <p className="text-[15px] font-semibold text-black">Search real roles & verified platforms</p>
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {[
                  "Remote coding & AI data work USD",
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
              <div className="mt-6 p-3.5 rounded-2xl bg-green-50 border border-green-200 text-[12px] text-green-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
                <span>Looking to hire directly? Use WRKZ Escrow on Home or Talent — 0 spam bids, upfront payment protection.</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
