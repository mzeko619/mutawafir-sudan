"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BusinessCard } from "./BusinessCard";
import { getCategoryIcon } from "@/lib/icons";
import { evaluateTrust } from "@/lib/trust";

const QUICK_SEARCHES_AR = [
  "أقرب صيدلية",
  "مستشفى فيه طوارئ",
  "محطة وقود شغالة",
  "دكتور أسنان في أم درمان",
  "مطعم يقدم وجبات سودانية",
  "صراف آلي قريب",
];

const QUICK_SEARCHES_EN = [
  "Pharmacy",
  "Emergency hospital",
  "Fuel station",
  "Dentist Omdurman",
  "Sudanese food",
  "ATM",
];

export function HomeView() {
  const {
    lang,
    categories,
    selectedCity,
    selectedNeighborhood,
    approvedBusinesses,
    updateFilters,
    setActiveTab,
    getDistanceForBusiness,
    setLocationModalOpen,
    setSuggestModalOpen,
  } = useApp();

  const [localQuery, setLocalQuery] = useState("");
  const DirArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const cityBusinesses = useMemo(() => {
    const inCity = approvedBusinesses.filter((b) => b.cityId === selectedCity.id);
    return (inCity.length > 0 ? inCity : approvedBusinesses).sort(
      (a, b) => getDistanceForBusiness(a) - getDistanceForBusiness(b)
    );
  }, [approvedBusinesses, selectedCity.id, getDistanceForBusiness]);

  const recentlyVerified = useMemo(
    () =>
      approvedBusinesses
        .filter((b) => evaluateTrust(b).effectiveStatus === "verified_available")
        .sort(
          (a, b) =>
            new Date(b.lastVerifiedAt).getTime() - new Date(a.lastVerifiedAt).getTime()
        )
        .slice(0, 3),
    [approvedBusinesses]
  );

  const featured = useMemo(
    () => approvedBusinesses.filter((b) => b.isFeatured).slice(0, 4),
    [approvedBusinesses]
  );

  const emergencyCount = useMemo(
    () => approvedBusinesses.filter((b) => b.isEmergency).length,
    [approvedBusinesses]
  );

  const handleSearch = (queryOverride?: string) => {
    const q = (queryOverride ?? localQuery).trim();
    updateFilters({
      query: q,
      categoryId: "all",
      emergencyOnly: false,
    });
    setActiveTab("explore");
  };

  const handleCategoryClick = (categoryId: string) => {
    updateFilters({
      query: "",
      categoryId,
      emergencyOnly: false,
    });
    setActiveTab("explore");
  };

  const handleEmergencyClick = () => {
    updateFilters({
      query: "",
      categoryId: "all",
      emergencyOnly: true,
    });
    setActiveTab("explore");
  };

  const locationDisplay = selectedNeighborhood
    ? `${lang === "ar" ? selectedCity.nameAr : selectedCity.nameEn} · ${
        lang === "ar" ? selectedNeighborhood.nameAr : selectedNeighborhood.nameEn
      }`
    : lang === "ar"
      ? selectedCity.nameAr
      : selectedCity.nameEn;

  const chips = lang === "ar" ? QUICK_SEARCHES_AR : QUICK_SEARCHES_EN;

  return (
    <div className="pb-24 lg:pb-14 animate-fade-up">
      {/* Hero Discovery Band */}
      <section className="relative bg-white border-b border-[#E1E6EC]/80 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            background:
              "radial-gradient(circle at 18% 12%, rgba(36,107,206,0.08), transparent 46%), radial-gradient(circle at 86% 24%, rgba(21,155,114,0.08), transparent 42%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-9 sm:pt-12 sm:pb-12">
          <div className="max-w-2xl">
            <button
              type="button"
              onClick={() => setLocationModalOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#246BCE] bg-[#EEF4FD] px-3 py-1.5 rounded-full hover:bg-[#DCE9FB] transition-colors mb-4"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{locationDisplay}</span>
            </button>

            <h1 className="text-[28px] sm:text-[40px] font-bold text-[#102A43] leading-[1.2] tracking-tight">
              {lang === "ar"
                ? "اعرف المتوفر قبل ما تتحرك."
                : "Know what's available before you go."}
            </h1>

            <p className="text-sm sm:text-base text-[#486581] mt-3 leading-relaxed max-w-xl">
              {lang === "ar"
                ? "دليلك الذكي للوقود، المستشفيات، الصيدليات، المطاعم والخدمات الأساسية في السودان — مع نظام تحقق حي وموثوق من التوفر."
                : "Smart local discovery for fuel, healthcare, restaurants, banks, and essential services across Sudan with live community verification."}
            </p>
          </div>

          {/* Prominent Search Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
            className="mt-6 max-w-3xl"
          >
            <div className="flex items-center gap-2 bg-white border border-[#D9E2EC] focus-within:border-[#246BCE] focus-within:ring-4 focus-within:ring-[#246BCE]/10 rounded-2xl p-2 shadow-card transition-all">
              <Search className="w-5 h-5 text-[#7B8FA3] ms-2 shrink-0" />
              <input
                type="text"
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder={
                  lang === "ar"
                    ? "بتفتش عن شنو؟ (مثال: أقرب صيدلية، محطة وقود...)"
                    : "What are you looking for? (e.g. pharmacy, fuel, ATM...)"
                }
                className="flex-1 bg-transparent text-sm sm:text-[15px] text-[#102A43] placeholder:text-[#7B8FA3] outline-none py-2 px-1 min-w-0"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#102A43] hover:bg-[#1B3B5A] text-white text-sm font-semibold transition-colors shrink-0"
              >
                {lang === "ar" ? "بحث" : "Search"}
              </button>
            </div>
          </form>

          {/* Smart Suggestion Chips */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2 max-w-4xl">
            <span className="text-[11px] font-medium text-[#7B8FA3] shrink-0">
              {lang === "ar" ? "بحث سريع:" : "Try:"}
            </span>
            {chips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleSearch(chip)}
                className="shrink-0 px-3 py-1.5 rounded-full bg-[#F4F6F8] hover:bg-[#EEF4FD] hover:text-[#246BCE] text-xs font-medium text-[#486581] transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Key Actions Row: Emergency Shortcut + Map + Trust Note */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl">
            <button
              type="button"
              onClick={handleEmergencyClick}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FDF0F0] hover:bg-[#FBE4E4] border border-[#F5CACA] text-start transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#D64545] text-white flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#8E2424]">
                  {lang === "ar" ? "خدمات الطوارئ" : "Emergency Services"}
                </div>
                <div className="text-[11px] text-[#B83232] mt-0.5">
                  {lang === "ar"
                    ? `${emergencyCount} مستشفى وصيدلية طوارئ`
                    : `${emergencyCount} urgent care listings`}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("map")}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#EEF4FD] hover:bg-[#E1ECFC] border border-[#C9DDFB] text-start transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#246BCE] text-white flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#102A43]">
                  {lang === "ar" ? "الخريطة الحية" : "Open Live Map"}
                </div>
                <div className="text-[11px] text-[#246BCE] mt-0.5">
                  {lang === "ar" ? "استكشف القريب منك" : "Browse nearby pins"}
                </div>
              </div>
            </button>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#E6F7F1] border border-[#BCEAD8] text-start">
              <div className="w-10 h-10 rounded-xl bg-[#159B72] text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#0F7656]">
                  {lang === "ar" ? "نظام الثقة الحي" : "Live Trust System"}
                </div>
                <div className="text-[11px] text-[#159B72] mt-0.5">
                  {lang === "ar"
                    ? `${recentlyVerified.length}+ مواقع مؤكدة حديثاً`
                    : `${recentlyVerified.length}+ recently verified`}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10 pt-8">
        {/* Service Categories Grid (All 9) */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#102A43]">
                {lang === "ar" ? "أقسام الخدمات" : "Service Categories"}
              </h2>
              <p className="text-xs text-[#7B8FA3] mt-0.5">
                {lang === "ar"
                  ? "كل الخدمات الأساسية في السودان في مكان واحد"
                  : "All essential services organized in one place"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                updateFilters({ categoryId: "all", query: "" });
                setActiveTab("explore");
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#246BCE] hover:underline"
            >
              <span>{lang === "ar" ? "عرض الكل" : "View all"}</span>
              <DirArrow className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5 sm:gap-3">
            {categories.map((cat) => {
              const Icon = getCategoryIcon(cat.icon);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  className="group bg-white rounded-2xl p-3 sm:p-3.5 border border-[#E1E6EC]/80 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all flex flex-col items-center text-center gap-2 cursor-pointer"
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105"
                    style={{ backgroundColor: cat.bgSoft, color: cat.color }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold text-[#102A43] leading-snug line-clamp-2">
                    {lang === "ar" ? cat.nameAr : cat.nameEn}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Recently Verified Locations */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#E6F7F1] text-[#159B72] flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#102A43]">
                  {lang === "ar" ? "تم تأكيد توفرها حديثاً" : "Recently Verified"}
                </h2>
                <p className="text-xs text-[#7B8FA3]">
                  {lang === "ar"
                    ? "مواقع تم التحقق منها خلال الساعات الماضية"
                    : "Confirmed open and available within recent hours"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                updateFilters({ verifiedOnly: true, categoryId: "all", query: "" });
                setActiveTab("explore");
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#159B72] hover:underline"
            >
              <span>{lang === "ar" ? "المؤكدة فقط" : "Verified only"}</span>
              <DirArrow className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentlyVerified.map((biz) => (
              <BusinessCard key={biz.id} business={biz} />
            ))}
          </div>
        </section>

        {/* Nearby Places */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#EEF4FD] text-[#246BCE] flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#102A43]">
                  {lang === "ar"
                    ? `أماكن قريبة في ${selectedCity.nameAr}`
                    : `Nearby in ${selectedCity.nameEn}`}
                </h2>
                <p className="text-xs text-[#7B8FA3]">
                  {lang === "ar"
                    ? "مرتبة حسب الأقرب لموقعك وحالة التوفر"
                    : "Sorted by distance and live verification status"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("map")}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#246BCE] hover:underline"
            >
              <span>{lang === "ar" ? "على الخريطة" : "See on map"}</span>
              <DirArrow className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cityBusinesses.slice(0, 6).map((biz) => (
              <BusinessCard key={biz.id} business={biz} />
            ))}
          </div>
        </section>

        {/* Featured Establishments */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl bg-[#FEF7E6] text-[#9C6A08] flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#102A43]">
                {lang === "ar" ? "منشآت مميزة وموثقة" : "Featured Establishments"}
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {featured.map((biz) => (
              <BusinessCard key={biz.id} business={biz} variant="compact" />
            ))}
          </div>
        </section>

        {/* Community Contribution Banner */}
        <section className="rounded-3xl bg-[#102A43] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-card">
          <div className="max-w-xl">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#F2B544] mb-2">
              {lang === "ar" ? "ساهم في خدمة مدينتك" : "Community-Powered Sudan"}
            </span>
            <h3 className="text-lg sm:text-2xl font-bold leading-snug">
              {lang === "ar"
                ? "هل تعرف خدمة متوفرة غير موجودة على مُتَوَفِّر؟"
                : "Know a local service that isn't listed yet?"}
            </h3>
            <p className="text-xs sm:text-sm text-white/75 mt-2">
              {lang === "ar"
                ? "أضف المنشأة أو حدّث حالة التوفر لمساعدة الآلاف في توفير الوقت والجهد."
                : "Suggest a listing or report live availability to help others save time and travel."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSuggestModalOpen(true)}
            className="shrink-0 px-5 py-3 rounded-2xl bg-[#246BCE] hover:bg-[#1D58AB] text-white text-sm font-semibold transition-colors shadow-sm"
          >
            {lang === "ar" ? "+ اقترح منشأة جديدة" : "+ Suggest a business"}
          </button>
        </section>

        {/* Transparent Demo Data Notice */}
        <p className="text-center text-[11px] text-[#7B8FA3] leading-relaxed">
          {lang === "ar"
            ? "ملاحظة: جميع المنشآت، أرقام الهواتف، وحالات التوفر المعروضة حالياً هي بيانات تجريبية توضيحية (Demo Data) لغرض استعراض المنصة، ويمكن ربطها مباشرة بقاعدة بيانات Supabase الحية."
            : "Note: All businesses, phone numbers, and availability reports currently shown are clearly labeled demonstration data ready to connect to a live Supabase backend."}
        </p>
      </div>
    </div>
  );
}
