"use client";

import { useEffect, useRef } from "react";
import { ADS_CONFIG } from "@/lib/adsConfig";
import { Megaphone } from "lucide-react";

export default function AdSlot({
  slotId,
  format = "auto",
  positionName = "Ad Unit",
  className = "",
  style = {},
}) {
  const adRef = useRef(null);
  const isAdConfigured = Boolean(ADS_CONFIG.clientId && slotId);

  useEffect(() => {
    if (!isAdConfigured || typeof window === "undefined") return;
    const el = adRef.current;
    if (!el || el.offsetWidth === 0 || el.dataset.adsbygoogleStatus) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error("AdSense push error:", err);
    }
  }, [isAdConfigured]);

  // If real Google AdSense client ID and slot ID are configured, render live ad unit
  if (isAdConfigured) {
    return (
      <div className={`overflow-hidden text-center ${className}`} style={style}>
        <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400 mb-1">
          Advertisement
        </span>
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{ display: "block", width: "100%" }}
          data-ad-client={ADS_CONFIG.clientId}
          data-ad-slot={slotId}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  // Placeholder mode when awaiting Google AdSense publisher ID & approval
  if (!ADS_CONFIG.showPlaceholders) {
    return null;
  }

  const isVertical = format === "vertical" || className.includes("min-h-[600px]");

  return (
    <div
      className={`relative flex flex-col items-center justify-between rounded-2xl border border-dashed border-slate-300/80 bg-slate-50/70 p-4 text-center transition-colors hover:border-slate-400/80 hover:bg-slate-100/60 ${className}`}
      style={style}
      aria-label="Advertisement placeholder"
    >
      {/* Top Tag */}
      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-200/60 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
        <Megaphone className="w-3 h-3 text-slate-400" />
        <span>Ad Space</span>
      </div>

      {/* Center Details */}
      <div className="my-auto py-6 px-2 flex flex-col items-center justify-center">
        <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 shadow-sm mb-3">
          <span className="font-display font-bold text-xs">AD</span>
        </div>
        <p className="font-display font-semibold text-xs text-slate-700">
          {positionName}
        </p>
        <p className="mt-1 text-[11px] text-slate-400 leading-tight">
          {isVertical ? "160 × 600 Skyscraper" : "Responsive Banner"}
        </p>
        <p className="mt-2 text-[10px] text-slate-400/80 italic max-w-[130px]">
          Ready for Google AdSense
        </p>
      </div>

      {/* Bottom Subtext */}
      <div className="text-[10px] text-slate-400">
        Reserved Slot
      </div>
    </div>
  );
}
