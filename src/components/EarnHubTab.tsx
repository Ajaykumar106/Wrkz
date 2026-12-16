"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  ShieldCheck,
  ExternalLink,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Users,
  Bookmark,
  Copy,
  Check,
  X,
  ChevronRight,
  Laptop,
  FileCheck2,
  Award,
  ListChecks,
  IndianRupee,
  DollarSign,
} from "lucide-react";
import {
  VERIFIED_OPPORTUNITIES,
  DISCONTINUED_NOTICES,
  EarningRegion,
  VerifiedOpportunity,
} from "@/data/verifiedOpportunities";
import type { LiveCheckResult } from "@/app/api/live-check/route";

interface EarnHubProps {
  user: any;
  freelancers: any[];
  searchQuery: string;
  onHireUser: (recipient: { id: string; name: string; niche: string; verified: boolean }) => void;
  onOpenAuth: () => void;
  initialRegion?: EarningRegion;
}

export function EarnHubTab({
  user,
  freelancers,
  searchQuery,
  onHireUser,
  onOpenAuth,
  initialRegion = "india",
}: EarnHubProps) {
  const [region, setRegion] = useState<EarningRegion>(initialRegion);
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("All");
  const [selectedOpp, setSelectedOpp] = useState<VerifiedOpportunity | null>(null);
  const [liveChecks, setLiveChecks] = useState<Record<string, LiveCheckResult>>({});
  const [lastCheckedAt, setLastCheckedAt] = useState<string | null>(null);
  const [isCheckingLive, setIsCheckingLive] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [verifiedHereMap, setVerifiedHereMap] = useState<Record<string, string[]>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const todayKey = new Date().toISOString().slice(0, 10);
  const storageKey = `wrkz_daily_check_${todayKey}`;

  useEffect(() => {
    setRegion(initialRegion);
  }, [initialRegion]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("wrkz_saved_opps");
      if (saved) setSavedIds(JSON.parse(saved));

      const verifiedMap = localStorage.getItem("wrkz_user_verified_opps");
      if (verifiedMap) setVerifiedHereMap(JSON.parse(verifiedMap));

      const cachedCheck = localStorage.getItem(storageKey);
      if (cachedCheck) {
        const parsed = JSON.parse(cachedCheck);
        setLiveChecks(parsed.results || {});
        setLastCheckedAt(parsed.checkedAt || null);
      } else {
        runLiveCheck(false);
      }
    } catch {
      runLiveCheck(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const runLiveCheck = async (force: boolean) => {
    setIsCheckingLive(true);
    try {
      const res = await fetch(`/api/live-check${force ? "?force=true" : ""}`);
      if (res.ok) {
        const data = await res.json();
        setLiveChecks(data.results || {});
        setLastCheckedAt(data.checkedAt || new Date().toISOString());
        localStorage.setItem(
          storageKey,
          JSON.stringify({
            checkedAt: data.checkedAt,
            results: data.results,
          })
        );
      }
    } catch {
      // Keep previous cached status if offline
    } finally {
      setIsCheckingLive(false);
    }
  };

  const toggleSave = (id: string) => {
    const next = savedIds.includes(id) ? savedIds.filter((x) => x !== id) : [...savedIds, id];
    setSavedIds(next);
    localStorage.setItem("wrkz_saved_opps", JSON.stringify(next));
  };

  const toggleUserVerifiedHere = (oppId: string) => {
    if (!user) {
      onOpenAuth();
      return;
    }
    const displayName = user.user_metadata?.full_name || user.email?.split("@")[0] || "WRKZ Member";
    const current = verifiedHereMap[oppId] || [];
    const nextList = current.includes(displayName)
      ? current.filter((n) => n !== displayName)
      : [...current, displayName];
    const nextMap = { ...verifiedHereMap, [oppId]: nextList };
    setVerifiedHereMap(nextMap);
    localStorage.setItem("wrkz_user_verified_opps", JSON.stringify(nextMap));
  };

  const copyChecklist = (opp: VerifiedOpportunity) => {
    const text = `${opp.name} (${opp.region.toUpperCase()})\nLink: ${opp.applyUrl}\nPay: ${opp.payRange}\nPayout: ${opp.payoutMethods.join(", ")}\nRequirements:\n- Skills: ${opp.requirements.skills.join("; ")}\n- Equipment: ${opp.requirements.equipment.join("; ")}\n- KYC/Docs: ${opp.requirements.kycAndDocs.join("; ")}\nProcess:\n${opp.processSteps.map((s, i) => `${i + 1}. ${s}`).join("\n")}`;
    navigator.clipboard.writeText(text);
    setCopiedId(opp.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const regionOpps = useMemo(
    () => VERIFIED_OPPORTUNITIES.filter((o) => o.region === region),
    [region]
  );

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(regionOpps.map((o) => o.category)))],
    [regionOpps]
  );

  const filteredOpps = useMemo(() => {
    return regionOpps.filter((opp) => {
      if (categoryFilter !== "All" && opp.category !== categoryFilter) return false;
      if (difficultyFilter !== "All" && opp.difficulty !== difficultyFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          opp.name.toLowerCase().includes(q) ||
          opp.tagline.toLowerCase().includes(q) ||
          opp.category.toLowerCase().includes(q) ||
          opp.payoutMethods.some((p) => p.toLowerCase().includes(q)) ||
          opp.requirements.skills.some((s) => s.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [regionOpps, categoryFilter, difficultyFilter, searchQuery]);

  const liveSummary = useMemo(() => {
    const ids = regionOpps.map((o) => o.id);
    const checked = ids.filter((id) => liveChecks[id]);
    const okCount = checked.filter(
      (id) => liveChecks[id].status === "live" || liveChecks[id].status === "protected"
    ).length;
    return { total: ids.length, okCount, checkedCount: checked.length };
  }, [regionOpps, liveChecks]);

  const getMatchingUsers = (opp: VerifiedOpportunity) => {
    const dbMatches = freelancers.filter((f) => {
      const niche = (f.niches?.[0] || "").toLowerCase();
      return opp.matchingNiches.some((m) => niche.includes(m.toLowerCase()) || m.toLowerCase().includes(niche));
    });
    return dbMatches.slice(0, 3);
  };

  return (
    <div className="pb-4 space-y-6">
      {/* Top Hero & Daily Live Check Bar */}
      <div className="bg-white border border-black/10 rounded-3xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 text-[12px] font-bold mb-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Live Daily Verification Active ({todayKey})
            </div>
            <h2 className="text-[24px] md:text-[28px] font-black tracking-tight">
              Verified Real Earning Paths
            </h2>
            <p className="text-[14px] text-gray-600 mt-1">
              India & International separated cleanly — with official apply links, exact requirements, step-by-step process & real WRKZ users.
            </p>
          </div>

          <button
            onClick={() => runLiveCheck(true)}
            disabled={isCheckingLive}
            className="h-11 px-5 rounded-full bg-black text-white text-[13px] font-bold flex items-center justify-center gap-2 hover:bg-gray-800 active:scale-95 transition-all shrink-0 disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 ${isCheckingLive ? "animate-spin" : ""}`} />
            {isCheckingLive ? "Checking All Links..." : "Run Live Check Now"}
          </button>
        </div>

        {/* Live Check Status Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#F7F9F9] border border-black/5 text-[13px]">
          <div className="flex items-center gap-2 font-semibold text-gray-800">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            <span>
              {liveSummary.checkedCount > 0
                ? `${liveSummary.okCount}/${liveSummary.total} ${region === "india" ? "India" : "International"} Portals Verified Online Today`
                : "Running today's live HTTP reachability check..."}
            </span>
          </div>
          {lastCheckedAt && (
            <div className="flex items-center gap-1.5 text-gray-500 text-[12px]">
              <Clock className="w-3.5 h-3.5" />
              Last Checked: {new Date(lastCheckedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </div>
          )}
        </div>

        {/* STRICT REGION SEPARATION: INDIA vs INTERNATIONAL */}
        <div className="grid grid-cols-2 gap-3 mt-5">
          <button
            onClick={() => {
              setRegion("india");
              setCategoryFilter("All");
            }}
            className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
              region === "india"
                ? "bg-black text-white border-black shadow-md"
                : "bg-white text-black border-black/10 hover:bg-black/5"
            }`}
          >
            <div>
              <div className="text-[11px] uppercase tracking-wider font-bold opacity-70">Domestic</div>
              <div className="text-[16px] font-bold flex items-center gap-1.5 mt-0.5">
                <IndianRupee className="w-4 h-4" /> India (INR / UPI)
              </div>
            </div>
            <span className={`text-[12px] font-bold px-2.5 py-1 rounded-full ${region === "india" ? "bg-white/20 text-white" : "bg-black/5 text-gray-600"}`}>
              {VERIFIED_OPPORTUNITIES.filter((o) => o.region === "india").length}
            </span>
          </button>

          <button
            onClick={() => {
              setRegion("international");
              setCategoryFilter("All");
            }}
            className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
              region === "international"
                ? "bg-black text-white border-black shadow-md"
                : "bg-white text-black border-black/10 hover:bg-black/5"
            }`}
          >
            <div>
              <div className="text-[11px] uppercase tracking-wider font-bold opacity-70">Global Remote</div>
              <div className="text-[16px] font-bold flex items-center gap-1.5 mt-0.5">
                <DollarSign className="w-4 h-4" /> International (USD)
              </div>
            </div>
            <span className={`text-[12px] font-bold px-2.5 py-1 rounded-full ${region === "international" ? "bg-white/20 text-white" : "bg-black/5 text-gray-600"}`}>
              {VERIFIED_OPPORTUNITIES.filter((o) => o.region === "international").length}
            </span>
          </button>
        </div>

        {/* Category & Difficulty Filters */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${
                categoryFilter === cat
                  ? "bg-black text-white"
                  : "bg-black/5 text-gray-700 hover:bg-black/10"
              }`}
            >
              {cat}
            </button>
          ))}

          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="ml-auto px-3 py-1.5 rounded-full bg-black/5 text-[12px] font-semibold outline-none cursor-pointer"
          >
            <option value="All">All Levels</option>
            <option value="Beginner Friendly">Beginner Friendly</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Expert / Vetted">Expert / Vetted</option>
          </select>
        </div>
      </div>

      {/* Discontinued / Caution Notice */}
      {region === "india" && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-[13px] text-amber-900">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Verified Removal Notice: </span>
            {DISCONTINUED_NOTICES[0].name} — {DISCONTINUED_NOTICES[0].note}
          </div>
        </div>
      )}

      {/* Opportunity Cards */}
      <div className="space-y-4">
        {filteredOpps.length === 0 ? (
          <div className="bg-white border border-black/10 rounded-3xl p-12 text-center text-gray-500">
            No verified platforms match your current filter. Try clearing the search or switching between India & International.
          </div>
        ) : (
          filteredOpps.map((opp) => {
            const check = liveChecks[opp.id];
            const matchedUsers = getMatchingUsers(opp);
            const selfVerifiedList = verifiedHereMap[opp.id] || [];
            const isSaved = savedIds.includes(opp.id);

            return (
              <motion.article
                key={opp.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-black/10 rounded-3xl p-5 md:p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.07)] transition-shadow"
              >
                {/* Header Row */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-black text-white">
                        {opp.region === "india" ? "India · INR" : "International · USD"}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/5 text-gray-700">
                        {opp.category}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700">
                        {opp.difficulty}
                      </span>
                    </div>
                    <h3 className="text-[20px] font-bold text-black">{opp.name}</h3>
                    <p className="text-[14px] text-gray-600 mt-0.5">{opp.tagline}</p>
                  </div>

                  {/* Live Check Badge */}
                  <div className="flex items-center gap-2 shrink-0">
                    {check ? (
                      <div
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1.5 border ${
                          check.status === "live"
                            ? "bg-green-50 text-green-700 border-green-200"
                            : check.status === "protected"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-red-50 text-red-700 border-red-200"
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>
                          {check.label} {check.httpCode ? `(${check.httpCode})` : ""} · {check.latencyMs}ms
                        </span>
                      </div>
                    ) : (
                      <div className="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-gray-100 text-gray-600">
                        Pending Daily Check
                      </div>
                    )}
                    <button
                      onClick={() => toggleSave(opp.id)}
                      className="p-2 rounded-full hover:bg-black/5 transition-colors"
                      title={isSaved ? "Remove Bookmark" : "Save Opportunity"}
                    >
                      <Bookmark
                        className={`w-5 h-5 ${isSaved ? "fill-black text-black" : "text-gray-400"}`}
                      />
                    </button>
                  </div>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-[#FCFCFD] border border-black/5 mb-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase text-gray-400">Earning Potential</div>
                    <div className="text-[14px] font-bold text-black mt-0.5">{opp.payRange}</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase text-gray-400">Payout Method</div>
                    <div className="text-[13px] font-semibold text-gray-800 mt-0.5">
                      {opp.payoutMethods.join(" · ")}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase text-gray-400">Cycle & Gate</div>
                    <div className="text-[13px] font-semibold text-gray-800 mt-0.5">{opp.payoutSchedule}</div>
                  </div>
                </div>

                {/* Quick Requirements & 1st Step Preview */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-[13px]">
                  <div className="p-3.5 rounded-2xl bg-gray-50 border border-black/5">
                    <div className="font-bold text-black flex items-center gap-1.5 mb-1.5">
                      <FileCheck2 className="w-4 h-4 text-blue-600" /> Key Requirements
                    </div>
                    <ul className="space-y-1 text-gray-700 list-disc list-inside">
                      <li>{opp.requirements.skills[0]}</li>
                      <li>{opp.requirements.kycAndDocs.join(", ")}</li>
                      <li>{opp.requirements.eligibility}</li>
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-gray-50 border border-black/5">
                    <div className="font-bold text-black flex items-center gap-1.5 mb-1.5">
                      <ListChecks className="w-4 h-4 text-purple-600" /> Quick Process ({opp.processSteps.length} Steps)
                    </div>
                    <ol className="space-y-1 text-gray-700 list-decimal list-inside">
                      <li>{opp.processSteps[0]}</li>
                      <li>{opp.processSteps[1]}</li>
                    </ol>
                  </div>
                </div>

                {/* Real Users Section */}
                <div className="pt-3 border-t border-black/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[12px] font-bold text-gray-500 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> Real WRKZ Users:
                    </span>
                    {matchedUsers.length > 0 ? (
                      matchedUsers.map((u) => (
                        <button
                          key={u.id}
                          onClick={() =>
                            onHireUser({
                              id: u.user_id,
                              name: u.users?.name || "Verified Member",
                              niche: u.niches?.[0] || opp.category,
                              verified: true,
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/5 hover:bg-black hover:text-white text-[12px] font-semibold transition-colors"
                        >
                          <CheckCircle2 className="w-3 h-3 text-blue-500" />
                          {u.users?.name || "WRKZ Pro"}
                        </button>
                      ))
                    ) : (
                      <span className="text-[12px] text-gray-400">Be the first WRKZ user verified here</span>
                    )}
                    {selfVerifiedList.map((name) => (
                      <span
                        key={name}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-50 border border-green-200 text-green-800 text-[12px] font-semibold"
                      >
                        <CheckCircle2 className="w-3 h-3" /> {name}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => toggleUserVerifiedHere(opp.id)}
                    className="text-[12px] font-bold text-black underline underline-offset-2 hover:opacity-70 shrink-0 text-left"
                  >
                    + I Work Here (Add My Profile)
                  </button>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={opp.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-5 rounded-full bg-black text-white text-[13px] font-bold inline-flex items-center gap-2 hover:bg-gray-800 transition-colors"
                  >
                    Apply on Official Site <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={() => setSelectedOpp(opp)}
                    className="h-10 px-5 rounded-full border border-black/15 text-[13px] font-bold inline-flex items-center gap-1.5 hover:bg-black/5 transition-colors"
                  >
                    Full Requirements & Process <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => copyChecklist(opp)}
                    className="h-10 px-4 rounded-full bg-black/5 text-[13px] font-semibold inline-flex items-center gap-1.5 hover:bg-black/10 transition-colors ml-auto"
                  >
                    {copiedId === opp.id ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                    {copiedId === opp.id ? "Copied" : "Copy Guide"}
                  </button>
                </div>
              </motion.article>
            );
          })
        )}
      </div>

      {/* Full Details Modal */}
      <AnimatePresence>
        {selectedOpp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedOpp(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl w-full max-w-2xl max-h-[88vh] overflow-y-auto shadow-2xl p-6 md:p-8"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-black/5">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-black text-white">
                    {selectedOpp.region === "india" ? "India (INR)" : "International (USD)"}
                  </span>
                  <h3 className="text-[24px] font-black mt-2">{selectedOpp.name}</h3>
                  <p className="text-[14px] text-gray-600">{selectedOpp.tagline}</p>
                </div>
                <button
                  onClick={() => setSelectedOpp(null)}
                  className="p-2 rounded-full hover:bg-black/5"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6 py-5">
                <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-[#F7F9F9]">
                  <div>
                    <div className="text-[11px] font-bold uppercase text-gray-400">Earning Rate</div>
                    <div className="text-[16px] font-bold mt-0.5">{selectedOpp.payRange}</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase text-gray-400">Payouts</div>
                    <div className="text-[14px] font-semibold mt-0.5">{selectedOpp.payoutMethods.join(", ")}</div>
                  </div>
                </div>

                {/* Proper Requirements */}
                <div>
                  <h4 className="font-bold text-[15px] mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4 text-blue-600" /> Complete Requirements
                  </h4>
                  <div className="space-y-2.5 text-[13px] bg-gray-50 p-4 rounded-2xl border border-black/5">
                    <div>
                      <strong className="text-black">Skills Needed:</strong>{" "}
                      <span className="text-gray-700">{selectedOpp.requirements.skills.join("; ")}</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <Laptop className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-black">Equipment:</strong>{" "}
                        <span className="text-gray-700">{selectedOpp.requirements.equipment.join("; ")}</span>
                      </div>
                    </div>
                    <div>
                      <strong className="text-black">KYC / Documents:</strong>{" "}
                      <span className="text-gray-700">{selectedOpp.requirements.kycAndDocs.join("; ")}</span>
                    </div>
                    <div>
                      <strong className="text-black">Assessments / Tests:</strong>{" "}
                      <span className="text-gray-700">{selectedOpp.requirements.assessments.join("; ")}</span>
                    </div>
                    <div>
                      <strong className="text-black">Eligibility:</strong>{" "}
                      <span className="text-gray-700">{selectedOpp.requirements.eligibility}</span>
                    </div>
                  </div>
                </div>

                {/* Step-by-Step Process */}
                <div>
                  <h4 className="font-bold text-[15px] mb-3 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-green-600" /> Step-by-Step Earning Process
                  </h4>
                  <ol className="space-y-2.5">
                    {selectedOpp.processSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-3 text-[13px] bg-white border border-black/5 p-3 rounded-xl">
                        <span className="w-6 h-6 rounded-full bg-black text-white text-[11px] font-bold grid place-items-center shrink-0">
                          {i + 1}
                        </span>
                        <span className="text-gray-800 leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Scam Warning */}
                <div className="p-4 rounded-2xl bg-red-50 border border-red-100 text-[13px] text-red-900 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Anti-Scam Rule: </strong>
                    {selectedOpp.scamWarningNote}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-black/5 flex flex-wrap gap-3 justify-between items-center">
                <a
                  href={selectedOpp.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] font-semibold text-gray-600 hover:text-black underline"
                >
                  Visit Homepage ({selectedOpp.officialUrl})
                </a>
                <a
                  href={selectedOpp.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-6 rounded-full bg-black text-white text-[14px] font-bold inline-flex items-center gap-2 hover:bg-gray-800"
                >
                  Open Official Application <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
