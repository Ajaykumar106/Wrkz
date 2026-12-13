"use client";

import { useState, useEffect } from "react";
import { X, ShieldCheck, Globe, Bell, LogOut, CheckCircle2 } from "lucide-react";
import { EarningRegion } from "@/data/verifiedOpportunities";

export function SettingsModal({
  isOpen,
  onClose,
  user,
  defaultRegion,
  onChangeRegion,
  onLogout,
  onOpenAuth,
}: {
  isOpen: boolean;
  onClose: () => void;
  user: any;
  defaultRegion: EarningRegion;
  onChangeRegion: (r: EarningRegion) => void;
  onLogout: () => void;
  onOpenAuth: () => void;
}) {
  const [dailyAlerts, setDailyAlerts] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    const pref = localStorage.getItem("wrkz_daily_alerts");
    if (pref !== null) setDailyAlerts(pref === "true");
  }, []);

  if (!isOpen) return null;

  const handleSave = () => {
    localStorage.setItem("wrkz_region_pref", defaultRegion);
    localStorage.setItem("wrkz_daily_alerts", String(dailyAlerts));
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-black/5 flex items-center justify-between">
          <h2 className="font-bold text-[18px]">WRKZ Settings</h2>
          <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full">
            <X className="w-5 h-5 opacity-60" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Account Info */}
          <div className="p-4 rounded-2xl bg-[#F7F9F9] border border-black/5 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-bold uppercase text-gray-400">Account Status</div>
              <div className="text-[14px] font-bold mt-0.5">
                {user ? user.email : "Not Signed In"}
              </div>
            </div>
            {user ? (
              <span className="px-2.5 py-1 rounded-full bg-green-100 text-green-700 text-[11px] font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Authenticated
              </span>
            ) : (
              <button
                onClick={() => {
                  onClose();
                  onOpenAuth();
                }}
                className="px-4 py-1.5 rounded-full bg-black text-white text-[12px] font-bold"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Default Region */}
          <div>
            <label className="text-[12px] font-bold uppercase text-gray-500 flex items-center gap-1.5 mb-2">
              <Globe className="w-4 h-4" /> Default Earning Region
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeRegion("india")}
                className={`py-2.5 rounded-xl text-[13px] font-bold border ${
                  defaultRegion === "india" ? "bg-black text-white border-black" : "bg-black/5 border-transparent"
                }`}
              >
                India (INR / UPI)
              </button>
              <button
                type="button"
                onClick={() => onChangeRegion("international")}
                className={`py-2.5 rounded-xl text-[13px] font-bold border ${
                  defaultRegion === "international" ? "bg-black text-white border-black" : "bg-black/5 border-transparent"
                }`}
              >
                International (USD)
              </button>
            </div>
          </div>

          {/* Daily Live Check */}
          <div className="flex items-center justify-between p-4 rounded-2xl border border-black/10">
            <div className="flex items-center gap-3">
              <Bell className="w-4 h-4 text-gray-600" />
              <div>
                <div className="text-[14px] font-semibold">Auto Daily Live Check</div>
                <div className="text-[12px] text-gray-500">Verify all earning URLs once per day</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={dailyAlerts}
              onChange={(e) => setDailyAlerts(e.target.checked)}
              className="w-4 h-4 accent-black cursor-pointer"
            />
          </div>

          {savedNotice && (
            <div className="p-3 rounded-xl bg-green-50 text-green-700 text-[13px] font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Preferences saved!
            </div>
          )}

          <div className="flex gap-3 pt-2">
            {user && (
              <button
                type="button"
                onClick={onLogout}
                className="px-4 py-3 rounded-full border border-red-200 text-red-600 text-[13px] font-bold flex items-center gap-1.5 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" /> Log Out
              </button>
            )}
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 py-3 rounded-full bg-black text-white text-[14px] font-bold hover:bg-gray-800"
            >
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
