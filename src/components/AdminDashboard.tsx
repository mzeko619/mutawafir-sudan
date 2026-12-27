"use client";

import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  Shield,
  Trash2,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { formatRelativeTime } from "@/lib/trust";

export function AdminDashboard() {
  const {
    lang,
    businesses,
    reports,
    categories,
    cities,
    updateBusinessStatus,
    deleteBusiness,
    dismissSuspiciousReport,
    setActiveDashboard,
  } = useApp();

  const pendingBusinesses = businesses.filter((b) => b.listingStatus === "pending");
  const approvedBusinesses = businesses.filter((b) => b.listingStatus === "approved");
  const suspiciousReports = reports.filter((r) => r.suspicious);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-24 lg:pb-14 space-y-6 animate-fade-up">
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
          <Shield className="w-6 h-6 text-[#102A43]" />
          <span>{lang === "ar" ? "لوحة الإدارة والتحكم" : "Admin Dashboard"}</span>
        </h1>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white rounded-2xl border border-[#E1E6EC] p-4 shadow-soft">
          <div className="text-xs text-[#7B8FA3]">{lang === "ar" ? "المنشآت المعتمدة" : "Approved"}</div>
          <div className="text-2xl font-bold text-[#102A43] mt-1">{approvedBusinesses.length}</div>
        </div>
        <div className="bg-white rounded-2xl border border-[#F6DFAA] bg-[#FEF7E6]/50 p-4 shadow-soft">
          <div className="text-xs text-[#9C6A08]">{lang === "ar" ? "بانتظار الموافقة" : "Pending"}</div>
          <div className="text-2xl font-bold text-[#9C6A08] mt-1">{pendingBusinesses.length}</div>
        </div>
        <div className="bg-white rounded-2xl border border-[#F5CACA] bg-[#FDF0F0]/50 p-4 shadow-soft">
          <div className="text-xs text-[#B83232]">{lang === "ar" ? "بلاغات مشبوهة" : "Suspicious"}</div>
          <div className="text-2xl font-bold text-[#B83232] mt-1">{suspiciousReports.length}</div>
        </div>
        <div className="bg-white rounded-2xl border border-[#E1E6EC] p-4 shadow-soft">
          <div className="text-xs text-[#7B8FA3]">{lang === "ar" ? "المدن / الأقسام" : "Cities / Cats"}</div>
          <div className="text-2xl font-bold text-[#102A43] mt-1">
            {cities.length} / {categories.length}
          </div>
        </div>
      </div>

      {/* Pending Approvals */}
      <div className="bg-white rounded-3xl border border-[#E1E6EC] p-5 shadow-soft">
        <h2 className="text-base font-bold text-[#102A43] mb-3">
          {lang === "ar" ? "طلبات إضافة المنشآت الجديدة" : "Pending Business Approvals"}
        </h2>
        {pendingBusinesses.length > 0 ? (
          <div className="space-y-3">
            {pendingBusinesses.map((biz) => (
              <div
                key={biz.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#F4F6F8]"
              >
                <div>
                  <div className="text-sm font-bold text-[#102A43]">
                    {lang === "ar" ? biz.nameAr : biz.nameEn}
                  </div>
                  <div className="text-xs text-[#486581]">
                    {biz.subcategoryAr} · {biz.addressAr}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      updateBusinessStatus(biz.id, {
                        listingStatus: "approved",
                        isOfficialVerified: true,
                      })
                    }
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#159B72] text-white text-xs font-bold hover:bg-[#11805E]"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{lang === "ar" ? "موافقة وتوثيق" : "Approve & Verify"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteBusiness(biz.id)}
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#FDF0F0] text-[#B83232] text-xs font-bold hover:bg-[#FBE2E2]"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>{lang === "ar" ? "رفض" : "Reject"}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[#7B8FA3]">
            {lang === "ar" ? "لا توجد طلبات معلقة حالياً." : "No pending submissions."}
          </p>
        )}
      </div>

      {/* Suspicious Reports */}
      <div className="bg-white rounded-3xl border border-[#E1E6EC] p-5 shadow-soft">
        <h2 className="text-base font-bold text-[#102A43] mb-3 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-[#D64545]" />
          <span>{lang === "ar" ? "مراجعة البلاغات المشبوهة" : "Suspicious Availability Reports"}</span>
        </h2>
        {suspiciousReports.length > 0 ? (
          <div className="space-y-3">
            {suspiciousReports.map((rep) => (
              <div
                key={rep.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FDF0F0] border border-[#F5CACA]"
              >
                <div>
                  <div className="text-xs font-bold text-[#8E2424]">{rep.businessNameAr}</div>
                  <div className="text-[11px] text-[#B83232] mt-0.5">
                    {rep.reporterName} · {formatRelativeTime(rep.createdAt, lang)} — {rep.note}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => dismissSuspiciousReport(rep.id)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-[#F5CACA] text-[#8E2424] text-xs font-bold shrink-0"
                >
                  {lang === "ar" ? "تمت المراجعة" : "Mark Reviewed"}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[#7B8FA3]">
            {lang === "ar" ? "لا توجد بلاغات مشبوهة تحتاج مراجعة." : "No suspicious reports."}
          </p>
        )}
      </div>

      {/* All Listings Verification Table */}
      <div className="bg-white rounded-3xl border border-[#E1E6EC] p-5 shadow-soft">
        <h2 className="text-base font-bold text-[#102A43] mb-3 flex items-center gap-2">
          <Building2 className="w-4 h-4 text-[#246BCE]" />
          <span>{lang === "ar" ? "إدارة وتوثيق المنشآت" : "Manage & Verify Listings"}</span>
        </h2>
        <div className="divide-y divide-[#F4F6F8]">
          {approvedBusinesses.slice(0, 8).map((biz) => (
            <div
              key={biz.id}
              className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-[#102A43] truncate">
                    {lang === "ar" ? biz.nameAr : biz.nameEn}
                  </span>
                  {biz.isOfficialVerified && (
                    <BadgeCheck className="w-4 h-4 text-[#246BCE] shrink-0" />
                  )}
                </div>
                <div className="text-[11px] text-[#7B8FA3]">
                  {biz.subcategoryAr} · {biz.confirmationsCount}{" "}
                  {lang === "ar" ? "تأكيد" : "confirmations"}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    updateBusinessStatus(biz.id, {
                      isOfficialVerified: !biz.isOfficialVerified,
                    })
                  }
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border ${
                    biz.isOfficialVerified
                      ? "bg-[#EEF4FD] text-[#246BCE] border-[#C9DDFB]"
                      : "bg-white text-[#486581] border-[#E1E6EC]"
                  }`}
                >
                  {biz.isOfficialVerified
                    ? lang === "ar" ? "موثّق رسمياً" : "Verified"
                    : lang === "ar" ? "توثيق الآن" : "Verify"}
                </button>
                <button
                  type="button"
                  onClick={() => deleteBusiness(biz.id)}
                  aria-label="Delete listing"
                  className="p-2 rounded-xl text-[#D64545] hover:bg-[#FDF0F0]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
