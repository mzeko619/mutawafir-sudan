"use client";

import { useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Star,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TrustBadge } from "./TrustBadge";
import {
  evaluateTrust,
  formatRelativeTime,
  getGoogleMapsDirectionsUrl,
  getPriceRangeLabel,
  getVerificationSourceLabel,
} from "@/lib/trust";
import type { ReportType } from "@/types";

export function BusinessProfileModal() {
  const {
    lang,
    businesses,
    categories,
    selectedBusinessId,
    closeBusiness,
    favoriteIds,
    toggleFavorite,
    reviews,
    submitReview,
    submitAvailabilityReport,
    getDistanceForBusiness,
    lowDataMode,
  } = useApp();

  const [showReportForm, setShowReportForm] = useState(false);
  const [selectedReportType, setSelectedReportType] = useState<ReportType>("available");
  const [reportNote, setReportNote] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const business = businesses.find((b) => b.id === selectedBusinessId);
  if (!business) return null;

  const isFav = favoriteIds.includes(business.id);
  const category = categories.find((c) => c.id === business.categoryId);
  const trust = evaluateTrust(business);
  const distanceKm = getDistanceForBusiness(business);
  const bizReviews = reviews.filter((r) => r.businessId === business.id);
  const name = lang === "ar" ? business.nameAr : business.nameEn;
  const sub = lang === "ar" ? business.subcategoryAr : business.subcategoryEn;
  const address = lang === "ar" ? business.addressAr : business.addressEn;
  const desc = lang === "ar" ? business.descriptionAr : business.descriptionEn;
  const hours = lang === "ar" ? business.workingHoursAr : business.workingHoursEn;
  const dirUrl = getGoogleMapsDirectionsUrl(business.lat, business.lng);
  const waUrl = `https://wa.me/${business.whatsapp.replace(/[^0-9]/g, "")}`;

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitAvailabilityReport(business.id, selectedReportType, reportNote);
    setReportNote("");
    setShowReportForm(false);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    submitReview(business.id, reviewRating, reviewComment);
    setReviewComment("");
    setReviewRating(5);
  };

  const reportOptions: { id: ReportType; ar: string; en: string; icon: typeof CheckCircle2; color: string }[] = [
    { id: "available", ar: "متوفر الآن", en: "Available now", icon: CheckCircle2, color: "text-[#159B72] bg-[#E6F7F1] border-[#BCEAD8]" },
    { id: "unavailable", ar: "غير متوفر", en: "Unavailable", icon: AlertCircle, color: "text-[#D64545] bg-[#FDF0F0] border-[#F5CACA]" },
    { id: "temp_closed", ar: "مغلق مؤقتاً", en: "Temporarily closed", icon: XCircle, color: "text-[#486581] bg-[#EEF2F6] border-[#D9E2EC]" },
    { id: "wrong_info", ar: "معلومات غير صحيحة", en: "Incorrect info", icon: AlertTriangle, color: "text-[#9C6A08] bg-[#FEF7E6] border-[#F6DFAA]" },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#102A43]/45 backdrop-blur-[2px]"
      onClick={closeBusiness}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={name}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-2xl max-h-[92dvh] bg-white rounded-t-[28px] sm:rounded-[28px] overflow-hidden shadow-float flex flex-col animate-sheet"
      >
        {/* Top Image Header */}
        <div className="relative h-52 sm:h-60 bg-[#E9EEF3] shrink-0">
          {!lowDataMode ? (
            <img
              src={business.photos[0] || "/images/fuel.jpg"}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-[#102A43] flex items-center justify-center text-white/70 text-xs">
              {lang === "ar" ? "وضع توفير البيانات مفعّل" : "Low-data mode"}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/70 via-transparent to-[#102A43]/25" />

          <div className="absolute top-4 inset-x-4 flex items-center justify-between">
            <button
              type="button"
              onClick={closeBusiness}
              aria-label="Close"
              className="w-9 h-9 rounded-full bg-white/95 backdrop-blur text-[#102A43] flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => toggleFavorite(business.id)}
              aria-label="Favorite"
              className="w-9 h-9 rounded-full bg-white/95 backdrop-blur text-[#102A43] flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
            >
              <Heart className={`w-4 h-4 ${isFav ? "fill-[#D64545] text-[#D64545]" : ""}`} />
            </button>
          </div>

          <div className="absolute bottom-4 inset-x-5 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur text-[11px] font-medium">
                {lang === "ar" ? category?.nameAr : category?.nameEn}
              </span>
              {business.isDemoData && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#F2B544] text-[#102A43] text-[10px] font-bold">
                  {lang === "ar" ? "بيانات تجريبية" : "DEMO DATA"}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-bold leading-snug">{name}</h2>
              {business.isOfficialVerified && (
                <BadgeCheck className="w-5 h-5 text-[#66B2FF] shrink-0" />
              )}
            </div>
            <p className="text-xs text-white/85 mt-0.5">
              {sub} · {distanceKm} {lang === "ar" ? "كم" : "km"}
            </p>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 space-y-5 flex-1">
          {/* Quick Action Buttons */}
          <div className="grid grid-cols-3 gap-2.5">
            <a
              href={`tel:${business.phone.replace(/\s+/g, "")}`}
              className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-2xl bg-[#F4F6F8] hover:bg-[#E9EEF3] text-[#102A43] text-xs font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-[#246BCE]" />
              <span>{lang === "ar" ? "اتصال" : "Call"}</span>
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-2xl bg-[#E6F7F1] hover:bg-[#D5F2E8] text-[#0F7656] text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{lang === "ar" ? "واتساب" : "WhatsApp"}</span>
            </a>
            <a
              href={dirUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-2xl bg-[#EEF4FD] hover:bg-[#DCE9FB] text-[#1D58AB] text-xs font-semibold transition-colors"
            >
              <Navigation className="w-4 h-4" />
              <span>{lang === "ar" ? "الاتجاهات" : "Directions"}</span>
            </a>
          </div>

          {/* LIVE AVAILABILITY & TRUST CARD */}
          <div className="rounded-2xl bg-[#F4F6F8] border border-[#E1E6EC] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#159B72]" />
                <span className="text-xs font-bold text-[#102A43]">
                  {lang === "ar" ? "حالة التوفر والموثوقية" : "Live Availability & Trust"}
                </span>
              </div>
              <TrustBadge business={business} lang={lang} />
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white rounded-xl p-2.5 border border-[#E1E6EC]/70">
                <div className="text-[10px] text-[#7B8FA3]">
                  {lang === "ar" ? "آخر تحديث" : "Last update"}
                </div>
                <div className="text-xs font-bold text-[#102A43] mt-0.5">
                  {formatRelativeTime(business.lastVerifiedAt, lang)}
                </div>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-[#E1E6EC]/70">
                <div className="text-[10px] text-[#7B8FA3]">
                  {lang === "ar" ? "التأكيدات" : "Confirmations"}
                </div>
                <div className="text-xs font-bold text-[#102A43] mt-0.5 inline-flex items-center gap-1">
                  <Users className="w-3 h-3 text-[#246BCE]" />
                  {business.confirmationsCount}
                </div>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-[#E1E6EC]/70">
                <div className="text-[10px] text-[#7B8FA3]">
                  {lang === "ar" ? "المصدر" : "Source"}
                </div>
                <div className="text-[11px] font-bold text-[#102A43] mt-0.5 truncate">
                  {getVerificationSourceLabel(business.verificationSource, lang)}
                </div>
              </div>
            </div>

            {trust.isStale && (
              <div className="text-[11px] text-[#9C6A08] bg-[#FEF7E6] border border-[#F6DFAA] rounded-xl px-3 py-2 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {lang === "ar"
                    ? "هذا التقرير قديم (أكثر من 12 ساعة) وتم تحويله تلقائياً إلى غير مؤكد. ساعد الآخرين بتحديث الحالة!"
                    : "This report is older than 12 hours and was automatically marked as unconfirmed."}
                </span>
              </div>
            )}

            {business.categoryId === "health" && (
              <div className="text-[11px] text-[#0F7656] bg-[#E6F7F1] border border-[#BCEAD8] rounded-xl px-3 py-2">
                {lang === "ar"
                  ? "تنبيه طبي: لا يضمن مُتَوَفِّر توفر دواء أو علاج محدد بدون تأكيد مباشر وموثوق من المنشأة."
                  : "Medical notice: Never assume a specific medicine or treatment is in stock without direct confirmation."}
              </div>
            )}

            {/* Prominent Confirm Availability Button */}
            {!showReportForm ? (
              <button
                type="button"
                onClick={() => setShowReportForm(true)}
                className="w-full py-3 rounded-xl bg-[#159B72] hover:bg-[#11805E] text-white text-sm font-bold shadow-sm transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{lang === "ar" ? "تأكيد توفر الخدمة" : "Confirm Availability"}</span>
              </button>
            ) : (
              <form onSubmit={handleReportSubmit} className="bg-white rounded-xl p-3.5 border border-[#D9E2EC] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#102A43]">
                    {lang === "ar" ? "اختر الحالة الحالية:" : "Select current status:"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowReportForm(false)}
                    className="text-xs text-[#7B8FA3] hover:text-[#102A43]"
                  >
                    {lang === "ar" ? "إلغاء" : "Cancel"}
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {reportOptions.map((opt) => {
                    const Icon = opt.icon;
                    const active = selectedReportType === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedReportType(opt.id)}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                          active
                            ? `${opt.color} ring-2 ring-[#246BCE]/25`
                            : "bg-[#F4F6F8] text-[#486581] border-transparent"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{lang === "ar" ? opt.ar : opt.en}</span>
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={reportNote}
                  onChange={(e) => setReportNote(e.target.value)}
                  placeholder={
                    lang === "ar"
                      ? "ملاحظة اختيارية (مثال: الصف قصير، الجازولين متوفر...)"
                      : "Optional note (e.g., short queue, diesel available...)"
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#D9E2EC] text-xs outline-none focus:border-[#246BCE]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#102A43] hover:bg-[#1B3B5A] text-white text-xs font-bold transition-colors"
                >
                  {lang === "ar" ? "إرسال التحديث" : "Submit Report"}
                </button>
              </form>
            )}
          </div>

          {/* Info & Description */}
          <div className="space-y-3">
            <p className="text-sm text-[#486581] leading-relaxed">{desc}</p>
            <div className="space-y-2 text-xs text-[#102A43]">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#246BCE] shrink-0" />
                <span>{address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#246BCE] shrink-0" />
                <span>{hours}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#246BCE] shrink-0" />
                <span dir="ltr">{business.phone}</span>
              </div>
              <div className="text-[#486581]">
                {lang === "ar" ? "مستوى الأسعار: " : "Price level: "}
                <strong className="text-[#102A43]">{getPriceRangeLabel(business.priceLevel, lang)}</strong>
              </div>
            </div>
          </div>

          {/* Available Services */}
          <div>
            <h3 className="text-sm font-bold text-[#102A43] mb-2.5">
              {lang === "ar" ? "الخدمات المتوفرة" : "Available Services"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {business.services.map((srv, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[#F4F6F8] text-xs"
                >
                  <span className="font-medium text-[#102A43]">
                    {lang === "ar" ? srv.nameAr : srv.nameEn}
                  </span>
                  {srv.requiresConfirmation ? (
                    <span className="text-[10px] font-semibold text-[#9C6A08] bg-[#FEF7E6] px-2 py-0.5 rounded-full">
                      {lang === "ar" ? "يتطلب تأكيد" : "Confirm first"}
                    </span>
                  ) : srv.available === false ? (
                    <span className="text-[10px] font-semibold text-[#B83232] bg-[#FDF0F0] px-2 py-0.5 rounded-full">
                      {lang === "ar" ? "غير متوفر" : "Out"}
                    </span>
                  ) : (
                    <span className="text-[10px] font-semibold text-[#0F7656] bg-[#E6F7F1] px-2 py-0.5 rounded-full">
                      {lang === "ar" ? "متوفر" : "Available"}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Customer Reviews */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-[#102A43]">
                {lang === "ar" ? `تقييمات الزوار (${bizReviews.length})` : `Reviews (${bizReviews.length})`}
              </h3>
              {business.ratingAvg > 0 && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#102A43]">
                  <Star className="w-4 h-4 fill-[#F2B544] text-[#F2B544]" />
                  {business.ratingAvg.toFixed(1)}
                </span>
              )}
            </div>

            <form onSubmit={handleReviewSubmit} className="mb-4 bg-[#F4F6F8] p-3.5 rounded-2xl space-y-2.5">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    className="p-0.5"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= reviewRating
                          ? "fill-[#F2B544] text-[#F2B544]"
                          : "text-[#BCCCDC]"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder={lang === "ar" ? "شارك تجربتك لمساعدة الآخرين..." : "Share your experience..."}
                  className="flex-1 bg-white border border-[#D9E2EC] rounded-xl px-3 py-2 text-xs outline-none focus:border-[#246BCE]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#102A43] text-white text-xs font-semibold hover:bg-[#1B3B5A] shrink-0"
                >
                  {lang === "ar" ? "نشر" : "Post"}
                </button>
              </div>
            </form>

            <div className="space-y-3">
              {bizReviews.map((rev) => (
                <div key={rev.id} className="border border-[#E1E6EC] rounded-2xl p-3.5">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-[#102A43]">{rev.authorName}</span>
                    <div className="flex items-center gap-1 text-[11px] text-[#7B8FA3]">
                      <Star className="w-3.5 h-3.5 fill-[#F2B544] text-[#F2B544]" />
                      <span>{rev.rating}</span>
                      <span>· {formatRelativeTime(rev.createdAt, lang)}</span>
                    </div>
                  </div>
                  <p className="text-xs text-[#486581] leading-relaxed">{rev.comment}</p>
                  {rev.ownerReply && (
                    <div className="mt-2.5 p-2.5 rounded-xl bg-[#EEF4FD] text-[11px] text-[#102A43]">
                      <span className="font-bold text-[#246BCE]">
                        {lang === "ar" ? "رد المنشأة: " : "Owner reply: "}
                      </span>
                      {rev.ownerReply}
                    </div>
                  )}
                </div>
              ))}
              {bizReviews.length === 0 && (
                <p className="text-xs text-[#7B8FA3] text-center py-4">
                  {lang === "ar" ? "لا توجد تقييمات بعد — كن أول من يشارك رأيه." : "No reviews yet."}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
