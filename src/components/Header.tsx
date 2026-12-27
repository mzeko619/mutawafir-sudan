"use client";

import {
  ChevronDown,
  Compass,
  Globe,
  Heart,
  Home,
  MapPin,
  Map as MapIcon,
  User,
  WifiOff,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { NavTab } from "@/types";

export function Header() {
  const {
    lang,
    toggleLang,
    activeTab,
    setActiveTab,
    selectedCity,
    selectedNeighborhood,
    setLocationModalOpen,
    isOffline,
    lowDataMode,
    setLowDataMode,
    setActiveDashboard,
    activeDashboard,
  } = useApp();

  const navItems: { id: NavTab; labelAr: string; labelEn: string; icon: typeof Home }[] = [
    { id: "home", labelAr: "الرئيسية", labelEn: "Home", icon: Home },
    { id: "explore", labelAr: "استكشف", labelEn: "Explore", icon: Compass },
    { id: "map", labelAr: "الخريطة", labelEn: "Map", icon: MapIcon },
    { id: "favorites", labelAr: "المفضلة", labelEn: "Favorites", icon: Heart },
    { id: "account", labelAr: "حسابي", labelEn: "Account", icon: User },
  ];

  const locationLabel = selectedNeighborhood
    ? `${lang === "ar" ? selectedCity.nameAr : selectedCity.nameEn}، ${
        lang === "ar" ? selectedNeighborhood.nameAr : selectedNeighborhood.nameEn
      }`
    : lang === "ar"
      ? selectedCity.nameAr
      : selectedCity.nameEn;

  return (
    <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-lg border-b border-[#E1E6EC]/80">
      {isOffline && (
        <div className="bg-[#FEF7E6] text-[#9C6A08] text-xs py-1.5 px-4 flex items-center justify-center gap-2 border-b border-[#F6DFAA]">
          <WifiOff className="w-3.5 h-3.5" />
          <span>
            {lang === "ar"
              ? "أنت تتصفح النسخة المحفوظة بدون إنترنت — قد تكون بعض حالات التوفر قديمة"
              : "Offline mode: browsing cached listings. Availability may be outdated."}
          </span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand + Location */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              setActiveDashboard("none");
              setActiveTab("home");
            }}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer"
          >
            <img src="/icon.svg" alt="MUTAWAFIR" className="w-9 h-9 rounded-xl shadow-sm" />
            <div className="flex flex-col leading-none text-start">
              <span className="text-[17px] font-bold text-[#102A43] tracking-tight">
                {lang === "ar" ? "مُتَوَفِّر" : "MUTAWAFIR"}
              </span>
              <span className="text-[10px] font-medium text-[#246BCE] mt-0.5">
                {lang === "ar" ? "السودان" : "Sudan"}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setLocationModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F6F8] hover:bg-[#E9EEF3] text-[#102A43] text-xs font-medium transition-colors max-w-[175px] sm:max-w-[230px]"
          >
            <MapPin className="w-3.5 h-3.5 text-[#246BCE] shrink-0" />
            <span className="truncate">{locationLabel}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#7B8FA3] shrink-0" />
          </button>
        </div>

        {/* Desktop Primary Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#F4F6F8] p-1 rounded-full">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeDashboard === "none" && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveDashboard("none");
                  setActiveTab(item.id);
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                  active
                    ? "bg-white text-[#102A43] shadow-sm"
                    : "text-[#486581] hover:text-[#102A43]"
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? "text-[#246BCE]" : ""}`} />
                <span>{lang === "ar" ? item.labelAr : item.labelEn}</span>
              </button>
            );
          })}
        </nav>

        {/* Utility controls: Low Data + Language */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setLowDataMode(!lowDataMode)}
            title={
              lang === "ar"
                ? "وضع توفير البيانات للإنترنت الضعيف"
                : "Low-data mode for slow connections"
            }
            className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              lowDataMode
                ? "bg-[#FEF7E6] text-[#9C6A08] border-[#F6DFAA]"
                : "bg-white text-[#486581] border-[#E1E6EC] hover:bg-[#F4F6F8]"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>{lang === "ar" ? (lowDataMode ? "توفير مفعّل" : "توفير") : "Lite"}</span>
          </button>

          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E1E6EC] hover:bg-[#F4F6F8] text-[#102A43] text-xs font-semibold transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-[#246BCE]" />
            <span>{lang === "ar" ? "EN" : "عربي"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
