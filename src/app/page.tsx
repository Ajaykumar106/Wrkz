"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Search,
  MessageSquare,
  Briefcase,
  User,
  Menu,
  PlusCircle,
  LogOut,
  Settings as SettingsIcon,
  Heart,
  Bookmark,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  Wallet,
  Users,
  Globe,
  ExternalLink,
  ArrowRight,
  Sparkles,
  LogIn,
} from "lucide-react";

import { CreatePostModal } from "@/components/CreatePostModal";
import { AuthModal } from "@/components/AuthModal";
import { OnboardingModal } from "@/components/OnboardingModal";
import { WalletTab } from "@/components/WalletTab";
import { TalentTab } from "@/components/TalentTab";
import { GlobalTab } from "@/components/GlobalTab";
import { EarnHubTab } from "@/components/EarnHubTab";
import { ChatModal, ChatRecipient } from "@/components/ChatModal";
import { SettingsModal } from "@/components/SettingsModal";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import {
  VERIFIED_OPPORTUNITIES,
  EarningRegion,
} from "@/data/verifiedOpportunities";

function PostCard({
  post,
  isSaved,
  onToggleSave,
  onHire,
}: {
  post: any;
  isSaved: boolean;
  onToggleSave: () => void;
  onHire: () => void;
}) {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes || 0);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount((prev: number) => (isLiked ? prev - 1 : prev + 1));
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="bg-white border border-black/10 rounded-3xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-shadow"
    >
      <div className="p-4 md:p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-900 to-gray-600 text-white grid place-items-center text-[12px] font-bold shadow-inner shrink-0">
            {post.freelancer.avatar}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-semibold text-[15px] leading-tight">
                {post.freelancer.name}
              </h3>
              {post.freelancer.verified && (
                <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
              )}
            </div>
            <div className="text-[12px] opacity-60 font-medium mt-0.5">
              {post.freelancer.niche} • {post.postedAt}
            </div>
          </div>
        </div>
        {post.title && (
          <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-black/5 text-[11px] font-bold text-gray-700">
            Active Job
          </span>
        )}
      </div>

      <div className="px-4 md:px-5 pb-4">
        {post.title && (
          <h4 className="font-bold text-[16px] mb-1.5">{post.title}</h4>
        )}
        <p className="text-[14px] leading-relaxed opacity-90 whitespace-pre-wrap">
          {post.content}
        </p>
      </div>

      {post.mediaUrl && (
        <div className="relative w-full aspect-video bg-black/5">
          <img
            src={post.mediaUrl}
            alt="Portfolio Work"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-4 md:p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-6">
            <button onClick={handleLike} className="flex items-center gap-2 group">
              <motion.div
                whileTap={{ scale: 0.8 }}
                className="p-2 -m-2 rounded-full transition-colors"
              >
                <Heart
                  className={`w-6 h-6 transition-colors ${
                    isLiked
                      ? "fill-red-500 text-red-500"
                      : "text-black group-hover:text-gray-500"
                  }`}
                  strokeWidth={1.5}
                />
              </motion.div>
              <span
                className={`text-[13px] font-medium ${
                  isLiked ? "text-red-500" : "text-black group-hover:text-gray-500"
                }`}
              >
                {likesCount}
              </span>
            </button>
            <button onClick={onHire} className="flex items-center gap-2 group" title="Message & Apply">
              <div className="p-2 -m-2 rounded-full transition-colors">
                <MessageCircle
                  className="w-6 h-6 text-black group-hover:text-gray-500 transition-colors"
                  strokeWidth={1.5}
                />
              </div>
            </button>
            <button onClick={onToggleSave} className="flex items-center gap-2 group" title="Save Post">
              <div className="p-2 -m-2 rounded-full transition-colors">
                <Bookmark
                  className={`w-6 h-6 transition-colors ${
                    isSaved
                      ? "fill-black text-black"
                      : "text-black group-hover:text-gray-500"
                  }`}
                  strokeWidth={1.5}
                />
              </div>
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-black/5">
          <div>
            <div className="text-[11px] font-bold tracking-wider text-gray-400 uppercase">
              Typical Budget
            </div>
            <div className="text-[15px] font-semibold mt-0.5">{post.budget}</div>
          </div>

          <motion.button
            onClick={onHire}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="h-11 px-6 rounded-full bg-[#0A0A0A] text-white text-[14px] font-semibold flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(0,0,0,0.15)] w-full md:w-auto"
          >
            <ShieldCheck className="w-4 h-4 text-green-400" />
            Apply / Hire via Escrow
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export default function HomePage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [user, setUser] = useState<any>(null);

  const [posts, setPosts] = useState<any[]>([]);
  const [freelancers, setFreelancers] = useState<any[]>([]);
  const [isLoadingFeed, setIsLoadingFeed] = useState(true);
  const [isLoadingTalent, setIsLoadingTalent] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<string>("Home");
  const [earnRegion, setEarnRegion] = useState<EarningRegion>("india");
  const [savedPostIds, setSavedPostIds] = useState<string[]>([]);

  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatRecipient, setChatRecipient] = useState<ChatRecipient | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const [isMobileProfileOpen, setIsMobileProfileOpen] = useState(false);
  const [isDesktopMoreOpen, setIsDesktopMoreOpen] = useState(false);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchFeedAndTalent = useCallback(async () => {
    setIsLoadingFeed(true);
    setIsLoadingTalent(true);
    setDbError(null);

    const withTimeout = <T,>(promise: PromiseLike<T>, ms = 4500): Promise<T> =>
      Promise.race([
        Promise.resolve(promise),
        new Promise<T>((_, reject) =>
          setTimeout(() => reject(new Error("Supabase request timed out")), ms)
        ),
      ]);

    try {
      // 1. Fetch real posts safely (join with fallback)
      let postsRes: any = await withTimeout(
        supabase
          .from("posts")
          .select(`*, users!posts_client_id_fkey (name, avatar_url)`)
          .order("created_at", { ascending: false })
      );

      if (postsRes.error && !String(postsRes.error.message || "").toLowerCase().includes("fetch")) {
        postsRes = await withTimeout(
          supabase
            .from("posts")
            .select("*")
            .order("created_at", { ascending: false })
        );
      }

      if (postsRes.data) {
        const transformedPosts = postsRes.data.map((post: any) => ({
          id: post.id,
          clientId: post.client_id,
          title: post.title,
          freelancer: {
            name: post.users?.name || "WRKZ Client",
            verified: true,
            avatar: (post.users?.name || "W").charAt(0).toUpperCase(),
            niche: post.niche || "General",
          },
          content: post.description,
          mediaUrl: post.images?.[0] || null,
          likes: 0,
          budgetNum: post.budget || 5000,
          budget: `₹${(post.budget || 0).toLocaleString()}`,
          postedAt: new Date(post.created_at).toLocaleDateString(),
        }));
        setPosts(transformedPosts);
      } else if (postsRes.error) {
        setDbError("Supabase project is paused or unreachable. Unpause it in Supabase Dashboard to enable Login & live Jobs.");
      }

      // 2. Fetch real freelancers safely (join with fallback)
      let talentRes: any = await withTimeout(
        supabase
          .from("freelancer_profiles")
          .select(`*, users!freelancer_profiles_user_id_fkey (name, avatar_url)`)
          .order("trust_score", { ascending: false })
      );

      if (talentRes.error && !String(talentRes.error.message || "").toLowerCase().includes("fetch")) {
        talentRes = await withTimeout(
          supabase
            .from("freelancer_profiles")
            .select("*")
            .order("trust_score", { ascending: false })
        );
      }

      if (talentRes.data) {
        setFreelancers(talentRes.data);
      }
    } catch {
      setDbError("Supabase project is paused or unreachable (DNS error). Unpause it in Supabase Dashboard to enable Login, Profile & live Jobs.");
    } finally {
      setIsLoadingFeed(false);
      setIsLoadingTalent(false);
    }
  }, [supabase]);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    }).catch(() => {
      setUser(null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    const pref = localStorage.getItem("wrkz_region_pref") as EarningRegion | null;
    if (pref === "india" || pref === "international") {
      setEarnRegion(pref);
    }

    const saved = localStorage.getItem("wrkz_saved_posts");
    if (saved) {
      try {
        setSavedPostIds(JSON.parse(saved));
      } catch {
        // Ignore
      }
    }

    fetchFeedAndTalent();

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase, fetchFeedAndTalent]);

  const toggleSavePost = (id: string) => {
    const next = savedPostIds.includes(id)
      ? savedPostIds.filter((x) => x !== id)
      : [...savedPostIds, id];
    setSavedPostIds(next);
    localStorage.setItem("wrkz_saved_posts", JSON.stringify(next));
  };

  const openChatWith = (recipient: ChatRecipient) => {
    setChatRecipient(recipient);
    setIsChatOpen(true);
  };

  const handleLogout = async () => {
    setIsDesktopMoreOpen(false);
    setIsMobileProfileOpen(false);
    setIsSettingsOpen(false);
    const { logout } = await import("@/app/actions/auth");
    await logout();
    window.location.reload();
  };

  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return posts;
    const query = searchQuery.toLowerCase();
    return posts.filter(
      (post) =>
        (post.title || "").toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query) ||
        post.freelancer.niche.toLowerCase().includes(query) ||
        post.freelancer.name.toLowerCase().includes(query)
    );
  }, [searchQuery, posts]);

  const userDisplayName =
    user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Sign In";

  const navItems = [
    { icon: Home, label: "Home", active: activeTab === "Home" },
    { icon: Briefcase, label: "Earn Hub", active: activeTab === "Earn Hub" },
    { icon: Users, label: "Talent", active: activeTab === "Talent" },
    { icon: Globe, label: "Global AI", active: activeTab === "Global AI" },
    { icon: Wallet, label: "Wallet", active: activeTab === "Wallet" },
    { icon: MessageSquare, label: "Messages", active: isChatOpen },
    { icon: user ? User : LogIn, label: user ? "Profile" : "Sign In", active: false },
  ];

  const trendingTopics = [
    { name: "AI Training & RLHF", filter: "AI", tag: "International USD" },
    { name: "Internshala / India WFH", filter: "India", tag: "India INR / UPI" },
    { name: "Video Editing", filter: "Video Editing", tag: "High Demand" },
    { name: "UX & QA Testing", filter: "Testing", tag: "Beginner Friendly" },
  ];

  return (
    <div className="flex justify-center min-h-screen bg-[#FCFCFD] text-[#0A0A0A]">
      {/* =================================================================== */}
      {/* DESKTOP LEFT SIDEBAR */}
      {/* =================================================================== */}
      <motion.header
        animate={{ width: isSidebarExpanded ? 250 : 88 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="hidden md:flex flex-col sticky top-0 h-screen border-r border-black/5 pt-6 pb-8 px-4 justify-between shrink-0 overflow-hidden bg-white/60 backdrop-blur-sm"
      >
        <div>
          {/* Top Bar with Logo and Toggle */}
          <div
            className={`flex items-center mb-6 ${
              isSidebarExpanded ? "justify-between" : "justify-center"
            }`}
          >
            <AnimatePresence>
              {isSidebarExpanded && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 120 }}
                  exit={{ opacity: 0, width: 0 }}
                  className="relative h-[40px] ml-2"
                  onClick={() => setActiveTab("Home")}
                >
                  <Image
                    src="/logo.jpg"
                    alt="WRKZ Logo"
                    fill
                    className="object-cover object-left mix-blend-multiply cursor-pointer hover:opacity-80 transition-opacity"
                    priority
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
              className="p-2 rounded-full hover:bg-black/5 transition-colors text-gray-500"
              aria-label="Toggle sidebar"
            >
              {isSidebarExpanded ? (
                <PanelLeftClose className="w-5 h-5" />
              ) : (
                <PanelLeftOpen className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className={`flex flex-col gap-1.5 ${!isSidebarExpanded && "items-center"}`}>
            {navItems.map((item, idx) => (
              <button
                key={idx}
                className={`flex items-center gap-4 p-3 rounded-full hover:bg-black/5 transition-colors text-left group ${
                  isSidebarExpanded ? "w-full pr-5" : "w-12 h-12 justify-center"
                } ${item.active ? "bg-black/[0.06]" : ""}`}
                onClick={() => {
                  if (item.label === "Home") {
                    setActiveTab("Home");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else if (item.label === "Earn Hub") {
                    setActiveTab("Earn Hub");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else if (item.label === "Talent") {
                    setActiveTab("Talent");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else if (item.label === "Global AI") {
                    setActiveTab("Global AI");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else if (item.label === "Wallet") {
                    setActiveTab("Wallet");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else if (item.label === "Messages") {
                    openChatWith({
                      id: "wrkz-escrow-desk",
                      name: "WRKZ Escrow Desk",
                      niche: "Verified Support & Hiring",
                      verified: true,
                    });
                  } else if (item.label === "Profile" || item.label === "Sign In") {
                    if (user) router.push("/profile");
                    else setIsAuthModalOpen(true);
                  }
                }}
              >
                <item.icon
                  className="w-6 h-6 transition-transform group-hover:scale-110 shrink-0 text-black"
                  strokeWidth={item.active ? 2.5 : 1.5}
                />
                {isSidebarExpanded && (
                  <span
                    className={`text-[16px] ${
                      item.active ? "font-bold" : "font-medium"
                    } whitespace-nowrap`}
                  >
                    {item.label}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Create Post Button */}
          <motion.button
            onClick={() => {
              if (!user) setIsAuthModalOpen(true);
              else setIsPostModalOpen(true);
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`mt-5 rounded-full bg-[#0A0A0A] text-white font-bold flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.15)] ${
              isSidebarExpanded ? "w-full h-12 gap-2 text-[15px]" : "w-12 h-12 mx-auto"
            }`}
          >
            {isSidebarExpanded ? "Post a Job" : <PlusCircle className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Desktop Bottom "More" Menu */}
        <div className="relative">
          <AnimatePresence>
            {isDesktopMoreOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute left-0 bottom-full mb-2 w-full min-w-[200px] bg-white rounded-[16px] border border-black/10 shadow-[0_4px_24px_rgba(0,0,0,0.12)] py-2 z-50 overflow-hidden"
              >
                <button
                  onClick={() => {
                    setIsDesktopMoreOpen(false);
                    if (!user) setIsAuthModalOpen(true);
                    else setIsOnboardingOpen(true);
                  }}
                  className="w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-black/5 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-black" strokeWidth={1.5} />
                  <span className="text-[14px] font-medium">Become Verified Talent</span>
                </button>
                <button
                  onClick={() => {
                    setIsDesktopMoreOpen(false);
                    setIsSettingsOpen(true);
                  }}
                  className="w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-black/5 transition-colors"
                >
                  <SettingsIcon className="w-4 h-4 text-black" strokeWidth={1.5} />
                  <span className="text-[14px] font-medium">Settings</span>
                </button>
                <div className="h-[1px] w-full bg-black/5 my-1"></div>
                {user ? (
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-black/5 transition-colors text-red-600"
                  >
                    <LogOut className="w-4 h-4" strokeWidth={1.5} />
                    <span className="text-[14px] font-medium">Log out</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setIsDesktopMoreOpen(false);
                      setIsAuthModalOpen(true);
                    }}
                    className="w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-black/5 transition-colors"
                  >
                    <LogIn className="w-4 h-4 text-black" strokeWidth={1.5} />
                    <span className="text-[14px] font-medium">Sign in</span>
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setIsDesktopMoreOpen(!isDesktopMoreOpen)}
            className={`flex items-center gap-4 p-3 rounded-full hover:bg-black/5 transition-colors text-left group ${
              isSidebarExpanded ? "w-full" : "w-12 h-12 justify-center"
            }`}
          >
            <Menu
              className="w-6 h-6 text-black group-hover:scale-110 transition-transform shrink-0"
              strokeWidth={1.5}
            />
            {isSidebarExpanded && <span className="text-[16px] font-medium">More</span>}
          </button>
        </div>
      </motion.header>

      {/* =================================================================== */}
      {/* CENTER CONTENT (Full Fluid Desktop Width) */}
      {/* =================================================================== */}
      <main className="flex-1 max-w-[920px] min-h-screen pb-24 md:pb-12 px-4 md:px-8">
        {/* Mobile Header */}
        <div className="md:hidden sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-black/5 -mx-4 px-4 py-3 flex items-center gap-3">
          <div
            className="relative w-[88px] h-[28px] shrink-0 cursor-pointer"
            onClick={() => setActiveTab("Home")}
          >
            <Image
              src="/logo.jpg"
              alt="WRKZ Logo"
              fill
              className="object-cover object-left mix-blend-multiply"
              priority
            />
          </div>
          <div className="flex-1 flex items-center gap-2 rounded-full px-3 h-9 w-full bg-black/5 focus-within:bg-black/10 transition-colors">
            <Search className="w-4 h-4 opacity-50 shrink-0" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search work, India, USD..."
              className="bg-transparent outline-none text-[14px] w-full placeholder:text-black/40"
            />
          </div>
        </div>

        {/* Desktop Sticky Header */}
        <div className="hidden md:flex sticky top-0 z-30 bg-[#FCFCFD]/90 backdrop-blur-xl pt-6 pb-4 items-center justify-between gap-4">
          <h2 className="text-[28px] font-black tracking-tight">{activeTab}</h2>
          <div className="flex items-center gap-2">
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="px-3 py-1.5 rounded-full bg-black/5 text-[12px] font-semibold hover:bg-black/10"
              >
                Clear filter: &quot;{searchQuery}&quot; ✕
              </button>
            )}
            <button
              onClick={() => (user ? router.push("/profile") : setIsAuthModalOpen(true))}
              className="h-9 px-4 rounded-full border border-black/10 bg-white text-[13px] font-bold flex items-center gap-2 hover:bg-black/5 transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-green-500" style={{ opacity: user ? 1 : 0.25 }} />
              {user ? userDisplayName : "Sign In / Join"}
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6 pt-3">
          {activeTab === "Home" && (
            <>
              {/* Home Command Overview: India vs International + Live Verification */}
              <div className="bg-white border border-black/10 rounded-3xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 text-[11px] font-bold mb-2">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Daily Live-Checked Work Hub · {VERIFIED_OPPORTUNITIES.length} Platforms Verified
                    </div>
                    <h1 className="text-[22px] md:text-[26px] font-black tracking-tight">
                      Real Earning Ways & Verified Escrow Jobs
                    </h1>
                    <p className="text-[14px] text-gray-600 mt-1">
                      Choose India (INR/UPI) or International (USD) to see official apply links, full requirements, step-by-step process & live daily check status.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setEarnRegion("india");
                      setActiveTab("Earn Hub");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="p-4 rounded-2xl bg-[#F7F9F9] hover:bg-black hover:text-white border border-black/10 text-left transition-all group flex items-center justify-between"
                  >
                    <div>
                      <div className="text-[11px] font-bold uppercase opacity-60">India · INR / UPI / Bank</div>
                      <div className="text-[16px] font-bold mt-0.5">India Remote & WFH Paths</div>
                      <div className="text-[12px] opacity-70 mt-0.5">Internshala, SquadStack, Pepper, Unstop, Workflexi</div>
                    </div>
                    <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => {
                      setEarnRegion("international");
                      setActiveTab("Earn Hub");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="p-4 rounded-2xl bg-[#F7F9F9] hover:bg-black hover:text-white border border-black/10 text-left transition-all group flex items-center justify-between"
                  >
                    <div>
                      <div className="text-[11px] font-bold uppercase opacity-60">International · USD / Wise / PayPal</div>
                      <div className="text-[16px] font-bold mt-0.5">Global Remote & AI Training</div>
                      <div className="text-[12px] opacity-70 mt-0.5">Outlier, Mercor, DataAnnotation, Alignerr, Upwork</div>
                    </div>
                    <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Supabase Real Job Feed */}
              <div className="flex items-center justify-between px-1">
                <h3 className="text-[17px] font-bold">Live Client Jobs (WRKZ Escrow)</h3>
                <button
                  onClick={() => {
                    if (!user) setIsAuthModalOpen(true);
                    else setIsPostModalOpen(true);
                  }}
                  className="text-[13px] font-bold text-black underline underline-offset-2"
                >
                  + Post a Job
                </button>
              </div>

              {isLoadingFeed ? (
                <div className="bg-white border border-black/10 rounded-3xl p-10 text-center text-gray-500">
                  Loading live job feed...
                </div>
              ) : filteredPosts.length > 0 ? (
                <AnimatePresence>
                  <div className="space-y-4">
                    {filteredPosts.map((post) => (
                      <PostCard
                        key={post.id}
                        post={post}
                        isSaved={savedPostIds.includes(post.id)}
                        onToggleSave={() => toggleSavePost(post.id)}
                        onHire={() =>
                          openChatWith({
                            id: post.clientId || post.id,
                            name: post.freelancer.name,
                            niche: post.freelancer.niche,
                            verified: post.freelancer.verified,
                            postId: post.id,
                            suggestedBudget: post.budgetNum,
                          })
                        }
                      />
                    ))}
                  </div>
                </AnimatePresence>
              ) : (
                <div className="bg-white border border-black/10 rounded-3xl p-8 text-center space-y-3">
                  {dbError && (
                    <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-[12px] font-medium max-w-lg mx-auto">
                      {dbError}
                    </div>
                  )}
                  <p className="text-[15px] font-semibold text-gray-800">
                    {searchQuery
                      ? `No WRKZ job posts found for "${searchQuery}".`
                      : "No client job posts available right now."}
                  </p>
                  <p className="text-[13px] text-gray-500 max-w-md mx-auto">
                    You can post a real Escrow job right now, or apply directly to the verified India & International earning platforms below.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      onClick={() => {
                        if (!user) setIsAuthModalOpen(true);
                        else setIsPostModalOpen(true);
                      }}
                      className="h-10 px-5 rounded-full bg-black text-white text-[13px] font-bold"
                    >
                      Post a Job
                    </button>
                    <button
                      onClick={() => setActiveTab("Earn Hub")}
                      className="h-10 px-5 rounded-full border border-black/15 text-[13px] font-bold hover:bg-black/5"
                    >
                      Open Verified Earn Hub
                    </button>
                  </div>
                </div>
              )}

              {/* Preview of Top Verified Opportunities (India & International Separated) */}
              <div className="bg-white border border-black/10 rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-[17px] font-bold">Top Verified Platforms Today</h3>
                  <button
                    onClick={() => setActiveTab("Earn Hub")}
                    className="text-[13px] font-bold text-blue-600 hover:underline"
                  >
                    View All + Live Daily Check →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {VERIFIED_OPPORTUNITIES.filter((o) => o.region === "india")
                    .slice(0, 2)
                    .concat(
                      VERIFIED_OPPORTUNITIES.filter((o) => o.region === "international").slice(0, 2)
                    )
                    .map((opp) => (
                      <div
                        key={opp.id}
                        className="p-4 rounded-2xl bg-[#FCFCFD] border border-black/10 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-black text-white">
                              {opp.region === "india" ? "India · INR" : "International · USD"}
                            </span>
                            <span className="text-[12px] font-bold text-green-700">{opp.payRange}</span>
                          </div>
                          <div className="font-bold text-[15px]">{opp.name}</div>
                          <div className="text-[12px] text-gray-600 mt-0.5 line-clamp-2">
                            {opp.tagline}
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-black/5">
                          <button
                            onClick={() => {
                              setEarnRegion(opp.region);
                              setActiveTab("Earn Hub");
                            }}
                            className="text-[12px] font-bold text-black hover:underline"
                          >
                            Requirements & Process
                          </button>
                          <a
                            href={opp.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[12px] font-bold text-blue-600 inline-flex items-center gap-1 hover:underline"
                          >
                            Apply <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </>
          )}

          {activeTab === "Earn Hub" && (
            <EarnHubTab
              user={user}
              freelancers={freelancers}
              searchQuery={searchQuery}
              initialRegion={earnRegion}
              onHireUser={(recipient) => openChatWith(recipient)}
              onOpenAuth={() => setIsAuthModalOpen(true)}
            />
          )}

          {activeTab === "Talent" && (
            <TalentTab
              freelancers={freelancers}
              isLoading={isLoadingTalent}
              searchQuery={searchQuery}
              onHire={(recipient) => openChatWith(recipient)}
              onOpenOnboarding={() => {
                if (!user) setIsAuthModalOpen(true);
                else setIsOnboardingOpen(true);
              }}
            />
          )}

          {activeTab === "Global AI" && <GlobalTab />}
          {activeTab === "Wallet" && (
            <WalletTab user={user} onOpenAuth={() => setIsAuthModalOpen(true)} />
          )}
        </div>
      </main>

      {/* =================================================================== */}
      {/* RIGHT SIDEBAR */}
      {/* =================================================================== */}
      <aside className="hidden lg:block w-[320px] p-6 sticky top-0 h-screen shrink-0 space-y-5">
        {/* Search Bar */}
        <div className="flex items-center gap-2 rounded-full px-4 h-11 w-full bg-black/5 focus-within:bg-white focus-within:ring-1 focus-within:ring-black/20 focus-within:shadow-sm transition-all">
          <Search className="w-5 h-5 text-black/40" />
          <input
            id="desktopSearch"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search skills, India, USD..."
            className="bg-transparent outline-none text-[14px] w-full placeholder:text-black/40"
          />
        </div>

        {/* Auth Status Box */}
        <div className="bg-white border border-black/10 rounded-2xl p-4">
          <div className="text-[11px] font-bold uppercase text-gray-400">Your WRKZ Account</div>
          {user ? (
            <div className="mt-2 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-bold text-[14px] truncate">{userDisplayName}</div>
                <div className="text-[12px] text-gray-500 truncate">{user.email}</div>
              </div>
              <button
                onClick={() => router.push("/profile")}
                className="px-3.5 py-1.5 rounded-full bg-black text-white text-[12px] font-bold shrink-0"
              >
                Profile
              </button>
            </div>
          ) : (
            <div className="mt-2 space-y-2">
              <p className="text-[13px] text-gray-600">
                Sign in to create your verified talent profile, post jobs, or manage Wallet Escrow.
              </p>
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="w-full h-9 rounded-full bg-black text-white text-[13px] font-bold"
              >
                Sign In / Create Account
              </button>
            </div>
          )}
        </div>

        {/* Trending Niches (Working Filters!) */}
        <div className="bg-[#F7F9F9] rounded-2xl p-4 border border-black/5">
          <h3 className="font-bold text-[16px] mb-3">Quick Filters</h3>
          <div className="space-y-1">
            {trendingTopics.map((topic, i) => {
              const isSelected = searchQuery.toLowerCase() === topic.filter.toLowerCase();
              return (
                <button
                  key={i}
                  onClick={() => {
                    if (isSelected) {
                      setSearchQuery("");
                    } else {
                      setSearchQuery(topic.filter);
                      if (topic.filter === "India") {
                        setEarnRegion("india");
                        setActiveTab("Earn Hub");
                      } else if (topic.filter === "AI" || topic.filter === "Testing") {
                        setEarnRegion("international");
                        setActiveTab("Earn Hub");
                      }
                    }
                  }}
                  className={`w-full flex justify-between items-center text-left rounded-xl px-3 py-2.5 transition-colors ${
                    isSelected ? "bg-black text-white" : "hover:bg-black/5"
                  }`}
                >
                  <div>
                    <div className={`text-[11px] font-semibold ${isSelected ? "text-white/70" : "text-gray-500"}`}>
                      {topic.tag}
                    </div>
                    <div className="font-bold text-[14px]">{topic.name}</div>
                  </div>
                  <MoreHorizontal className="w-4 h-4 opacity-50" />
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* =================================================================== */}
      {/* MOBILE BOTTOM NAVIGATION */}
      {/* =================================================================== */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-black/5 z-40 pb-safe shadow-[0_-4px_24px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-around h-[58px] px-1 relative">
          <button
            onClick={() => setActiveTab("Home")}
            className={`flex flex-col items-center justify-center p-1.5 ${
              activeTab === "Home" ? "text-black" : "text-black/40"
            }`}
          >
            <Home className="w-5 h-5" strokeWidth={activeTab === "Home" ? 2.5 : 1.5} />
            <span className="text-[10px] font-semibold mt-0.5">Home</span>
          </button>

          <button
            onClick={() => setActiveTab("Earn Hub")}
            className={`flex flex-col items-center justify-center p-1.5 ${
              activeTab === "Earn Hub" ? "text-black" : "text-black/40"
            }`}
          >
            <Briefcase className="w-5 h-5" strokeWidth={activeTab === "Earn Hub" ? 2.5 : 1.5} />
            <span className="text-[10px] font-semibold mt-0.5">Earn</span>
          </button>

          <button
            onClick={() => {
              if (!user) setIsAuthModalOpen(true);
              else setIsPostModalOpen(true);
            }}
            className="flex flex-col items-center justify-center p-1.5 text-black"
          >
            <PlusCircle className="w-6 h-6" strokeWidth={1.75} />
            <span className="text-[10px] font-semibold mt-0.5">Post</span>
          </button>

          <button
            onClick={() => setActiveTab("Talent")}
            className={`flex flex-col items-center justify-center p-1.5 ${
              activeTab === "Talent" ? "text-black" : "text-black/40"
            }`}
          >
            <Users className="w-5 h-5" strokeWidth={activeTab === "Talent" ? 2.5 : 1.5} />
            <span className="text-[10px] font-semibold mt-0.5">Talent</span>
          </button>

          <button
            onClick={() => setActiveTab("Global AI")}
            className={`flex flex-col items-center justify-center p-1.5 ${
              activeTab === "Global AI" ? "text-black" : "text-black/40"
            }`}
          >
            <Globe className="w-5 h-5" strokeWidth={activeTab === "Global AI" ? 2.5 : 1.5} />
            <span className="text-[10px] font-semibold mt-0.5">AI</span>
          </button>

          {/* Mobile Profile/Menu Dropup */}
          <div className="relative">
            <button
              onClick={() => setIsMobileProfileOpen(!isMobileProfileOpen)}
              className="flex flex-col items-center justify-center p-1.5"
            >
              <div className="w-5 h-5 rounded-full bg-black text-white grid place-items-center text-[10px] font-bold">
                {user ? userDisplayName.charAt(0).toUpperCase() : "U"}
              </div>
              <span className="text-[10px] font-semibold mt-0.5 text-black/70">Menu</span>
            </button>

            <AnimatePresence>
              {isMobileProfileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 bottom-full mb-3 w-[210px] bg-white rounded-2xl border border-black/10 shadow-[0_8px_32px_rgba(0,0,0,0.14)] py-2 z-50 overflow-hidden"
                >
                  <button
                    onClick={() => {
                      setIsMobileProfileOpen(false);
                      if (user) router.push("/profile");
                      else setIsAuthModalOpen(true);
                    }}
                    className="w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-black/5"
                  >
                    <User className="w-4 h-4" />
                    <span className="text-[14px] font-medium">
                      {user ? "My Profile" : "Sign In"}
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      setIsMobileProfileOpen(false);
                      setActiveTab("Wallet");
                    }}
                    className="w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-black/5"
                  >
                    <Wallet className="w-4 h-4" />
                    <span className="text-[14px] font-medium">Wallet & Escrow</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsMobileProfileOpen(false);
                      openChatWith({
                        id: "wrkz-escrow-desk",
                        name: "WRKZ Escrow Desk",
                        niche: "Verified Support & Hiring",
                        verified: true,
                      });
                    }}
                    className="w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-black/5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span className="text-[14px] font-medium">Messages</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsMobileProfileOpen(false);
                      setIsSettingsOpen(true);
                    }}
                    className="w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-black/5"
                  >
                    <SettingsIcon className="w-4 h-4" />
                    <span className="text-[14px] font-medium">Settings</span>
                  </button>
                  {user && (
                    <>
                      <div className="h-[1px] w-full bg-black/5 my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-black/5 text-red-600"
                      >
                        <LogOut className="w-4 h-4" />
                        <span className="text-[14px] font-medium">Log out</span>
                      </button>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      {/* Modals */}
      <CreatePostModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onSuccess={fetchFeedAndTalent}
      />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onSuccess={fetchFeedAndTalent}
      />
      <ChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        recipient={chatRecipient}
        user={user}
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        user={user}
        defaultRegion={earnRegion}
        onChangeRegion={setEarnRegion}
        onLogout={handleLogout}
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />
    </div>
  );
}
