import { NextResponse } from "next/server";

export interface LiveOpenJob {
  id: string;
  title: string;
  company: string;
  category: string;
  location: string;
  regionGroup: "india_eligible" | "international";
  salary: string;
  url: string;
  source: "Remotive" | "Arbeitnow";
  publishedAt: string;
  tags: string[];
}

let cachedJobs: { fetchedAt: number; jobs: LiveOpenJob[] } | null = null;
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;

function isWorldwideOrIndiaEligible(locationStr: string): boolean {
  const loc = (locationStr || "").toLowerCase();
  if (!loc) return true;
  return (
    loc.includes("anywhere") ||
    loc.includes("worldwide") ||
    loc.includes("global") ||
    loc.includes("india") ||
    loc.includes("apac") ||
    loc.includes("asia") ||
    loc === "remote"
  );
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const force = searchParams.get("force") === "true";

  if (!force && cachedJobs && Date.now() - cachedJobs.fetchedAt < CACHE_TTL_MS) {
    return NextResponse.json({
      cached: true,
      fetchedAt: new Date(cachedJobs.fetchedAt).toISOString(),
      jobs: cachedJobs.jobs,
    });
  }

  const results: LiveOpenJob[] = [];

  // 1. Remotive Public Remote Jobs API
  try {
    const remotiveRes = await fetch("https://remotive.com/api/remote-jobs?limit=18", {
      signal: AbortSignal.timeout(6000),
      cache: "no-store",
    });
    if (remotiveRes.ok) {
      const remotiveJson = await remotiveRes.json();
      const list = Array.isArray(remotiveJson?.jobs) ? remotiveJson.jobs : [];
      for (const j of list.slice(0, 15)) {
        const loc = j.candidate_required_location || "Worldwide";
        results.push({
          id: `remotive-${j.id}`,
          title: j.title || "Remote Position",
          company: j.company_name || "Remote Company",
          category: j.category || "Remote",
          location: loc,
          regionGroup: isWorldwideOrIndiaEligible(loc) ? "india_eligible" : "international",
          salary: j.salary ? j.salary : "Competitive Remote Pay (USD)",
          url: j.url || "https://remotive.com",
          source: "Remotive",
          publishedAt: j.publication_date ? String(j.publication_date).slice(0, 10) : new Date().toISOString().slice(0, 10),
          tags: Array.isArray(j.tags) ? j.tags.slice(0, 3) : [],
        });
      }
    }
  } catch {
    // Continue gracefully
  }

  // 2. Arbeitnow Public Job Board API (Remote filter)
  try {
    const arbeitRes = await fetch("https://www.arbeitnow.com/api/job-board-api", {
      signal: AbortSignal.timeout(6000),
      cache: "no-store",
    });
    if (arbeitRes.ok) {
      const arbeitJson = await arbeitRes.json();
      const list = Array.isArray(arbeitJson?.data) ? arbeitJson.data : [];
      const remoteOnly = list.filter((j: any) => j.remote === true).slice(0, 10);
      for (const j of remoteOnly) {
        const loc = j.location || "Remote (Europe / Global)";
        results.push({
          id: `arbeitnow-${j.slug}`,
          title: j.title || "Remote Role",
          company: j.company_name || "Tech Company",
          category: Array.isArray(j.tags) && j.tags[0] ? j.tags[0] : "Remote Tech",
          location: loc,
          regionGroup: isWorldwideOrIndiaEligible(loc) ? "india_eligible" : "international",
          salary: "Verified Direct ATS Role",
          url: j.url || "https://www.arbeitnow.com",
          source: "Arbeitnow",
          publishedAt: j.created_at
            ? new Date(Number(j.created_at) * 1000).toISOString().slice(0, 10)
            : new Date().toISOString().slice(0, 10),
          tags: Array.isArray(j.tags) ? j.tags.slice(0, 3) : [],
        });
      }
    }
  } catch {
    // Continue gracefully
  }

  if (results.length > 0) {
    cachedJobs = { fetchedAt: Date.now(), jobs: results };
  }

  return NextResponse.json({
    cached: false,
    fetchedAt: new Date().toISOString(),
    jobs: results,
  });
}
