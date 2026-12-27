import type { AvailabilityStatus, Business, Language, TrustEvaluation } from "@/types";

// Threshold after which availability reports are automatically downgraded to unconfirmed
export const STALE_HOURS_THRESHOLD = 12;

export function getHoursSince(isoDate: string): number {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  return Math.max(0, diffMs / (1000 * 60 * 60));
}

export function evaluateTrust(business: Business): TrustEvaluation {
  const hours = getHoursSince(business.lastVerifiedAt);
  const isStale = hours > STALE_HOURS_THRESHOLD;

  let effectiveStatus: AvailabilityStatus = business.availabilityStatus;
  if (isStale && business.availabilityStatus === "verified_available") {
    effectiveStatus = "needs_update";
  }

  const confidence: "high" | "medium" | "low" =
    !isStale &&
    effectiveStatus === "verified_available" &&
    (business.confirmationsCount >= 3 || business.verificationSource !== "community")
      ? "high"
      : !isStale && business.confirmationsCount >= 1
        ? "medium"
        : "low";

  switch (effectiveStatus) {
    case "verified_available":
      return {
        effectiveStatus,
        isStale,
        confidence,
        labelAr: "متوفر ومؤكد حديثاً",
        labelEn: "Available & recently verified",
        shortLabelAr: "متوفر ومؤكد",
        shortLabelEn: "Verified available",
        tone: "emerald",
        hoursSinceUpdate: hours,
      };
    case "unconfirmed_open":
      return {
        effectiveStatus,
        isStale,
        confidence: "medium",
        labelAr: "مفتوح لكن التوفر غير مؤكد",
        labelEn: "Open, availability unconfirmed",
        shortLabelAr: "غير مؤكد",
        shortLabelEn: "Unconfirmed",
        tone: "amber",
        hoursSinceUpdate: hours,
      };
    case "temp_unavailable":
      return {
        effectiveStatus,
        isStale,
        confidence: hours < 6 ? "high" : "medium",
        labelAr: "غير متوفر مؤقتاً",
        labelEn: "Temporarily unavailable",
        shortLabelAr: "غير متوفر مؤقتاً",
        shortLabelEn: "Temp. unavailable",
        tone: "rose",
        hoursSinceUpdate: hours,
      };
    case "closed":
      return {
        effectiveStatus,
        isStale,
        confidence: "medium",
        labelAr: "مغلق حالياً",
        labelEn: "Currently closed",
        shortLabelAr: "مغلق",
        shortLabelEn: "Closed",
        tone: "slate",
        hoursSinceUpdate: hours,
      };
    case "needs_update":
    default:
      return {
        effectiveStatus: "needs_update",
        isStale: true,
        confidence: "low",
        labelAr: "المعلومات تحتاج تحديث",
        labelEn: "Information needs updating",
        shortLabelAr: "يحتاج تحديث",
        shortLabelEn: "Needs update",
        tone: "blue",
        hoursSinceUpdate: hours,
      };
  }
}

export function formatRelativeTime(isoDate: string, lang: Language): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(isoDate).getTime()) / 1000));
  if (diffSec < 60) {
    return lang === "ar" ? "قبل لحظات" : "Just now";
  }
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) {
    return lang === "ar" ? `قبل ${diffMin} دقيقة` : `${diffMin}m ago`;
  }
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) {
    return lang === "ar" ? `قبل ${diffHr} ساعة` : `${diffHr}h ago`;
  }
  const diffDay = Math.floor(diffHr / 24);
  return lang === "ar" ? `قبل ${diffDay} يوم` : `${diffDay}d ago`;
}

export function calculateDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

export function getVerificationSourceLabel(
  source: Business["verificationSource"],
  lang: Language
): string {
  if (source === "owner") return lang === "ar" ? "صاحب المنشأة" : "Business owner";
  if (source === "admin") return lang === "ar" ? "فريق التحقق" : "MUTAWAFIR team";
  return lang === "ar" ? "بلاغات المجتمع" : "Community reports";
}

export function getPriceRangeLabel(level: 1 | 2 | 3, lang: Language): string {
  if (level === 1) return lang === "ar" ? "اقتصادي" : "$ Budget";
  if (level === 2) return lang === "ar" ? "متوسط" : "$$ Moderate";
  return lang === "ar" ? "مرتفع" : "$$$ Higher";
}

export function getGoogleMapsDirectionsUrl(lat: number, lng: number): string {
  return `https://www.openstreetmap.org/directions?to=${lat}%2C${lng}`;
}
