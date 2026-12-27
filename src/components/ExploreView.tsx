"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BusinessCard } from "./BusinessCard";
import { getCategoryIcon } from "@/lib/icons";

export function ExploreView() {
  const {
    lang,
    categories,
    filters,
    updateFilters,
    resetFilters,
    filteredBusinesses,
    selectedCity,
  } = useApp();

  const [showFilters, setShowFilters] = useState(false);

  const activeCategory = categories.find((c) => c.id === filters.categoryId);
  const activeFilterCount =
    (filters.openNowOnly ? 1 : 0) +
    (filters.verifiedOnly ? 1 : 0) +
    (filters.emergencyOnly ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.maxDistanceKm !== null ? 1 : 0) +
    (filters.priceLevel !== null ? 1 : 0);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-24 lg:pb-14 animate-fade-up">
      {/* Header & Smart Search */}
      <div className="mb-5">
        <h1 className="text-xl sm:text-2xl font-bold text-[#102A43]">
          {lang === "ar"
            ? `استكشف الخدمات في ${selectedCity.nameAr}`
            : `Explore Services in ${selectedCity.nameEn}`}
        </h1>
        <p className="text-xs sm:text-sm text-[#486581] mt-1">
          {lang === "ar"
            ? "ابحث بالاسم، الخدمة، الحي، أو المنتج مع فلاتر ذكية للتوفر والمسافة"
            : "Search by service, business name, neighborhood, or product with smart filters"}
        </p>

        <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
          <div className="flex-1 flex items-center gap-2 bg-white border border-[#D9E2EC] focus-within:border-[#246BCE] focus-within:ring-4 focus-within:ring-[#246BCE]/10 rounded-2xl px-3.5 py-2.5 shadow-soft transition-all">
            <Search className="w-4 h-4 text-[#7B8FA3] shrink-0" />
            <input
              type="text"
              value={filters.query}
              onChange={(e) => updateFilters({ query: e.target.value })}
              placeholder={
                lang === "ar"
                  ? "بتفتش عن شنو؟ صيدلية، وقود، دكتور أسنان، صراف آلي..."
                  : "Search pharmacies, fuel, dentists, ATMs..."
              }
              className="flex-1 bg-transparent text-sm text-[#102A43] placeholder:text-[#7B8FA3] outline-none min-w-0"
            />
            {filters.query && (
              <button
                type="button"
                onClick={() => updateFilters({ query: "" })}
                className="p-1 text-[#7B8FA3] hover:text-[#102A43]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((s) => !s)}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl border text-sm font-semibold transition-colors shrink-0 ${
              showFilters || activeFilterCount > 0
                ? "bg-[#102A43] text-white border-[#102A43]"
                : "bg-white text-[#102A43] border-[#D9E2EC] hover:bg-[#F4F6F8]"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{lang === "ar" ? "فلاتر" : "Filters"}</span>
            {activeFilterCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-[#246BCE] text-white text-[11px] flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Category Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3">
        <button
          type="button"
          onClick={() => updateFilters({ categoryId: "all" })}
          className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
            filters.categoryId === "all"
              ? "bg-[#102A43] text-white border-[#102A43]"
              : "bg-white text-[#486581] border-[#E1E6EC] hover:border-[#246BCE]"
          }`}
        >
          {lang === "ar" ? "كل الأقسام" : "All categories"}
        </button>
        {categories.map((cat) => {
          const Icon = getCategoryIcon(cat.icon);
          const active = filters.categoryId === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => updateFilters({ categoryId: active ? "all" : cat.id })}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                active
                  ? "bg-[#246BCE] text-white border-[#246BCE]"
                  : "bg-white text-[#102A43] border-[#E1E6EC] hover:border-[#246BCE]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" style={{ color: active ? "#FFFFFF" : cat.color }} />
              <span>{lang === "ar" ? cat.nameAr : cat.nameEn}</span>
            </button>
          );
        })}
      </div>

      {/* Subcategories when a specific category is selected */}
      {activeCategory && (
        <div className="flex flex-wrap items-center gap-1.5 mb-4">
          {activeCategory.subcategories.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => updateFilters({ query: lang === "ar" ? sub.nameAr : sub.nameEn })}
              className="px-2.5 py-1 rounded-lg bg-[#EEF4FD] text-[#246BCE] text-[11px] font-medium hover:bg-[#DCE9FB] transition-colors"
            >
              {lang === "ar" ? sub.nameAr : sub.nameEn}
            </button>
          ))}
        </div>
      )}

      {/* Quick toggle pills */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <button
          type="button"
          onClick={() => updateFilters({ verifiedOnly: !filters.verifiedOnly })}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
            filters.verifiedOnly
              ? "bg-[#E6F7F1] text-[#0F7656] border-[#159B72]"
              : "bg-white text-[#486581] border-[#E1E6EC]"
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{lang === "ar" ? "متوفر ومؤكد" : "Verified available"}</span>
        </button>

        <button
          type="button"
          onClick={() => updateFilters({ openNowOnly: !filters.openNowOnly })}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
            filters.openNowOnly
              ? "bg-[#EEF4FD] text-[#1D58AB] border-[#246BCE]"
              : "bg-white text-[#486581] border-[#E1E6EC]"
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>{lang === "ar" ? "مفتوح الآن" : "Open now"}</span>
        </button>

        <button
          type="button"
          onClick={() => updateFilters({ emergencyOnly: !filters.emergencyOnly })}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
            filters.emergencyOnly
              ? "bg-[#FDF0F0] text-[#B83232] border-[#D64545]"
              : "bg-white text-[#486581] border-[#E1E6EC]"
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>{lang === "ar" ? "طوارئ" : "Emergency"}</span>
        </button>

        {(activeFilterCount > 0 || filters.query || filters.categoryId !== "all") && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium text-[#7B8FA3] hover:text-[#102A43]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === "ar" ? "مسح الفلاتر" : "Reset"}</span>
          </button>
        )}
      </div>

      {/* Expanded Advanced Filter Panel */}
      {showFilters && (
        <div className="bg-white rounded-3xl border border-[#E1E6EC] p-5 mb-6 shadow-soft grid grid-cols-1 sm:grid-cols-3 gap-5 animate-sheet">
          <div>
            <label className="text-xs font-semibold text-[#102A43] block mb-2">
              {lang === "ar" ? "المسافة القصوى" : "Max Distance"}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {[null, 2, 5, 10, 25].map((km) => (
                <button
                  key={String(km)}
                  type="button"
                  onClick={() => updateFilters({ maxDistanceKm: km })}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border ${
                    filters.maxDistanceKm === km
                      ? "bg-[#102A43] text-white border-[#102A43]"
                      : "bg-[#F4F6F8] text-[#486581] border-transparent"
                  }`}
                >
                  {km === null
                    ? lang === "ar" ? "الكل" : "Any"
                    : `${km} ${lang === "ar" ? "كم" : "km"}`}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#102A43] block mb-2">
              {lang === "ar" ? "الحد الأدنى للتقييم" : "Minimum Rating"}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {[0, 4, 4.5].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => updateFilters({ minRating: r })}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium border ${
                    filters.minRating === r
                      ? "bg-[#102A43] text-white border-[#102A43]"
                      : "bg-[#F4F6F8] text-[#486581] border-transparent"
                  }`}
                >
                  {r === 0 ? (
                    lang === "ar" ? "الكل" : "Any"
                  ) : (
                    <>
                      <Star className="w-3 h-3 fill-[#F2B544] text-[#F2B544]" />
                      {r}+
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#102A43] block mb-2">
              {lang === "ar" ? "نطاق الأسعار" : "Price Range"}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {[
                { val: null, ar: "الكل", en: "Any" },
                { val: 1, ar: "اقتصادي", en: "$" },
                { val: 2, ar: "متوسط", en: "$$" },
                { val: 3, ar: "مرتفع", en: "$$$" },
              ].map((p) => (
                <button
                  key={String(p.val)}
                  type="button"
                  onClick={() => updateFilters({ priceLevel: p.val })}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border ${
                    filters.priceLevel === p.val
                      ? "bg-[#102A43] text-white border-[#102A43]"
                      : "bg-[#F4F6F8] text-[#486581] border-transparent"
                  }`}
                >
                  {lang === "ar" ? p.ar : p.en}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results Count */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-[#486581]">
          {lang === "ar"
            ? `${filteredBusinesses.length} نتيجة مطابقة`
            : `${filteredBusinesses.length} matching results`}
        </span>
      </div>

      {/* Results Grid */}
      {filteredBusinesses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBusinesses.map((biz) => (
            <BusinessCard key={biz.id} business={biz} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#E1E6EC] p-12 text-center shadow-soft">
          <div className="w-14 h-14 rounded-2xl bg-[#F4F6F8] text-[#7B8FA3] mx-auto flex items-center justify-center mb-3">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#102A43]">
            {lang === "ar" ? "لم نجد نتائج مطابقة" : "No matching services found"}
          </h3>
          <p className="text-xs text-[#7B8FA3] mt-1 max-w-sm mx-auto">
            {lang === "ar"
              ? "جرّب توسيع الفلاتر أو البحث بكلمة أخرى أو تغيير المدينة."
              : "Try clearing some filters, searching another term, or switching cities."}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 px-5 py-2.5 rounded-xl bg-[#102A43] text-white text-xs font-semibold hover:bg-[#1B3B5A] transition-colors"
          >
            {lang === "ar" ? "عرض جميع الخدمات" : "Show all services"}
          </button>
        </div>
      )}
    </section>
  );
}
