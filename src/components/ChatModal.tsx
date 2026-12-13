"use client";

import { useState, useEffect } from "react";
import { X, Send, ShieldCheck, CheckCircle2, Lock, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { createEscrowOrder } from "@/app/actions/razorpay";

export interface ChatRecipient {
  id: string;
  name: string;
  niche: string;
  verified: boolean;
  postId?: string;
  suggestedBudget?: number;
}

export function ChatModal({
  isOpen,
  onClose,
  recipient,
  user,
  onOpenAuth,
}: {
  isOpen: boolean;
  onClose: () => void;
  recipient?: ChatRecipient | null;
  user?: any;
  onOpenAuth?: () => void;
}) {
  const target: ChatRecipient = recipient || {
    id: "wrkz-escrow-desk",
    name: "WRKZ Verified Talent",
    niche: "Escrow Hiring Desk",
    verified: true,
    suggestedBudget: 5000,
  };

  const storageKey = `wrkz_chat_${target.id}`;
  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState("");
  const [escrowAmount, setEscrowAmount] = useState<number>(target.suggestedBudget || 5000);
  const [escrowFunded, setEscrowFunded] = useState<number>(0);
  const [showEscrowBox, setShowEscrowBox] = useState(false);
  const [isDepositing, setIsDepositing] = useState(false);
  const [escrowFeedback, setEscrowFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setEscrowAmount(target.suggestedBudget || 5000);
    setEscrowFeedback(null);
    setShowEscrowBox(false);
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setMessages(JSON.parse(saved));
      } else {
        setMessages([
          {
            id: 1,
            sender: "freelancer",
            text: `Hi! I'm ${target.name} (${target.niche}). Share your project requirements & timeline — once you fund WRKZ Escrow, work starts immediately.`,
            time: "Now",
          },
        ]);
      }
    } catch {
      setMessages([]);
    }
  }, [isOpen, storageKey, target.name, target.niche, target.suggestedBudget]);

  if (!isOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const updated = [
      ...messages,
      {
        id: Date.now(),
        sender: "client",
        text: inputText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
    setMessages(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
    setInputText("");
  };

  const handleDepositEscrow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      if (onOpenAuth) onOpenAuth();
      return;
    }
    setIsDepositing(true);
    setEscrowFeedback(null);

    const res = await createEscrowOrder(
      target.postId || "direct_hire",
      target.id,
      escrowAmount
    );

    if (res?.orderId) {
      setEscrowFunded((prev) => prev + escrowAmount);
      setEscrowFeedback(`Razorpay Escrow Order ${res.orderId} created for ₹${escrowAmount.toLocaleString()}!`);
      setShowEscrowBox(false);
    } else {
      setEscrowFeedback(
        res?.error
          ? `Escrow notice: ${res.error} (Add RAZORPAY_KEY_ID & RAZORPAY_KEY_SECRET in Vercel for live checkout).`
          : "Could not initialize Escrow order."
      );
    }
    setIsDepositing(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/25 backdrop-blur-sm animate-in fade-in duration-200">
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", bounce: 0, duration: 0.35 }}
        className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col"
      >
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-black/5 flex items-center justify-between bg-white z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-900 to-gray-600 text-white grid place-items-center text-[13px] font-bold shadow-inner">
              {target.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="font-semibold text-[15px]">{target.name}</h2>
                {target.verified && <CheckCircle2 className="w-4 h-4 text-blue-500" />}
              </div>
              <div className="text-[12px] text-gray-500 font-medium">{target.niche}</div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full transition-colors">
            <X className="w-5 h-5 opacity-60" />
          </button>
        </div>

        {/* Escrow Status Bar */}
        <div className="bg-[#FCFCFD] border-b border-black/5 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[13px]">
            <Lock className="w-4 h-4 text-gray-500" />
            <span className="font-medium text-gray-600">
              Escrow: <span className="text-black font-bold">₹{escrowFunded.toLocaleString()}</span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowEscrowBox(!showEscrowBox)}
            className="px-4 py-1.5 rounded-full bg-black text-white text-[12px] font-medium hover:bg-black/80 transition-colors flex items-center gap-1.5"
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Deposit Funds
          </button>
        </div>

        {/* Escrow Deposit Panel */}
        {showEscrowBox && (
          <form onSubmit={handleDepositEscrow} className="p-4 bg-orange-50 border-b border-orange-200 space-y-3">
            <div className="text-[12px] font-bold text-orange-900">
              Fund WRKZ Escrow via Razorpay (+15% platform protection fee)
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                min={100}
                required
                value={escrowAmount}
                onChange={(e) => setEscrowAmount(Number(e.target.value))}
                className="flex-1 px-3 py-2 rounded-xl bg-white border border-orange-200 text-[13px] outline-none"
                placeholder="Amount in INR"
              />
              <button
                type="submit"
                disabled={isDepositing}
                className="px-4 py-2 rounded-xl bg-black text-white text-[12px] font-bold flex items-center gap-1.5 disabled:opacity-60"
              >
                {isDepositing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Lock Escrow"}
              </button>
            </div>
          </form>
        )}

        {escrowFeedback && (
          <div className="px-4 py-2.5 bg-blue-50 border-b border-blue-100 text-[12px] text-blue-900">
            {escrowFeedback}
          </div>
        )}

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#FCFCFD]">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === "client" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[80%] rounded-[20px] px-4 py-2.5 text-[14px] leading-relaxed shadow-sm ${
                  msg.sender === "client"
                    ? "bg-black text-white rounded-br-[4px]"
                    : "bg-white border border-black/5 text-black rounded-bl-[4px]"
                }`}
              >
                {msg.text}
                <div className={`text-[10px] mt-1 ${msg.sender === "client" ? "text-white/60 text-right" : "text-black/40"}`}>
                  {msg.time}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-black/5">
          <form onSubmit={handleSend} className="flex items-center gap-2">
            <input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`Message ${target.name}...`}
              className="flex-1 px-4 py-3 bg-black/5 rounded-full text-[14px] outline-none focus:ring-2 ring-black/10 transition-all placeholder:text-black/40"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 shrink-0"
            >
              <Send className="w-4 h-4 ml-1" />
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
