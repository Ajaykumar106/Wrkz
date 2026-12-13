"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Calendar,
  ExternalLink,
  Edit3,
  ShieldCheck,
  Briefcase,
  Bookmark,
  X,
  Loader2,
  Lock,
} from "lucide-react";
import { AuthModal } from "@/components/AuthModal";
import { updateUserProfileDetails } from "@/app/actions/freelancers";
import { VERIFIED_OPPORTUNITIES } from "@/data/verifiedOpportunities";

interface ProfileClientProps {
  user: any;
  freelancerProfile: any;
  userPosts: any[];
  escrows: any[];
}

export function ProfileClient({
  user,
  freelancerProfile,
  userPosts,
  escrows,
}: ProfileClientProps) {
  const [activeTab, setActiveTab] = useState<"posts" | "saved" | "escrow">("posts");
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [savedOpps, setSavedOpps] = useState<string[]>([]);

  const [fullName, setFullName] = useState(
    user?.user_metadata?.full_name || user?.email?.split("@")[0] || ""
  );
  const [niche, setNiche] = useState(freelancerProfile?.niches?.[0] || "Video Editing");
  const [bio, setBio] = useState(freelancerProfile?.bio || "");
  const [portfolioLink, setPortfolioLink] = useState(
    user?.user_metadata?.portfolio_link || ""
  );
  const [location, setLocation] = useState(user?.user_metadata?.location || "India / Remote");
  const [regionPref, setRegionPref] = useState(user?.user_metadata?.region_pref || "india");
  const [payoutId, setPayoutId] = useState(user?.user_metadata?.payout_id || "");
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("wrkz_saved_opps");
      if (saved) setSavedOpps(JSON.parse(saved));
    } catch {
      // Ignore
    }
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FCFCFD] flex flex-col items-center justify-center p-6">
        <div className="bg-white border border-black/10 rounded-3xl p-8 max-w-md w-full text-center shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-black text-white grid place-items-center mx-auto mb-4">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-[22px] font-bold mb-2">Sign in to view your Profile</h1>
          <p className="text-[14px] text-gray-600 mb-6">
            Your WRKZ verification badge, bio, saved earning paths, and Escrow history appear here once signed in.
          </p>
          <div className="flex gap-3">
            <Link
              href="/"
              className="flex-1 h-11 rounded-full border border-black/15 font-bold text-[14px] grid place-items-center hover:bg-black/5"
            >
              Back Home
            </Link>
            <button
              onClick={() => setIsAuthOpen(true)}
              className="flex-1 h-11 rounded-full bg-black text-white font-bold text-[14px] hover:bg-gray-800"
            >
              Sign In
            </button>
          </div>
        </div>
        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      </div>
    );
  }

  const displayName = fullName || user.email?.split("@")[0] || "WRKZ Member";
  const trustScore = freelancerProfile?.trust_score ?? 60;
  const savedOpportunityObjects = VERIFIED_OPPORTUNITIES.filter((o) =>
    savedOpps.includes(o.id)
  );

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveMessage(null);

    const fd = new FormData();
    fd.append("fullName", fullName);
    fd.append("niche", niche);
    fd.append("bio", bio);
    fd.append("portfolioLink", portfolioLink);
    fd.append("location", location);
    fd.append("regionPref", regionPref);
    fd.append("payoutId", payoutId);

    const res = await updateUserProfileDetails(fd);
    setIsSaving(false);

    if (res?.error) {
      setSaveMessage(`Error: ${res.error}`);
    } else {
      setSaveMessage("Profile saved and synced!");
      setTimeout(() => {
        setIsEditOpen(false);
        setSaveMessage(null);
      }, 900);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFCFD] text-[#0A0A0A] py-0 md:py-8 px-0 md:px-6">
      <main className="w-full max-w-[820px] mx-auto bg-white md:border border-black/10 md:rounded-3xl min-h-screen md:min-h-[85vh] shadow-[0_2px_16px_rgba(0,0,0,0.04)] overflow-hidden">
        {/* Sticky Header */}
        <div className="sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-black/5 px-6 h-[64px] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-black/5 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h2 className="text-[17px] font-bold leading-tight">{displayName}</h2>
              <p className="text-[12px] text-gray-500">{user.email}</p>
            </div>
          </div>

          <button
            onClick={() => setIsEditOpen(true)}
            className="h-9 px-4 rounded-full bg-black text-white font-bold text-[13px] inline-flex items-center gap-1.5 hover:bg-gray-800 transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit Profile
          </button>
        </div>

        {/* Profile Info */}
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-black to-gray-600 text-white grid place-items-center text-[28px] font-bold shadow-inner">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-[22px] font-bold flex items-center gap-1.5">
                  {displayName}
                  <CheckCircle2 className="w-5 h-5 text-blue-500" />
                </h1>
                <p className="text-[14px] font-semibold text-gray-600">{niche}</p>
                <div className="inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-0.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-[11px] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Trust Score: {trustScore}/100 · {regionPref === "india" ? "India (INR/UPI)" : "International (USD)"}
                </div>
              </div>
            </div>
          </div>

          <p className="text-[15px] leading-relaxed text-gray-800 mb-5">
            {bio || "No bio added yet. Click 'Edit Profile' to add your skills, bio, and payout setup so clients can hire you."}
          </p>

          <div className="flex flex-wrap gap-4 text-[13px] text-gray-500 mb-6">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" /> {location}
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> Joined {new Date(user.created_at).toLocaleDateString()}
            </div>
            {portfolioLink && (
              <a
                href={portfolioLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-blue-600 font-semibold underline"
              >
                Portfolio <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {!freelancerProfile && (
            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-[13px] text-blue-900">
                <strong>Complete your Talent Listing:</strong> Add your bio & niche so you appear in the public WRKZ Talent & Earn Hub!
              </div>
              <button
                onClick={() => setIsEditOpen(true)}
                className="px-4 py-2 rounded-full bg-blue-600 text-white text-[12px] font-bold shrink-0"
              >
                Complete Now
              </button>
            </div>
          )}
        </div>

        {/* Interactive Tabs */}
        <div className="flex border-y border-black/5 bg-[#FCFCFD]">
          <button
            onClick={() => setActiveTab("posts")}
            className={`flex-1 py-3.5 text-[14px] font-bold transition-colors flex items-center justify-center gap-1.5 ${
              activeTab === "posts" ? "text-black border-b-2 border-black bg-white" : "text-gray-500 hover:text-black"
            }`}
          >
            <Briefcase className="w-4 h-4" /> My Posts ({userPosts.length})
          </button>
          <button
            onClick={() => setActiveTab("saved")}
            className={`flex-1 py-3.5 text-[14px] font-bold transition-colors flex items-center justify-center gap-1.5 ${
              activeTab === "saved" ? "text-black border-b-2 border-black bg-white" : "text-gray-500 hover:text-black"
            }`}
          >
            <Bookmark className="w-4 h-4" /> Saved Paths ({savedOpportunityObjects.length})
          </button>
          <button
            onClick={() => setActiveTab("escrow")}
            className={`flex-1 py-3.5 text-[14px] font-bold transition-colors flex items-center justify-center gap-1.5 ${
              activeTab === "escrow" ? "text-black border-b-2 border-black bg-white" : "text-gray-500 hover:text-black"
            }`}
          >
            <ShieldCheck className="w-4 h-4" /> Escrow ({escrows.length})
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-6 md:p-8">
          {activeTab === "posts" && (
            <div className="space-y-4">
              {userPosts.length > 0 ? (
                userPosts.map((post) => (
                  <div key={post.id} className="p-4 rounded-2xl border border-black/10 bg-[#FCFCFD]">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <div className="font-bold text-[15px]">{post.title || post.niche}</div>
                        <div className="text-[12px] text-gray-500">{post.niche} · {new Date(post.created_at).toLocaleDateString()}</div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-black text-white text-[12px] font-bold">
                        ₹{post.budget}
                      </span>
                    </div>
                    <p className="text-[14px] text-gray-700 mt-2">{post.description}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-gray-500 text-[14px]">
                  You haven&apos;t posted any jobs yet. Go to Home and click &quot;Post a Job&quot; to publish one.
                </div>
              )}
            </div>
          )}

          {activeTab === "saved" && (
            <div className="space-y-3">
              {savedOpportunityObjects.length > 0 ? (
                savedOpportunityObjects.map((opp) => (
                  <div key={opp.id} className="p-4 rounded-2xl border border-black/10 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-[11px] font-bold uppercase text-gray-400">
                        {opp.region === "india" ? "India · INR" : "International · USD"}
                      </div>
                      <div className="font-bold text-[15px]">{opp.name}</div>
                      <div className="text-[13px] text-gray-600">{opp.payRange}</div>
                    </div>
                    <a
                      href={opp.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full bg-black text-white text-[12px] font-bold inline-flex items-center gap-1"
                    >
                      Apply <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-gray-500 text-[14px]">
                  No bookmarked earning opportunities yet. Bookmark platforms from the Earn Hub to track them here!
                </div>
              )}
            </div>
          )}

          {activeTab === "escrow" && (
            <div className="space-y-3">
              {escrows.length > 0 ? (
                escrows.map((tx) => (
                  <div key={tx.id} className="p-4 rounded-2xl border border-black/10 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-[14px]">Order {tx.razorpay_order_id || tx.id.slice(0, 8)}</div>
                      <div className="text-[12px] text-gray-500 uppercase font-semibold">{tx.status}</div>
                    </div>
                    <div className="font-bold text-[16px]">₹{(tx.amount || 0).toLocaleString()}</div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-gray-500 text-[14px]">
                  No Escrow transactions yet. Payout ID configured: <strong>{payoutId || "Not set"}</strong>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Edit Profile Modal */}
      {isEditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-black/5 flex items-center justify-between">
              <h3 className="font-bold text-[18px]">Edit WRKZ Profile</h3>
              <button onClick={() => setIsEditOpen(false)} className="p-2 rounded-full hover:bg-black/5">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="p-6 space-y-4">
              <div>
                <label className="text-[11px] font-bold uppercase text-gray-500 block mb-1">Full Name</label>
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/5 text-[14px] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold uppercase text-gray-500 block mb-1">Primary Niche</label>
                  <select
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-black/5 text-[14px] outline-none"
                  >
                    <option>Video Editing</option>
                    <option>AI Automation</option>
                    <option>Brand Design</option>
                    <option>UI/UX Design</option>
                    <option>3D Motion</option>
                    <option>Content Strategy</option>
                    <option>General</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase text-gray-500 block mb-1">Region Focus</label>
                  <select
                    value={regionPref}
                    onChange={(e) => setRegionPref(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-black/5 text-[14px] outline-none"
                  >
                    <option value="india">India (INR / UPI)</option>
                    <option value="international">International (USD)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-gray-500 block mb-1">Bio & Skills</label>
                <textarea
                  required
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Describe your real skills, experience, and deliverables..."
                  className="w-full px-4 py-2.5 rounded-xl bg-black/5 text-[14px] outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold uppercase text-gray-500 block mb-1">Location</label>
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/5 text-[14px] outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-gray-500 block mb-1">Payout UPI / Wise Email</label>
                  <input
                    value={payoutId}
                    onChange={(e) => setPayoutId(e.target.value)}
                    placeholder="name@upi or email"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/5 text-[14px] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-gray-500 block mb-1">Portfolio URL</label>
                <input
                  type="url"
                  value={portfolioLink}
                  onChange={(e) => setPortfolioLink(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-4 py-2.5 rounded-xl bg-black/5 text-[14px] outline-none"
                />
              </div>

              {saveMessage && (
                <div className="p-3 rounded-xl bg-blue-50 text-blue-900 text-[13px] font-medium">
                  {saveMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSaving}
                className="w-full h-11 rounded-full bg-black text-white font-bold text-[14px] flex items-center justify-center gap-2 hover:bg-gray-800 disabled:opacity-60"
              >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Profile"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
