import { NextResponse } from "next/server";
import { VERIFIED_OPPORTUNITIES } from "@/data/verifiedOpportunities";

export interface LiveCheckResult {
  id: string;
  url: string;
  status: "live" | "protected" | "unreachable";
  label: string;
  httpCode: number | null;
  latencyMs: number;
  checkedAt: string;
  checkedDate: string;
}

interface DailyCache {
  date: string;
  checkedAt: string;
  results: Record<string, LiveCheckResult>;
}

let dailyCache: DailyCache | null = null;

function getTodayDateString() {
  return new Date().toISOString().slice(0, 10);
}

async function checkSingleUrl(id: string, url: string, today: string): Promise<LiveCheckResult> {
  const start = Date.now();
  const headers = {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  };

  try {
    let res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      headers,
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });

    if (res.status === 405 || res.status === 501) {
      res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        headers,
        signal: AbortSignal.timeout(5000),
        cache: "no-store",
      });
    }

    const latencyMs = Date.now() - start;
    const code = res.status;

    if (code >= 200 && code < 400) {
      return {
        id,
        url,
        status: "live",
        label: "Live & Active Today",
        httpCode: code,
        latencyMs,
        checkedAt: new Date().toISOString(),
        checkedDate: today,
      };
    }

    if (code === 401 || code === 403 || code === 429) {
      return {
        id,
        url,
        status: "protected",
        label: "Online (Browser-Verified / WAF)",
        httpCode: code,
        latencyMs,
        checkedAt: new Date().toISOString(),
        checkedDate: today,
      };
    }

    return {
      id,
      url,
      status: "unreachable",
      label: `HTTP ${code}`,
      httpCode: code,
      latencyMs,
      checkedAt: new Date().toISOString(),
      checkedDate: today,
    };
  } catch {
    return {
      id,
      url,
      status: "unreachable",
      label: "Timeout / Check in Browser",
      httpCode: null,
      latencyMs: Date.now() - start,
      checkedAt: new Date().toISOString(),
      checkedDate: today,
    };
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const force = searchParams.get("force") === "true";
  const singleId = searchParams.get("id");
  const today = getTodayDateString();

  if (singleId) {
    const opp = VERIFIED_OPPORTUNITIES.find((o) => o.id === singleId);
    if (!opp) {
      return NextResponse.json({ error: "Opportunity not found" }, { status: 404 });
    }
    const result = await checkSingleUrl(opp.id, opp.officialUrl, today);
    if (dailyCache && dailyCache.date === today) {
      dailyCache.results[opp.id] = result;
    }
    return NextResponse.json({
      checkedDate: today,
      checkedAt: result.checkedAt,
      result,
    });
  }

  if (!force && dailyCache && dailyCache.date === today) {
    return NextResponse.json({
      cached: true,
      checkedDate: dailyCache.date,
      checkedAt: dailyCache.checkedAt,
      results: dailyCache.results,
    });
  }

  const checks = await Promise.all(
    VERIFIED_OPPORTUNITIES.map((opp) => checkSingleUrl(opp.id, opp.officialUrl, today))
  );

  const results: Record<string, LiveCheckResult> = {};
  for (const check of checks) {
    results[check.id] = check;
  }

  const nowIso = new Date().toISOString();
  dailyCache = {
    date: today,
    checkedAt: nowIso,
    results,
  };

  return NextResponse.json({
    cached: false,
    checkedDate: today,
    checkedAt: nowIso,
    results,
  });
}
