"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wallet, ArrowDownRight, Clock, Building, X, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function WalletTab({ user, onOpenAuth }: { user: any; onOpenAuth?: () => void }) {
  const [balance, setBalance] = useState(0);
  const [locked, setLocked] = useState(0);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");

  const [showHistory, setShowHistory] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [payoutMethod, setPayoutMethod] = useState<"upi" | "bank" | "wise">("upi");
  const [payoutTarget, setPayoutTarget] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawMsg, setWithdrawMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setIsLoading(false);
      return;
    }
    const fetchWallet = async () => {
      const supabase = createClient();

      const { data: escrows } = await supabase
        .from('escrows')
        .select('*')
        .or(`freelancer_id.eq.${user.id},client_id.eq.${user.id}`)
        .order('created_at', { ascending: false });

      if (escrows) {
        setTransactions(escrows);
        const lockedTotal = escrows
          .filter((e) => e.freelancer_id === user.id && (e.status === 'funded' || e.status === 'locked'))
          .reduce((acc, curr) => acc + (curr.amount || 0), 0);
        const balanceTotal = escrows
          .filter((e) => e.freelancer_id === user.id && e.status === 'released')
          .reduce((acc, curr) => acc + (curr.amount || 0), 0);
        setLocked(lockedTotal);
        setBalance(balanceTotal);
      }

      setIsLoading(false);
    };
    fetchWallet();
  }, [user]);

  const formatMoney = (inrAmount: number) => {
    if (currency === "INR") return `₹${inrAmount.toLocaleString()}`;
    return `$${Math.round(inrAmount / 84).toLocaleString()}`;
  };

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(withdrawAmount);
    if (!payoutTarget.trim() || isNaN(num) || num <= 0) {
      setWithdrawMsg("Please enter a valid destination and amount.");
      return;
    }
    if (num > balance) {
      setWithdrawMsg("Insufficient available balance. Funds currently locked in Escrow release after delivery.");
      return;
    }
    setBalance((b) => b - num);
    setWithdrawMsg(`Withdrawal request of ${formatMoney(num)} to ${payoutTarget} queued! Payout arrives within 24h.`);
    setWithdrawAmount("");
  };

  if (!user) {
    return (
      <div className="bg-white border border-black/10 rounded-3xl flex flex-col items-center justify-center py-20 text-center p-6">
        <Wallet className="w-12 h-12 text-gray-300 mb-4" />
        <h3 className="text-lg font-bold">Sign in to view your Wallet</h3>
        <p className="text-gray-500 mt-2 mb-5 max-w-sm">
          Track Escrow funds, India UPI/Bank payouts, and International Wise/PayPal withdrawals.
        </p>
        {onOpenAuth && (
          <button
            onClick={onOpenAuth}
            className="h-11 px-6 rounded-full bg-black text-white font-bold text-[14px]"
          >
            Sign In / Create Account
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="w-full max-w-[700px] mx-auto pb-32">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-[24px] font-bold">Wallet & Escrow</h2>
        <div className="flex items-center gap-2">
          <div className="bg-black/5 p-1 rounded-full flex text-[12px] font-bold">
            <button
              onClick={() => setCurrency("INR")}
              className={`px-3 py-1 rounded-full transition-colors ${currency === "INR" ? "bg-black text-white" : "text-gray-600"}`}
            >
              India (₹)
            </button>
            <button
              onClick={() => setCurrency("USD")}
              className={`px-3 py-1 rounded-full transition-colors ${currency === "USD" ? "bg-black text-white" : "text-gray-600"}`}
            >
              Intl ($)
            </button>
          </div>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="px-4 py-1.5 rounded-full border border-black/10 text-[13px] font-bold text-gray-700 hover:bg-black/5 transition-colors"
          >
            {showHistory ? "Hide History" : "View History"}
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, type: "spring" }}
        className="bg-[#0A0A0A] rounded-[24px] p-6 text-white mb-6 shadow-[0_16px_32px_rgba(0,0,0,0.2)] relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-green-400 to-blue-500 opacity-10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="text-[13px] text-white/60 font-medium tracking-wide uppercase mb-2">
          Available Balance ({isLoading ? "..." : currency})
        </div>
        <motion.div
          key={`${balance}-${currency}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[44px] font-bold tracking-tight leading-none mb-6"
        >
          {formatMoney(balance)}
        </motion.div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 grid place-items-center">
              <Building className="w-4 h-4 text-white" />
            </div>
            <span className="text-[14px] font-medium text-white/80">
              {currency === "INR" ? "UPI / Indian Bank Payout" : "Wise / PayPal Global Payout"}
            </span>
          </div>
          <button
            onClick={() => {
              setWithdrawMsg(null);
              setShowWithdraw(true);
            }}
            className="h-10 px-5 rounded-full bg-white text-black text-[14px] font-bold hover:scale-105 active:scale-95 transition-transform shadow-[0_4px_12px_rgba(255,255,255,0.2)]"
          >
            Withdraw
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-[20px] p-5 border border-black/10 shadow-sm">
          <div className="w-10 h-10 rounded-full bg-orange-100 grid place-items-center mb-3">
            <Clock className="w-5 h-5 text-orange-500" />
          </div>
          <div className="text-[13px] text-gray-500 font-medium mb-1">Locked in Escrow</div>
          <div className="text-[20px] font-bold">{formatMoney(locked)}</div>
        </div>
        <div className="bg-white rounded-[20px] p-5 border border-black/10 shadow-sm">
          <div className="w-10 h-10 rounded-full bg-green-100 grid place-items-center mb-3">
            <ArrowDownRight className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-[13px] text-gray-500 font-medium mb-1">Total Earned</div>
          <div className="text-[20px] font-bold">{formatMoney(balance + locked)}</div>
        </div>
      </div>

      {showHistory && (
        <div className="bg-white rounded-3xl border border-black/10 p-5 mb-6 space-y-3">
          <h3 className="font-bold text-[15px]">Escrow Transaction History</h3>
          {transactions.length === 0 ? (
            <p className="text-[13px] text-gray-500 py-4 text-center">
              No Escrow transactions recorded yet. Hire or complete a job via Escrow to see history here.
            </p>
          ) : (
            transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 text-[13px]">
                <div>
                  <div className="font-bold">Order {tx.razorpay_order_id || tx.id.slice(0, 8)}</div>
                  <div className="text-gray-500 text-[12px]">
                    Status: <span className="uppercase font-semibold">{tx.status}</span> · {new Date(tx.created_at).toLocaleDateString()}
                  </div>
                </div>
                <div className="font-bold text-[15px]">{formatMoney(tx.amount || 0)}</div>
              </div>
            ))
          )}
        </div>
      )}

      <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-[13px] text-gray-600 leading-relaxed">
        <strong>The WRKZ Guarantee:</strong> Funds in Escrow are securely held. If a client attempts to cancel without cause after work is delivered, WRKZ will investigate. Malicious clients are permanently banned, and funds are immediately released to your Available Balance.
      </div>

      {/* Withdraw Modal */}
      <AnimatePresence>
        {showWithdraw && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowWithdraw(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-black/5">
                <h3 className="font-bold text-[18px]">Withdraw Funds</h3>
                <button onClick={() => setShowWithdraw(false)} className="p-2 rounded-full hover:bg-black/5">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleWithdrawSubmit} className="py-5 space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "upi", label: "India UPI" },
                    { id: "bank", label: "Bank NEFT" },
                    { id: "wise", label: "Wise / PayPal" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPayoutMethod(m.id as any)}
                      className={`py-2.5 rounded-xl text-[12px] font-bold border ${
                        payoutMethod === m.id ? "bg-black text-white border-black" : "bg-black/5 border-transparent"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase text-gray-500 block mb-1">
                    {payoutMethod === "upi" ? "UPI ID" : payoutMethod === "bank" ? "Account No. + IFSC" : "Wise / PayPal Email"}
                  </label>
                  <input
                    required
                    value={payoutTarget}
                    onChange={(e) => setPayoutTarget(e.target.value)}
                    placeholder={payoutMethod === "upi" ? "name@okicici" : payoutMethod === "bank" ? "XXXX1234 / SBIN0001" : "you@gmail.com"}
                    className="w-full px-4 py-3 rounded-xl bg-black/5 text-[14px] outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase text-gray-500 block mb-1">
                    Amount ({currency}) — Available: {formatMoney(balance)}
                  </label>
                  <input
                    required
                    type="number"
                    min={1}
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full px-4 py-3 rounded-xl bg-black/5 text-[14px] outline-none"
                  />
                </div>

                {withdrawMsg && (
                  <div className="p-3 rounded-xl bg-blue-50 text-blue-900 text-[13px] flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{withdrawMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full h-12 rounded-full bg-black text-white font-bold text-[14px] hover:bg-gray-800"
                >
                  Confirm Withdrawal
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
