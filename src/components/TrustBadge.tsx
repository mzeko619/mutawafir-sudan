"use client";

import { AlertCircle, CheckCircle2, Clock, HelpCircle, XCircle } from "lucide-react";
import type { Business, Language } from "@/types";
import { evaluateTrust, formatRelativeTime } from "@/lib/trust";

interface TrustBadgeProps {
  business: Business;
  lang: Language;
  compact?: boolean;
  showTime?: boolean;
}

const TONE_STYLES = {
  emerald: "bg-[#E6F7F1] text-[#0F7656] border-[#BCEAD8]",
  amber: "bg-[#FEF7E6] text-[#9C6A08] border-[#F6DFAA]",
  rose: "bg-[#FDF0F0] text-[#B83232] border-[#F5CACA]",
  slate: "bg-[#EEF2F6] text-[#486581] border-[#D9E2EC]",
  blue: "bg-[#EEF4FD] text-[#1D58AB] border-[#C9DDFB]",
};

export function TrustBadge({
  business,
  lang,
  compact = false,
  showTime = false,
}: TrustBadgeProps) {
  const trust = evaluateTrust(business);
  const label = lang === "ar"
    ? compact ? trust.shortLabelAr : trust.labelAr
    : compact ? trust.shortLabelEn : trust.labelEn;

  const Icon =
    trust.effectiveStatus === "verified_available"
      ? CheckCircle2
      : trust.effectiveStatus === "unconfirmed_open"
        ? HelpCircle
        : trust.effectiveStatus === "temp_unavailable"
          ? AlertCircle
          : trust.effectiveStatus === "closed"
            ? XCircle
            : Clock;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium leading-none whitespace-nowrap ${
        compact ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs"
      } ${TONE_STYLES[trust.tone]}`}
    >
      <Icon className={compact ? "w-3 h-3 shrink-0" : "w-3.5 h-3.5 shrink-0"} />
      <span>{label}</span>
      {showTime && (
        <span className="opacity-75 font-normal">
          · {formatRelativeTime(business.lastVerifiedAt, lang)}
        </span>
      )}
    </span>
  );
}
