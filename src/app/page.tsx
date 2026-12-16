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
  ArrowRight,
  LogIn,
  Lock,
  IndianRupee,
  DollarSign,
} from "lucide-react";

import { CreatePostModal } from "@/components/CreatePostModal";
import { AuthModal } from "@/components/AuthModal";
import { OnboardingModal } from "@/components/OnboardingModal";
import { WalletTab } from "@/components/WalletTab";
import { TalentTab } from "@/components/TalentTab";
import { GlobalTab } from "@/components/GlobalTab";
import { EarnHubTab } from "@/components/EarnHubTab";
import { LiveOpenJobsSection } from "@/components/LiveOpenJobsSection";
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
          <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-green-50 border border-green-200 text-[11px] font-bold text-green-800">
            Direct Escrow Job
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
              Escrow Budget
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

  const [activeSection, setActiveSection] = useState<string>("Home");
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

  const scrollToSection = (label: string, elementId?: string) => {
    setActiveSection(label);
    if (!elementId) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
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
    { icon: Home, label: "Home", targetId: undefined },
    { icon: Globe, label: "Live Jobs", targetId: "section-live-jobs" },
    { icon: Briefcase, label: "Earn Hub", targetId: "section-platforms" },
    { icon: Users, label: "Talent", targetId: "section-talent" },
    { icon: Search, label: "Work Finder", targetId: "section-finder" },
    { icon: Wallet, label: "Wallet", targetId: "section-wallet" },
    { icon: MessageSquare, label: "Messages", targetId: "chat" },
    { icon: user ? User : LogIn, label: user ? "Profile" : "Sign In", targetId: "profile" },
  ];

  const trendingTopics = [
    { name: "Remote Coding & Tech", filter: "Developer", tag: "Live Open Roles" },
    { name: "India Remote & UPI", filter: "India", tag: "India INR / UPI" },
    { name: "Video Editing", filter: "Video Editing", tag: "WRKZ Escrow" },
    { name: "UX & QA Testing", filter: "Testing", tag: "International USD" },
  ];

  return (
    <div className="flex justify-center min-h-screen bg-[#FCFCFD] text-[#0A0A0A] overflow-x-hidden">
      {/* =================================================================== */}
      {/* DESKTOP LEFT SIDEBAR (Scroll Jump + Quick Actions) */}
      {/* =================================================================== */}
      <motion.header
        animate={{ width: isSidebarExpanded ? 245 : 86 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="hidden md:flex flex-col sticky top-0 h-screen border-r border-black/5 pt-6 pb-8 px-4 justify-between shrink-0 overflow-hidden bg-white/70 backdrop-blur-sm"
      >
        <div>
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
                  onClick={() => scrollToSection("Home")}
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

          <nav className={`flex flex-col gap-1 ${!isSidebarExpanded && "items-center"}`}>
            {navItems.map((item, idx) => {
              const isActive = activeSection === item.label;
              return (
                <button
                  key={idx}
                  className={`flex items-center gap-3.5 p-2.5 px-3 rounded-full hover:bg-black/5 transition-colors text-left group ${
                    isSidebarExpanded ? "w-full pr-4" : "w-11 h-11 justify-center"
                  } ${isActive ? "bg-black/[0.06]" : ""}`}
                  onClick={() => {
                    if (item.targetId === "chat") {
                      openChatWith({
                        id: "wrkz-escrow-desk",
                        name: "WRKZ Escrow Desk",
                        niche: "Verified Support & Hiring",
                        verified: true,
                      });
                    } else if (item.targetId === "profile") {
                      if (user) router.push("/profile");
                      else setIsAuthModalOpen(true);
                    } else {
                      scrollToSection(item.label, item.targetId);
                    }
                  }}
                >
                  <item.icon
                    className="w-5 h-5 transition-transform group-hover:scale-110 shrink-0 text-black"
                    strokeWidth={isActive ? 2.5 : 1.75}
                  />
                  {isSidebarExpanded && (
                    <span
                      className={`text-[15px] ${
                        isActive ? "font-bold" : "font-medium"
                      } whitespace-nowrap`}
                    >
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <motion.button
            onClick={() => {
              if (!user) setIsAuthModalOpen(true);
              else setIsPostModalOpen(true);
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`mt-5 rounded-full bg-[#0A0A0A] text-white font-bold flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.15)] ${
              isSidebarExpanded ? "w-full h-11 gap-2 text-[14px]" : "w-11 h-11 mx-auto"
            }`}
          >
            {isSidebarExpanded ? "Post Escrow Job" : <PlusCircle className="w-5 h-5" />}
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
                className="absolute left-0 bottom-full mb-2 w-full min-w-[205px] bg-white rounded-[16px] border border-black/10 shadow-[0_4px_24px_rgba(0,0,0,0.12)] py-2 z-50 overflow-hidden"
              >
                <button
                  onClick={() => {
                    setIsDesktopMoreOpen(false);
                    if (!user) setIsAuthModalOpen(true);
                    else setIsOnboardingOpen(true);
                  }}
                  className="w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-black/5 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-black" strokeWidth={1.5} />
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
              className="w-5 h-5 text-black group-hover:scale-110 transition-transform shrink-0"
              strokeWidth={1.75}
            />
            {isSidebarExpanded && <span className="text-[15px] font-medium">More</span>}
          </button>
        </div>
      </motion.header>

      {/* =================================================================== */}
      {/* CENTER SCROLLABLE APP FEED */}
      {/* =================================================================== */}
      <main className="flex-1 min-w-0 max-w-[940px] min-h-screen pb-28 md:pb-16 px-4 md:px-8">
        {/* Mobile Header */}
        <div className="md:hidden sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-black/5 -mx-4 px-4 py-3 flex items-center gap-3">
          <div
            className="relative w-[88px] h-[28px] shrink-0 cursor-pointer"
            onClick={() => scrollToSection("Home")}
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
              placeholder="Search jobs, India, USD..."
              className="bg-transparent outline-none text-[14px] w-full placeholder:text-black/40"
            />
          </div>
        </div>

        {/* Desktop Sticky Top Bar */}
        <div className="hidden md:flex sticky top-0 z-30 bg-[#FCFCFD]/90 backdrop-blur-xl pt-5 pb-3 items-center justify-between gap-3 border-b border-black/5 mb-6">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0 flex-1">
            {[
              { label: "Direct Jobs", id: "section-escrow" },
              { label: "Live Open Roles", id: "section-live-jobs" },
              { label: "India & Intl Platforms", id: "section-platforms" },
              { label: "Verified Talent", id: "section-talent" },
              { label: "Work Finder", id: "section-finder" },
              { label: "Wallet", id: "section-wallet" },
            ].map((pill) => (
              <button
                key={pill.id}
                onClick={() => scrollToSection(pill.label, pill.id)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold whitespace-nowrap transition-colors ${
                  activeSection === pill.label
                    ? "bg-black text-white"
                    : "bg-black/5 text-gray-700 hover:bg-black/10"
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="px-3 py-1.5 rounded-full bg-black/5 text-[12px] font-semibold hover:bg-black/10"
              >
                Clear ✕
              </button>
            )}
            <button
              onClick={() => (user ? router.push("/profile") : setIsAuthModalOpen(true))}
              className="h-9 px-4 rounded-full border border-black/10 bg-white text-[13px] font-bold flex items-center gap-2 hover:bg-black/5 transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-green-500" style={{ opacity: user ? 1 : 0.3 }} />
              {user ? userDisplayName : "Sign In"}
            </button>
          </div>
        </div>

        {/* FULL SCROLLABLE FLOW */}
        <div className="space-y-10 pt-2">
          {/* 1. TRUST & ESCROW BANNER */}
          <section
            id="section-banner"
            className="rounded-3xl bg-gradient-to-br from-[#0A0A0A] via-[#14171A] to-[#0B2218] text-white p-6 md:p-8 shadow-xl relative overflow-hidden"
          >
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wider mb-4">
                <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
                Escrow-First Marketplace · Zero Scam Fees
              </div>
              <h1 className="text-[26px] md:text-[34px] font-black leading-tight tracking-tight">
                Real work that pays — protected by upfront Escrow, not empty promises.
              </h1>
              <p className="text-[14px] md:text-[15px] text-white/75 mt-3 leading-relaxed">
                Scroll down to browse direct WRKZ Escrow jobs, live open remote roles updated daily, verified India (INR/UPI) & International (USD) platforms, and real professionals ready to hire.
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                <button
                  onClick={() => {
                    if (!user) setIsAuthModalOpen(true);
                    else setIsPostModalOpen(true);
                  }}
                  className="h-11 px-6 rounded-full bg-white text-black text-[13px] font-bold inline-flex items-center gap-2 hover:bg-gray-100 transition-colors"
                >
                  Post a Job (15% Escrow) <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (!user) setIsAuthModalOpen(true);
                    else setIsOnboardingOpen(true);
                  }}
                  className="h-11 px-6 rounded-full bg-white/10 border border-white/20 text-white text-[13px] font-bold hover:bg-white/20 transition-colors"
                >
                  List Yourself as Talent
                </button>
                <button
                  onClick={() => {
                    setEarnRegion("india");
                    scrollToSection("India & Intl Platforms", "section-platforms");
                  }}
                  className="h-11 px-4 rounded-full bg-white/5 border border-white/10 text-white/90 text-[12px] font-semibold inline-flex items-center gap-1.5 hover:bg-white/15"
                >
                  <IndianRupee className="w-3.5 h-3.5" /> India Paths
                </button>
                <button
                  onClick={() => {
                    setEarnRegion("international");
                    scrollToSection("India & Intl Platforms", "section-platforms");
                  }}
                  className="h-11 px-4 rounded-full bg-white/5 border border-white/10 text-white/90 text-[12px] font-semibold inline-flex items-center gap-1.5 hover:bg-white/15"
                >
                  <DollarSign className="w-3.5 h-3.5" /> International USD
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-7 pt-5 border-t border-white/10 text-[12px]">
              <div>
                <div className="text-white/50 font-semibold uppercase text-[10px]">Escrow Rule</div>
                <div className="font-bold mt-0.5 flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-green-400" /> Client Pays Upfront
                </div>
              </div>
              <div>
                <div className="text-white/50 font-semibold uppercase text-[10px]">Live Platforms</div>
                <div className="font-bold mt-0.5">{VERIFIED_OPPORTUNITIES.length} Daily Checked</div>
              </div>
              <div>
                <div className="text-white/50 font-semibold uppercase text-[10px]">Registration Fee</div>
                <div className="font-bold mt-0.5 text-green-400">₹0 / $0 Forever</div>
              </div>
            </div>
          </section>

          {/* 2. DIRECT WRKZ ESCROW JOBS */}
          <section id="section-escrow" className="space-y-4 scroll-mt-20">
            <div className="flex items-center justify-between px-1">
              <div>
                <h2 className="text-[20px] font-black tracking-tight">Direct WRKZ Escrow Jobs</h2>
                <p className="text-[13px] text-gray-500">
                  Paid directly inside WRKZ with Razorpay Escrow protection (15% platform fee).
                </p>
              </div>
              <button
                onClick={() => {
                  if (!user) setIsAuthModalOpen(true);
                  else setIsPostModalOpen(true);
                }}
                className="px-4 py-2 rounded-full bg-black text-white text-[12px] font-bold shrink-0"
              >
                + Post Job
              </button>
            </div>

            {isLoadingFeed ? (
              <div className="bg-white border border-black/10 rounded-3xl p-10 text-center text-gray-500">
                Loading direct Escrow jobs...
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
              <div className="bg-white border border-black/10 rounded-3xl p-7 text-center space-y-3">
                {dbError && (
                  <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-[12px] font-medium max-w-lg mx-auto">
                    {dbError}
                  </div>
                )}
                <p className="text-[15px] font-semibold text-gray-800">
                  {searchQuery
                    ? `No WRKZ Escrow posts matching "${searchQuery}".`
                    : "No direct client Escrow posts live right now — keep scrolling below for Live Open Roles & Verified Platforms."}
                </p>
                <button
                  onClick={() => {
                    if (!user) setIsAuthModalOpen(true);
                    else setIsPostModalOpen(true);
                  }}
                  className="h-10 px-5 rounded-full bg-black text-white text-[13px] font-bold"
                >
                  Post the First Direct Job
                </button>
              </div>
            )}
          </section>

          {/* 3. LIVE OPEN REMOTE ROLES TODAY (INDIVIDUAL JOBS, NOT HOMEPAGES) */}
          <LiveOpenJobsSection
            searchQuery={searchQuery}
            onOpenOnboarding={() => {
              if (!user) setIsAuthModalOpen(true);
              else setIsOnboardingOpen(true);
            }}
          />

          {/* 4. VERIFIED EARNING PLATFORMS (INDIA vs INTERNATIONAL SEPARATED + DAILY CHECK) */}
          <section id="section-platforms" className="scroll-mt-20">
            <EarnHubTab
              user={user}
              freelancers={freelancers}
              searchQuery={searchQuery}
              initialRegion={earnRegion}
              onHireUser={(recipient) => openChatWith(recipient)}
              onOpenAuth={() => setIsAuthModalOpen(true)}
            />
          </section>

          {/* 5. VERIFIED WRKZ PROFESSIONALS */}
          <section id="section-talent" className="scroll-mt-20">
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
          </section>

          {/* 6. DIRECT WORK FINDER (NO AI HYPE, 100% FREE SEARCH) */}
          <section id="section-finder" className="scroll-mt-20">
            <GlobalTab />
          </section>

          {/* 7. ESCROW WALLET & PAYOUTS */}
          <section id="section-wallet" className="scroll-mt-20">
            <WalletTab user={user} onOpenAuth={() => setIsAuthModalOpen(true)} />
          </section>
        </div>
      </main>

      {/* =================================================================== */}
      {/* RIGHT SIDEBAR */}
      {/* =================================================================== */}
      <aside className="hidden lg:block w-[310px] p-6 sticky top-0 h-screen shrink-0 space-y-5">
        <div className="flex items-center gap-2 rounded-full px-4 h-11 w-full bg-black/5 focus-within:bg-white focus-within:ring-1 focus-within:ring-black/20 focus-within:shadow-sm transition-all">
          <Search className="w-5 h-5 text-black/40" />
          <input
            id="desktopSearch"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter whole feed..."
            className="bg-transparent outline-none text-[14px] w-full placeholder:text-black/40"
          />
        </div>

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
                Sign in to post Escrow jobs, create your talent listing, or track Wallet payouts.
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
                        scrollToSection("Earn Hub", "section-platforms");
                      } else if (topic.filter === "Developer") {
                        scrollToSection("Live Jobs", "section-live-jobs");
                      } else if (topic.filter === "Testing") {
                        setEarnRegion("international");
                        scrollToSection("Earn Hub", "section-platforms");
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
      {/* MOBILE BOTTOM NAVIGATION (Smooth Scroll Shortcuts) */}
      {/* =================================================================== */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-black/5 z-40 pb-safe shadow-[0_-4px_24px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-around h-[58px] px-1 relative">
          <button
            onClick={() => scrollToSection("Home")}
            className={`flex flex-col items-center justify-center p-1.5 ${
              activeSection === "Home" ? "text-black" : "text-black/40"
            }`}
          >
            <Home className="w-5 h-5" strokeWidth={activeSection === "Home" ? 2.5 : 1.5} />
            <span className="text-[10px] font-semibold mt-0.5">Home</span>
          </button>

          <button
            onClick={() => scrollToSection("Live Jobs", "section-live-jobs")}
            className={`flex flex-col items-center justify-center p-1.5 ${
              activeSection === "Live Jobs" ? "text-black" : "text-black/40"
            }`}
          >
            <Globe className="w-5 h-5" strokeWidth={activeSection === "Live Jobs" ? 2.5 : 1.5} />
            <span className="text-[10px] font-semibold mt-0.5">Live Jobs</span>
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
            onClick={() => scrollToSection("Earn Hub", "section-platforms")}
            className={`flex flex-col items-center justify-center p-1.5 ${
              activeSection === "Earn Hub" ? "text-black" : "text-black/40"
            }`}
          >
            <Briefcase className="w-5 h-5" strokeWidth={activeSection === "Earn Hub" ? 2.5 : 1.5} />
            <span className="text-[10px] font-semibold mt-0.5">Earn Hub</span>
          </button>

          <button
            onClick={() => scrollToSection("Talent", "section-talent")}
            className={`flex flex-col items-center justify-center p-1.5 ${
              activeSection === "Talent" ? "text-black" : "text-black/40"
            }`}
          >
            <Users className="w-5 h-5" strokeWidth={activeSection === "Talent" ? 2.5 : 1.5} />
            <span className="text-[10px] font-semibold mt-0.5">Talent</span>
          </button>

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
                      scrollToSection("Work Finder", "section-finder");
                    }}
                    className="w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-black/5"
                  >
                    <Search className="w-4 h-4" />
                    <span className="text-[14px] font-medium">Work Finder</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsMobileProfileOpen(false);
                      scrollToSection("Wallet", "section-wallet");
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
