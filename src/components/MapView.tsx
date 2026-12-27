"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { List, LocateFixed, Map as MapIcon, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BusinessCard } from "./BusinessCard";
import { getCategoryIcon } from "@/lib/icons";

const DynamicLeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[calc(100dvh-230px)] min-h-[420px] rounded-3xl bg-[#E9EEF3] animate-pulse flex items-center justify-center text-sm text-[#486581]">
      جاري تحميل الخريطة...
    </div>
  ),
});

export function MapView() {
  const {
    lang,
    categories,
    selectedCity,
    approvedBusinesses,
    filters,
    updateFilters,
    setUserLocation,
    showToast,
  } = useApp();

  const [viewMode, setViewMode] = useState<"map" | "list">("map");

  const mapBusinesses = approvedBusinesses.filter((b) => {
    if (filters.categoryId !== "all" && b.categoryId !== filters.categoryId) return false;
    if (filters.emergencyOnly && !b.isEmergency) return false;
    return true;
  });

  const handleLocateMe = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          showToast(
            lang === "ar" ? "تم تحديد موقعك التقريبي" : "Location updated",
            "emerald"
          );
        },
        () => {
          setUserLocation({ lat: selectedCity.lat, lng: selectedCity.lng });
          showToast(
            lang === "ar"
              ? `تم التمركز على وسط ${selectedCity.nameAr}`
              : `Centered on ${selectedCity.nameEn}`,
            "navy"
          );
        },
        { timeout: 5000 }
      );
    } else {
      setUserLocation({ lat: selectedCity.lat, lng: selectedCity.lng });
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-24 lg:pb-12 animate-fade-up">
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#102A43]">
            {lang === "ar" ? "خريطة الخدمات التفاعلية" : "Interactive Services Map"}
          </h1>
          <p className="text-xs sm:text-sm text-[#486581] mt-0.5">
            {lang === "ar"
              ? `${mapBusinesses.length} موقع متاح على OpenStreetMap — اختر فئة للتصفية`
              : `${mapBusinesses.length} locations on OpenStreetMap — filter by category`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleLocateMe}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#E1E6EC] text-[#102A43] text-xs font-semibold hover:bg-[#F4F6F8] transition-colors shadow-sm"
          >
            <LocateFixed className="w-4 h-4 text-[#246BCE]" />
            <span>{lang === "ar" ? "موقعي" : "Locate me"}</span>
          </button>

          <div className="inline-flex bg-[#E9EEF3] p-1 rounded-full">
            <button
              type="button"
              onClick={() => setViewMode("map")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                viewMode === "map" ? "bg-white text-[#102A43] shadow-sm" : "text-[#486581]"
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>{lang === "ar" ? "خريطة" : "Map"}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                viewMode === "list" ? "bg-white text-[#102A43] shadow-sm" : "text-[#486581]"
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>{lang === "ar" ? "قائمة" : "List"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-2">
        <button
          type="button"
          onClick={() => updateFilters({ categoryId: "all" })}
          className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
            filters.categoryId === "all"
              ? "bg-[#102A43] text-white border-[#102A43]"
              : "bg-white text-[#486581] border-[#E1E6EC] hover:border-[#246BCE]"
          }`}
        >
          {lang === "ar" ? "الكل" : "All"}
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

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-[11px] text-[#486581] mb-4 px-1">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#159B72]" />
          {lang === "ar" ? "متوفر ومؤكد" : "Verified"}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F2B544]" />
          {lang === "ar" ? "مفتوح غير مؤكد" : "Unconfirmed"}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D64545]" />
          {lang === "ar" ? "غير متوفر مؤقتاً" : "Unavailable"}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#246BCE]" />
          {lang === "ar" ? "يحتاج تحديث" : "Needs update"}
        </span>
        <span className="inline-flex items-center gap-1 text-[#7B8FA3] ms-auto">
          <ShieldCheck className="w-3.5 h-3.5 text-[#159B72]" />
          {lang === "ar" ? "مواقع توضيحية تجريبية" : "Demo coordinates"}
        </span>
      </div>

      {viewMode === "map" ? (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8">
            <DynamicLeafletMap businesses={mapBusinesses} />
          </div>
          <div className="xl:col-span-4 space-y-3 xl:max-h-[calc(100dvh-230px)] xl:overflow-y-auto xl:pe-1">
            {mapBusinesses.slice(0, 8).map((b) => (
              <BusinessCard key={b.id} business={b} variant="compact" />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mapBusinesses.map((b) => (
            <BusinessCard key={b.id} business={b} />
          ))}
        </div>
      )}
    </section>
  );
}
