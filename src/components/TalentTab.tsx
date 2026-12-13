"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  CheckCircle2,
  MapPin,
  Briefcase,
  ShieldCheck,
  X,
  ExternalLink,
  PlusCircle,
} from "lucide-react";

interface TalentTabProps {
  freelancers: any[];
  isLoading: boolean;
  searchQuery: string;
  onHire: (recipient: { id: string; name: string; niche: string; verified: boolean }) => void;
  onOpenOnboarding: () => void;
}

export function TalentTab({
  freelancers,
  isLoading,
  searchQuery,
  onHire,
  onOpenOnboarding,
}: TalentTabProps) {
  const [selectedTalent, setSelectedTalent] = useState<any | null>(null);

  const filteredTalent = freelancers.filter((f) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      f.users?.name?.toLowerCase().includes(query) ||
      f.niches?.[0]?.toLowerCase().includes(query) ||
      f.bio?.toLowerCase().includes(query)
    );
  });

  if (isLoading) {
    return (
      <div className="bg-white border border-black/10 rounded-3xl p-12 text-center text-gray-500">
        Loading verified WRKZ talent...
      </div>
    );
  }

  return (
    <div className="pb-32 space-y-5">
      {/* Header */}
      <div className="p-6 border border-black/10 rounded-3xl bg-white shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-[22px] font-bold flex items-center gap-2">
              <Users className="w-5 h-5" /> Verified WRKZ Talent
            </h2>
            <p className="text-[14px] text-gray-500 mt-1">
              Real registered freelancers on WRKZ ready for Escrow-protected work.
            </p>
          </div>
          <button
            onClick={onOpenOnboarding}
            className="h-10 px-5 rounded-full bg-black text-white text-[13px] font-bold inline-flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors shrink-0"
          >
            <PlusCircle className="w-4 h-4" /> List Yourself as Talent
          </button>
        </div>

        <div className="mt-4 p-4 rounded-2xl bg-orange-50 border border-orange-200 relative overflow-hidden">
          <h4 className="font-bold text-[13px] text-orange-800 flex items-center gap-1.5 mb-1">
            <ShieldCheck className="w-4 h-4" /> The WRKZ Escrow Guarantee
          </h4>
          <p className="text-[12px] text-orange-900/80 leading-relaxed">
            All hires require an upfront Escrow deposit. If work is incomplete or undelivered, clients get a full refund.
            If a client receives completed work and refuses to release payment, their account is permanently banned and Escrow releases directly to the freelancer.
          </p>
        </div>
      </div>

      {/* Talent Cards */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredTalent.length > 0 ? (
            filteredTalent.map((freelancer, index) => {
              const score = freelancer.trust_score ?? 60;
              const isElite = score >= 90;
              const isPro = score >= 70 && score < 90;
              const isVerified = score >= 50 && score < 70;
              const displayName = freelancer.users?.name || "Verified WRKZ Member";
              const niche = freelancer.niches?.[0] || "Generalist";

              return (
                <motion.article
                  key={freelancer.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white border border-black/10 rounded-3xl p-6 flex flex-col md:flex-row gap-6 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.07)] transition-shadow"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`w-14 h-14 rounded-full grid place-items-center text-[18px] font-bold shadow-inner shrink-0 ${
                          isElite
                            ? "bg-gradient-to-br from-black via-gray-800 to-black text-white ring-2 ring-black/10"
                            : isPro
                            ? "bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-600 text-white ring-2 ring-yellow-400/30"
                            : "bg-gradient-to-tr from-gray-900 to-gray-600 text-white"
                        }`}
                      >
                        {displayName.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-bold text-[17px]">{displayName}</h3>
                          {isElite && (
                            <span title="Elite Verified (90+ Trust)">
                              <ShieldCheck className="w-4 h-4 text-black" />
                            </span>
                          )}
                          {isPro && (
                            <span title="Pro Verified (70+ Trust)">
                              <CheckCircle2 className="w-4 h-4 text-amber-500" />
                            </span>
                          )}
                          {isVerified && (
                            <span title="Verified Member">
                              <CheckCircle2 className="w-4 h-4 text-blue-500" />
                            </span>
                          )}
                        </div>
                        <div className="text-[14px] text-black font-medium mt-0.5">{niche}</div>
                      </div>
                    </div>

                    <p className="text-[14px] leading-relaxed text-gray-600 mb-4 line-clamp-3">
                      {freelancer.bio || "Verified professional ready for remote projects."}
                    </p>

                    <div className="flex items-center gap-4 text-[13px] text-gray-500 font-medium">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" /> India / Remote Global
                      </span>
                      <span className={`flex items-center gap-1 font-bold ${isElite ? "text-black" : isPro ? "text-amber-600" : ""}`}>
                        <Briefcase className="w-4 h-4" /> Trust Score: {score}
                      </span>
                    </div>
                  </div>

                  <div className="flex md:flex-col justify-end md:justify-center items-center gap-3 shrink-0">
                    <motion.button
                      onClick={() =>
                        onHire({
                          id: freelancer.user_id,
                          name: displayName,
                          niche,
                          verified: score >= 50,
                        })
                      }
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="h-10 px-6 rounded-full bg-black text-white text-[14px] font-bold shadow-sm w-full md:w-auto"
                    >
                      Message to Hire
                    </motion.button>
                    <button
                      onClick={() => setSelectedTalent(freelancer)}
                      className="h-10 px-6 rounded-full border border-black/20 text-black text-[14px] font-bold hover:bg-black/5 transition-colors w-full md:w-auto"
                    >
                      View Portfolio
                    </button>
                  </div>
                </motion.article>
              );
            })
          ) : (
            <div className="bg-white border border-black/10 rounded-3xl p-12 text-center space-y-4">
              <p className="text-gray-500 text-[15px]">
                {searchQuery
                  ? `No registered WRKZ talent found matching "${searchQuery}".`
                  : "No registered freelancer profiles in the database yet."}
              </p>
              <button
                onClick={onOpenOnboarding}
                className="h-11 px-6 rounded-full bg-black text-white text-[14px] font-bold hover:bg-gray-800 transition-colors"
              >
                Create Your Freelancer Profile Now
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Portfolio Modal */}
      <AnimatePresence>
        {selectedTalent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedTalent(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl w-full max-w-lg p-6 md:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-black/5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-black text-white grid place-items-center font-bold text-[18px]">
                    {(selectedTalent.users?.name || "W").charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-[20px] font-bold flex items-center gap-1.5">
                      {selectedTalent.users?.name || "Verified WRKZ Member"}
                      <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    </h3>
                    <p className="text-[13px] text-gray-500">{selectedTalent.niches?.[0] || "Specialist"}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedTalent(null)} className="p-2 rounded-full hover:bg-black/5">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-5 space-y-4">
                <div>
                  <div className="text-[11px] font-bold uppercase text-gray-400 mb-1">Verified Bio & Skills</div>
                  <p className="text-[14px] text-gray-700 leading-relaxed">
                    {selectedTalent.bio || "No bio added yet."}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-gray-50">
                  <div>
                    <div className="text-[11px] font-bold uppercase text-gray-400">Trust Score</div>
                    <div className="text-[18px] font-bold">{selectedTalent.trust_score ?? 60} / 100</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase text-gray-400">Payment Mode</div>
                    <div className="text-[14px] font-semibold">WRKZ Escrow Protected</div>
                  </div>
                </div>

                {selectedTalent.portfolio_url && (
                  <a
                    href={selectedTalent.portfolio_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] font-bold text-blue-600 underline"
                  >
                    Open External Portfolio <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>

              <div className="pt-4 border-t border-black/5 flex gap-3">
                <button
                  onClick={() => setSelectedTalent(null)}
                  className="px-5 py-3 rounded-full bg-black/5 font-bold text-[13px]"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const t = selectedTalent;
                    setSelectedTalent(null);
                    onHire({
                      id: t.user_id,
                      name: t.users?.name || "Verified WRKZ Member",
                      niche: t.niches?.[0] || "Specialist",
                      verified: true,
                    });
                  }}
                  className="flex-1 py-3 rounded-full bg-black text-white font-bold text-[14px]"
                >
                  Message & Hire via Escrow
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
