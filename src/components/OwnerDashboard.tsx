"use client";

import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Eye,
  MessageSquare,
  Plus,
  Star,
  Store,
  Users,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TrustBadge } from "./TrustBadge";

export function OwnerDashboard() {
  const {
    lang,
    businesses,
    reviews,
    updateBusinessStatus,
    replyToReview,
    setActiveDashboard,
    setSuggestModalOpen,
  } = useApp();

  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  // Show owner-managed demo establishments
  const myBusinesses = businesses.filter(
    (b) => b.ownerId === "user-owner-1" || b.id === "biz-fuel-1" || b.id === "biz-food-1"
  );

  const totalViews = myBusinesses.reduce((sum, b) => sum + b.viewsCount, 0);
  const totalConfirmations = myBusinesses.reduce((sum, b) => sum + b.confirmationsCount, 0);
  const avgRating =
    myBusinesses.length > 0
      ? (myBusinesses.reduce((sum, b) => sum + b.ratingAvg, 0) / myBusinesses.length).toFixed(1)
      : "0.0";

  const myReviews = reviews.filter((r) => myBusinesses.some((b) => b.id === r.businessId));

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-24 lg:pb-14 space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => setActiveDashboard("none")}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#246BCE] hover:underline mb-1"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>{lang === "ar" ? "العودة لحسابي" : "Back to Account"}</span>
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-[#102A43] flex items-center gap-2">
            <Store className="w-6 h-6 text-[#246BCE]" />
            <span>{lang === "ar" ? "لوحة صاحب المنشأة" : "Business Owner Dashboard"}</span>
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setSuggestModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#102A43] text-white text-xs font-semibold hover:bg-[#1B3B5A]"
        >
          <Plus className="w-4 h-4" />
          <span>{lang === "ar" ? "تسجيل منشأة جديدة" : "Register business"}</span>
        </button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl border border-[#E1E6EC] p-4 shadow-soft">
          <div className="flex items-center gap-1.5 text-xs text-[#7B8FA3]">
            <Eye className="w-4 h-4 text-[#246BCE]" />
            <span>{lang === "ar" ? "المشاهدات" : "Profile Views"}</span>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-[#102A43] mt-1">{totalViews}</div>
        </div>
        <div className="bg-white rounded-2xl border border-[#E1E6EC] p-4 shadow-soft">
          <div className="flex items-center gap-1.5 text-xs text-[#7B8FA3]">
            <Users className="w-4 h-4 text-[#159B72]" />
            <span>{lang === "ar" ? "التأكيدات" : "Confirmations"}</span>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-[#102A43] mt-1">{totalConfirmations}</div>
        </div>
        <div className="bg-white rounded-2xl border border-[#E1E6EC] p-4 shadow-soft">
          <div className="flex items-center gap-1.5 text-xs text-[#7B8FA3]">
            <Star className="w-4 h-4 text-[#F2B544]" />
            <span>{lang === "ar" ? "التقييم" : "Avg. Rating"}</span>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-[#102A43] mt-1">{avgRating}</div>
        </div>
      </div>

      {/* Managed Businesses */}
      <div className="space-y-3">
        <h2 className="text-base font-bold text-[#102A43]">
          {lang === "ar" ? "منشآتي" : "My Establishments"}
        </h2>
        {myBusinesses.map((biz) => (
          <div
            key={biz.id}
            className="bg-white rounded-3xl border border-[#E1E6EC] p-5 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-[#102A43]">
                  {lang === "ar" ? biz.nameAr : biz.nameEn}
                </h3>
                {biz.isOfficialVerified && (
                  <BadgeCheck className="w-4 h-4 text-[#246BCE]" />
                )}
              </div>
              <p className="text-xs text-[#486581]">
                {lang === "ar" ? biz.workingHoursAr : biz.workingHoursEn}
              </p>
              <TrustBadge business={biz} lang={lang} showTime />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  updateBusinessStatus(biz.id, {
                    availabilityStatus: "verified_available",
                    isOpenNow: true,
                    lastVerifiedAt: new Date().toISOString(),
                    verificationSource: "owner",
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E6F7F1] text-[#0F7656] text-xs font-bold hover:bg-[#D4F0E5]"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{lang === "ar" ? "تأكيد متوفر الآن" : "Mark Available"}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  updateBusinessStatus(biz.id, {
                    availabilityStatus: "temp_unavailable",
                    lastVerifiedAt: new Date().toISOString(),
                    verificationSource: "owner",
                  })
                }
                className="px-3.5 py-2 rounded-xl bg-[#FDF0F0] text-[#B83232] text-xs font-bold hover:bg-[#FBE2E2]"
              >
                {lang === "ar" ? "غير متوفر مؤقتاً" : "Temp. Out"}
              </button>
              <button
                type="button"
                onClick={() =>
                  updateBusinessStatus(biz.id, {
                    availabilityStatus: "closed",
                    isOpenNow: false,
                    lastVerifiedAt: new Date().toISOString(),
                    verificationSource: "owner",
                  })
                }
                className="px-3.5 py-2 rounded-xl bg-[#F4F6F8] text-[#486581] text-xs font-bold hover:bg-[#E9EEF3]"
              >
                {lang === "ar" ? "إغلاق" : "Close"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Customer Reviews Reply Panel */}
      <div className="space-y-3">
        <h2 className="text-base font-bold text-[#102A43] flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[#246BCE]" />
          <span>{lang === "ar" ? "الرد على تقييمات الزوار" : "Respond to Reviews"}</span>
        </h2>
        <div className="space-y-3">
          {myReviews.map((rev) => (
            <div key={rev.id} className="bg-white rounded-2xl border border-[#E1E6EC] p-4 shadow-soft">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-[#102A43]">{rev.authorName}</span>
                <span className="inline-flex items-center gap-1 text-xs text-[#102A43]">
                  <Star className="w-3.5 h-3.5 fill-[#F2B544] text-[#F2B544]" />
                  {rev.rating}
                </span>
              </div>
              <p className="text-xs text-[#486581] mb-3">{rev.comment}</p>
              {rev.ownerReply ? (
                <div className="p-2.5 rounded-xl bg-[#EEF4FD] text-xs text-[#102A43]">
                  <span className="font-bold text-[#246BCE]">
                    {lang === "ar" ? "ردك: " : "Your reply: "}
                  </span>
                  {rev.ownerReply}
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    value={replyDrafts[rev.id] || ""}
                    onChange={(e) =>
                      setReplyDrafts((d) => ({ ...d, [rev.id]: e.target.value }))
                    }
                    placeholder={lang === "ar" ? "اكتب رداً رسمياً..." : "Write an owner reply..."}
                    className="flex-1 px-3 py-2 rounded-xl border border-[#D9E2EC] text-xs outline-none focus:border-[#246BCE]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      replyToReview(rev.id, replyDrafts[rev.id] || "");
                      setReplyDrafts((d) => ({ ...d, [rev.id]: "" }));
                    }}
                    className="px-4 py-2 rounded-xl bg-[#102A43] text-white text-xs font-semibold"
                  >
                    {lang === "ar" ? "إرسال" : "Reply"}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
