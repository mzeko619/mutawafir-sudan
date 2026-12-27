"use client";

import { Heart, Compass } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BusinessCard } from "./BusinessCard";

export function FavoritesView() {
  const { lang, businesses, favoriteIds, setActiveTab } = useApp();
  const favBusinesses = businesses.filter((b) => favoriteIds.includes(b.id));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-24 lg:pb-14 animate-fade-up">
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-[#102A43]">
          {lang === "ar" ? "الأماكن المفضلة" : "Saved Favorites"}
        </h1>
        <p className="text-xs sm:text-sm text-[#486581] mt-1">
          {lang === "ar"
            ? "محفوظة محلياً للوصول السريع حتى عند ضعف الإنترنت"
            : "Cached locally for fast access even on low connectivity"}
        </p>
      </div>

      {favBusinesses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {favBusinesses.map((b) => (
            <BusinessCard key={b.id} business={b} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#E1E6EC] p-12 text-center shadow-soft">
          <div className="w-14 h-14 rounded-2xl bg-[#FDF0F0] text-[#D64545] mx-auto flex items-center justify-center mb-3">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#102A43]">
            {lang === "ar" ? "لا توجد أماكن محفوظة بعد" : "No saved places yet"}
          </h3>
          <p className="text-xs text-[#7B8FA3] mt-1 max-w-sm mx-auto">
            {lang === "ar"
              ? "اضغط على أيقونة القلب لحفظ الصيدليات أو المحطات أو المطاعم التي تهمك."
              : "Tap the heart icon on any listing to save it here for quick access."}
          </p>
          <button
            type="button"
            onClick={() => setActiveTab("explore")}
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#102A43] text-white text-xs font-semibold hover:bg-[#1B3B5A]"
          >
            <Compass className="w-4 h-4" />
            <span>{lang === "ar" ? "استكشف الخدمات" : "Explore services"}</span>
          </button>
        </div>
      )}
    </section>
  );
}
