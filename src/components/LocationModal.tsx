"use client";

import { Check, MapPin, X } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function LocationModal() {
  const {
    lang,
    cities,
    selectedCityId,
    setSelectedCityId,
    selectedNeighborhoodId,
    setSelectedNeighborhoodId,
    locationModalOpen,
    setLocationModalOpen,
  } = useApp();

  if (!locationModalOpen) return null;

  const activeCity = cities.find((c) => c.id === selectedCityId) || cities[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#102A43]/45 backdrop-blur-[2px]"
      onClick={() => setLocationModalOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-lg bg-white rounded-t-[28px] sm:rounded-[28px] p-5 shadow-float max-h-[85dvh] overflow-y-auto animate-sheet"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#246BCE]" />
            <h2 className="text-base font-bold text-[#102A43]">
              {lang === "ar" ? "اختر المدينة والحي" : "Select City & Neighborhood"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setLocationModalOpen(false)}
            className="w-8 h-8 rounded-full bg-[#F4F6F8] flex items-center justify-center text-[#486581]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cities */}
        <div className="mb-5">
          <div className="text-xs font-semibold text-[#7B8FA3] mb-2">
            {lang === "ar" ? "المدينة" : "City"}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {cities.map((city) => {
              const active = city.id === selectedCityId;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => setSelectedCityId(city.id)}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-2xl border text-start transition-all ${
                    active
                      ? "bg-[#EEF4FD] border-[#246BCE] text-[#102A43]"
                      : "bg-white border-[#E1E6EC] text-[#486581] hover:border-[#246BCE]/50"
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold">
                      {lang === "ar" ? city.nameAr : city.nameEn}
                    </div>
                    <div className="text-[10px] text-[#7B8FA3]">
                      {lang === "ar" ? city.stateAr : city.stateEn}
                    </div>
                  </div>
                  {active && <Check className="w-4 h-4 text-[#246BCE]" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Neighborhoods */}
        <div className="mb-5">
          <div className="text-xs font-semibold text-[#7B8FA3] mb-2">
            {lang === "ar" ? "الحي" : "Neighborhood"}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedNeighborhoodId("all");
                setLocationModalOpen(false);
              }}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${
                selectedNeighborhoodId === "all"
                  ? "bg-[#102A43] text-white border-[#102A43]"
                  : "bg-[#F4F6F8] text-[#486581] border-transparent hover:border-[#246BCE]"
              }`}
            >
              {lang === "ar" ? `كل ${activeCity.nameAr}` : `All ${activeCity.nameEn}`}
            </button>
            {activeCity.neighborhoods.map((nb) => {
              const active = nb.id === selectedNeighborhoodId;
              return (
                <button
                  key={nb.id}
                  type="button"
                  onClick={() => {
                    setSelectedNeighborhoodId(nb.id);
                    setLocationModalOpen(false);
                  }}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${
                    active
                      ? "bg-[#246BCE] text-white border-[#246BCE]"
                      : "bg-[#F4F6F8] text-[#486581] border-transparent hover:border-[#246BCE]"
                  }`}
                >
                  {lang === "ar" ? nb.nameAr : nb.nameEn}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setLocationModalOpen(false)}
          className="w-full py-3 rounded-2xl bg-[#102A43] text-white text-sm font-bold hover:bg-[#1B3B5A] transition-colors"
        >
          {lang === "ar" ? "تطبيق الموقع" : "Apply Location"}
        </button>
      </div>
    </div>
  );
}
