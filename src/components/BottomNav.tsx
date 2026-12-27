"use client";

import { Compass, Heart, Home, Map as MapIcon, User } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { NavTab } from "@/types";

export function BottomNav() {
  const { lang, activeTab, setActiveTab, activeDashboard, setActiveDashboard, favoriteIds } =
    useApp();

  const items: { id: NavTab; labelAr: string; labelEn: string; icon: typeof Home }[] = [
    { id: "home", labelAr: "الرئيسية", labelEn: "Home", icon: Home },
    { id: "explore", labelAr: "استكشف", labelEn: "Explore", icon: Compass },
    { id: "map", labelAr: "الخريطة", labelEn: "Map", icon: MapIcon },
    { id: "favorites", labelAr: "المفضلة", labelEn: "Favorites", icon: Heart },
    { id: "account", labelAr: "حسابي", labelEn: "Account", icon: User },
  ];

  return (
    <nav
      aria-label="Primary mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-lg border-t border-[#E1E6EC] pb-safe"
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto">
        {items.map((item) => {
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
              className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${
                active ? "text-[#246BCE]" : "text-[#7B8FA3] hover:text-[#102A43]"
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${active ? "stroke-[2.4]" : "stroke-[1.8]"}`} />
                {item.id === "favorites" && favoriteIds.length > 0 && (
                  <span className="absolute -top-1 -end-1.5 w-3.5 h-3.5 rounded-full bg-[#102A43] text-white text-[9px] font-bold flex items-center justify-center">
                    {favoriteIds.length}
                  </span>
                )}
              </div>
              <span className={`text-[10px] leading-none ${active ? "font-bold" : "font-medium"}`}>
                {lang === "ar" ? item.labelAr : item.labelEn}
              </span>
              {active && (
                <span className="absolute top-0 w-8 h-0.5 rounded-full bg-[#246BCE]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
