"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Briefcase,
  ExternalLink,
  RefreshCw,
  Globe,
  Building2,
  Clock,
  ShieldCheck,
} from "lucide-react";
import type { LiveOpenJob } from "@/app/api/live-jobs/route";

export function LiveOpenJobsSection({
  searchQuery,
  onOpenOnboarding,
}: {
  searchQuery: string;
  onOpenOnboarding: () => void;
}) {
  const [jobs, setJobs] = useState<LiveOpenJob[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);
  const [regionTab, setRegionTab] = useState<"india_eligible" | "international">("india_eligible");
  const [showAll, setShowAll] = useState(false);

  const loadJobs = async (force = false) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/live-jobs${force ? "?force=true" : ""}`);
      if (res.ok) {
        const data = await res.json();
        setJobs(Array.isArray(data.jobs) ? data.jobs : []);
        setFetchedAt(data.fetchedAt || null);
      }
    } catch {
      // Keep existing jobs if offline
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadJobs(false);
  }, []);

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      if (job.regionGroup !== regionTab) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.category.toLowerCase().includes(q) ||
        job.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [jobs, regionTab, searchQuery]);

  const visibleJobs = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section
      id="section-live-jobs"
      className="bg-white border border-black/10 rounded-3xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[11px] font-bold mb-2">
            <Globe className="w-3.5 h-3.5" />
            Direct Open Remote Roles (Live Feed)
          </div>
          <h3 className="text-[20px] font-black tracking-tight">
            Currently Hiring Remote Openings
          </h3>
          <p className="text-[13px] text-gray-600 mt-0.5">
            Real individual job openings pulled live from verified remote boards (Remotive & Arbeitnow) — direct role apply links, not generic homepages.
          </p>
        </div>

        <button
          onClick={() => loadJobs(true)}
          disabled={isLoading}
          className="h-10 px-4 rounded-full border border-black/15 text-[12px] font-bold inline-flex items-center gap-1.5 hover:bg-black/5 transition-colors shrink-0 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
          Refresh Roles
        </button>
      </div>

      {/* Region Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            onClick={() => {
              setRegionTab("india_eligible");
              setShowAll(false);
            }}
            className={`px-4 py-2 rounded-full text-[12px] font-bold transition-colors ${
              regionTab === "india_eligible"
                ? "bg-black text-white"
                : "bg-black/5 text-gray-700 hover:bg-black/10"
            }`}
          >
            India / Worldwide Eligible ({jobs.filter((j) => j.regionGroup === "india_eligible").length})
          </button>
          <button
            onClick={() => {
              setRegionTab("international");
              setShowAll(false);
            }}
            className={`px-4 py-2 rounded-full text-[12px] font-bold transition-colors ${
              regionTab === "international"
                ? "bg-black text-white"
                : "bg-black/5 text-gray-700 hover:bg-black/10"
            }`}
          >
            International Regional ({jobs.filter((j) => j.regionGroup === "international").length})
          </button>
        </div>

        {fetchedAt && (
          <span className="text-[11px] text-gray-500 flex items-center gap-1">
            <Clock className="w-3 h-3" /> Updated {new Date(fetchedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        )}
      </div>

      {/* Job Cards */}
      {isLoading ? (
        <div className="py-10 text-center text-[14px] text-gray-500">
          Fetching live open remote roles...
        </div>
      ) : visibleJobs.length === 0 ? (
        <div className="py-8 text-center text-[14px] text-gray-500 bg-[#FCFCFD] rounded-2xl border border-black/5">
          No open roles match your current filter. Try switching region tabs or clearing search.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visibleJobs.map((job) => (
            <div
              key={job.id}
              className="p-4 rounded-2xl bg-[#FCFCFD] border border-black/10 flex flex-col justify-between gap-3 hover:border-black/25 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-black/5 text-[10px] font-bold text-gray-700">
                    {job.source} · {job.publishedAt}
                  </span>
                  <span className="text-[11px] font-semibold text-green-700 truncate max-w-[160px]">
                    {job.salary}
                  </span>
                </div>
                <h4 className="font-bold text-[15px] text-black leading-snug">{job.title}</h4>
                <div className="text-[12px] text-gray-600 mt-1 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span className="font-medium truncate">{job.company}</span>
                  <span>·</span>
                  <span className="truncate">{job.location}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2.5 border-t border-black/5">
                <span className="text-[11px] font-medium text-gray-500 flex items-center gap-1">
                  <Briefcase className="w-3 h-3" /> {job.category}
                </span>
                <a
                  href={job.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full bg-black text-white text-[12px] font-bold inline-flex items-center gap-1 hover:bg-gray-800"
                >
                  Apply Direct <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {filtered.length > 6 && (
        <div className="text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-5 py-2 rounded-full border border-black/15 text-[12px] font-bold hover:bg-black/5"
          >
            {showAll ? "Show Less Roles" : `Show All ${filtered.length} Open Roles`}
          </button>
        </div>
      )}

      {/* WRKZ Marketplace Advantage Banner */}
      <div className="p-4 rounded-2xl bg-gray-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
          <div className="text-[12px] leading-relaxed">
            <strong>Skip 500-applicant job queues:</strong> List your verified profile on WRKZ so clients hire you directly with upfront Razorpay Escrow protection.
          </div>
        </div>
        <button
          onClick={onOpenOnboarding}
          className="px-4 py-2 rounded-full bg-white text-black text-[12px] font-bold shrink-0 hover:bg-gray-100"
        >
          Get Listed on WRKZ
        </button>
      </div>
    </section>
  );
}
