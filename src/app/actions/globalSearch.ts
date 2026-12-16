"use server";

import { GoogleGenerativeAI } from '@google/generative-ai';
import { VERIFIED_OPPORTUNITIES, VerifiedOpportunity } from '@/data/verifiedOpportunities';
import { createClient } from '@/lib/supabase/server';

function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildSmartFallbackHtml(
  query: string,
  regionFilter: "all" | "india" | "international",
  matchedOpps: VerifiedOpportunity[],
  realTalent: any[]
) {
  const indiaOpps = matchedOpps.filter((o) => o.region === "india");
  const intlOpps = matchedOpps.filter((o) => o.region === "international");

  const renderOppList = (items: VerifiedOpportunity[], title: string) => {
    if (items.length === 0) return "";
    return `
      <h3>${title}</h3>
      <ul>
        ${items
          .slice(0, 4)
          .map(
            (o) => `
          <li>
            <strong>${escapeHtml(o.name)}</strong> (${escapeHtml(o.payRange)} · ${escapeHtml(o.payoutMethods.join(", "))}) — ${escapeHtml(o.tagline)}<br/>
            <em>Requirements:</em> ${escapeHtml(o.requirements.skills[0])} | ${escapeHtml(o.requirements.kycAndDocs[0])}<br/>
            <em>Process:</em> ${escapeHtml(o.processSteps[0])} &rarr; ${escapeHtml(o.processSteps[1])}<br/>
            <a href="${escapeHtml(o.applyUrl)}" target="_blank" rel="noopener noreferrer" class="text-blue-600 underline">Apply on Official Portal &rarr;</a>
          </li>
        `
          )
          .join("")}
      </ul>
    `;
  };

  const talentHtml =
    realTalent.length > 0
      ? `
      <h3>Verified WRKZ Professionals Matching Your Search</h3>
      <ul>
        ${realTalent
          .slice(0, 3)
          .map(
            (t) => `
          <li>
            <strong>${escapeHtml(t.users?.name || "Verified WRKZ Expert")}</strong> — ${escapeHtml(t.niches?.[0] || "Specialist")} (Trust Score: ${t.trust_score ?? 60})<br/>
            ${escapeHtml((t.bio || "").slice(0, 140))}
          </li>
        `
          )
          .join("")}
      </ul>
    `
      : "";

  return `
    <div>
      <h3>WRKZ Verified Live Match for "${escapeHtml(query)}"</h3>
      <p>Showing verified active platforms${regionFilter !== "all" ? ` (${regionFilter.toUpperCase()})` : " separated into India & International"} with real requirements and official links.</p>
      ${talentHtml}
      ${regionFilter === "all" || regionFilter === "india" ? renderOppList(indiaOpps, "India Verified Earning Paths (INR / UPI / Bank)") : ""}
      ${regionFilter === "all" || regionFilter === "international" ? renderOppList(intlOpps, "International Verified Earning Paths (USD / Wise / PayPal)") : ""}
      <p><strong>Safety Reminder:</strong> Legitimate platforms never charge registration or activation fees. Use WRKZ Escrow for direct client deals.</p>
    </div>
  `;
}

export async function searchGlobalOpportunities(
  query: string,
  regionFilter: "all" | "india" | "international" = "all"
) {
  const q = query.toLowerCase();

  // Gather real matching WRKZ talent & verified catalog
  let realTalent: any[] = [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('freelancer_profiles')
      .select('id, bio, niches, trust_score, users!freelancer_profiles_user_id_fkey (name)')
      .order('trust_score', { ascending: false })
      .limit(12);
    if (data) {
      realTalent = data.filter((t: any) =>
        (t.bio || "").toLowerCase().includes(q) ||
        (t.niches?.[0] || "").toLowerCase().includes(q) ||
        (t.users?.name || "").toLowerCase().includes(q)
      );
      if (realTalent.length === 0) realTalent = data.slice(0, 3);
    }
  } catch {
    // Continue gracefully
  }

  let matchedOpps = VERIFIED_OPPORTUNITIES.filter((opp) => {
    if (regionFilter !== "all" && opp.region !== regionFilter) return false;
    return (
      opp.name.toLowerCase().includes(q) ||
      opp.tagline.toLowerCase().includes(q) ||
      opp.category.toLowerCase().includes(q) ||
      opp.matchingNiches.some((n) => n.toLowerCase().includes(q)) ||
      opp.requirements.skills.some((s) => s.toLowerCase().includes(q))
    );
  });

  if (matchedOpps.length === 0) {
    matchedOpps = VERIFIED_OPPORTUNITIES.filter((opp) =>
      regionFilter === "all" ? true : opp.region === regionFilter
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      success: true,
      source: "verified_catalog",
      content: buildSmartFallbackHtml(query, regionFilter, matchedOpps, realTalent),
    };
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const realTalentSummary = realTalent
      .slice(0, 4)
      .map((t: any) => `${t.users?.name || "WRKZ Member"} (${t.niches?.[0] || "Expert"}, Trust ${t.trust_score || 50}): ${t.bio}`)
      .join("\n");

    const oppCatalogSummary = matchedOpps
      .slice(0, 8)
      .map((o) => `[${o.region.toUpperCase()}] ${o.name} | ${o.applyUrl} | Pay: ${o.payRange} | Payout: ${o.payoutMethods.join(", ")} | Reqs: ${o.requirements.skills[0]}; ${o.requirements.kycAndDocs.join(", ")}`)
      .join("\n");

    const prompt = `
      You are WRKZ Work Finder, a factual, strictly anti-scam career and hiring search engine.
      User's Query: "${query}"
      Region Preference: "${regionFilter}"

      Real Verified WRKZ Users from Database:
      ${realTalentSummary || "No database profiles loaded yet — recommend posting a job on WRKZ Escrow."}

      Verified Active Platforms Catalog (ONLY use exact real URLs from below, NEVER invent mock profiles or fake URLs):
      ${oppCatalogSummary}

      Instructions:
      - Be direct, practical, and honest. Do NOT invent fake profiles or hype.
      - If the user is a CLIENT hiring talent: list ONLY real database users above if present, otherwise tell them to post a job via WRKZ Escrow (upfront Razorpay Escrow deposit; refund if undelivered; permanent ban for non-paying clients).
      - If the user is a WORKER/FREELANCER looking to earn: SEPARATE recommendations clearly into "India (INR / UPI / Bank)" and "International (USD / Wise / PayPal)" sections.
      - For every platform recommended, state:
        1. Official clickable link (<a href="EXACT_URL" target="_blank" rel="noopener noreferrer" class="text-blue-600 underline">...</a>)
        2. Pay range & payout method
        3. Exact requirements (skills, devices, KYC/PAN/W-8BEN, tests)
        4. Step-by-step application process
      - Note: Chegg Q&A SME wound down, so do NOT recommend Chegg Q&A.
      - Output clean raw HTML ONLY (<h3>, <p>, <ul>, <li>, <strong>, <a>). Do NOT include markdown backticks.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const htmlContent = response.text().replace(/```html/g, '').replace(/```/g, '').trim();

    return { success: true, source: "gemini", content: htmlContent };
  } catch (error: any) {
    console.warn("Gemini fallback triggered:", error?.message);
    return {
      success: true,
      source: "verified_catalog",
      content: buildSmartFallbackHtml(query, regionFilter, matchedOpps, realTalent),
    };
  }
}
