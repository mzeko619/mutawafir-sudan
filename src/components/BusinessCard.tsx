"use client";

import { BadgeCheck, Heart, MapPin, Star, Users, Clock } from "lucide-react";
import type { Business } from "@/types";
import { useApp } from "@/context/AppContext";
import { TrustBadge } from "./TrustBadge";
import { formatRelativeTime } from "@/lib/trust";
import { getCategoryIcon } from "@/lib/icons";

interface BusinessCardProps {
  business: Business;
  variant?: "grid" | "compact";
}

export function BusinessCard({ business, variant = "grid" }: BusinessCardProps) {
  const {
    lang,
    categories,
    favoriteIds,
    toggleFavorite,
    openBusiness,
    getDistanceForBusiness,
    lowDataMode,
  } = useApp();

  const isFav = favoriteIds.includes(business.id);
  const category = categories.find((c) => c.id === business.categoryId);
  const CatIcon = getCategoryIcon(category?.icon || "MapPin");
  const distanceKm = getDistanceForBusiness(business);
  const name = lang === "ar" ? business.nameAr : business.nameEn;
  const sub = lang === "ar" ? business.subcategoryAr : business.subcategoryEn;
  const address = lang === "ar" ? business.addressAr : business.addressEn;

  if (variant === "compact") {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={() => openBusiness(business.id)}
        onKeyDown={(e) => e.key === "Enter" && openBusiness(business.id)}
        className="group flex items-center gap-3.5 bg-white rounded-2xl p-3 border border-[#E1E6EC]/80 shadow-soft hover:shadow-card transition-all duration-200 cursor-pointer"
      >
        {!lowDataMode ? (
          <img
            src={business.photos[0] || "/images/fuel.jpg"}
            alt={name}
            loading="lazy"
            className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#E9EEF3]"
          />
        ) : (
          <div
            className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: category?.bgSoft || "#EEF4FD", color: category?.color || "#246BCE" }}
          >
            <CatIcon className="w-6 h-6" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[14px] font-semibold text-[#102A43] truncate group-hover:text-[#246BCE] transition-colors">
              {name}
            </h3>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(business.id);
              }}
              aria-label={isFav ? "Remove favorite" : "Save favorite"}
              className="p-1.5 -m-1 rounded-full hover:bg-[#F4F6F8] text-[#7B8FA3] transition-colors"
            >
              <Heart className={`w-4 h-4 ${isFav ? "fill-[#D64545] text-[#D64545]" : ""}`} />
            </button>
          </div>
          <p className="text-xs text-[#486581] truncate mt-0.5">{sub}</p>
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <TrustBadge business={business} lang={lang} compact />
            <span className="text-[11px] text-[#7B8FA3] inline-flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {distanceKm} {lang === "ar" ? "كم" : "km"}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <article
      onClick={() => openBusiness(business.id)}
      className="group bg-white rounded-3xl overflow-hidden border border-[#E1E6EC]/80 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col"
    >
      {/* Visual Header */}
      <div className="relative h-44 w-full bg-[#E9EEF3] overflow-hidden">
        {!lowDataMode ? (
          <img
            src={business.photos[0] || "/images/fuel.jpg"}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center gap-2"
            style={{ backgroundColor: category?.bgSoft || "#EEF4FD", color: category?.color || "#246BCE" }}
          >
            <CatIcon className="w-9 h-9" />
            <span className="text-xs font-medium opacity-80">
              {lang === "ar" ? "وضع توفير البيانات مفعّل" : "Low-data mode active"}
            </span>
          </div>
        )}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#102A43]/35 to-transparent pointer-events-none" />

        {/* Category Pill & Favorite */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur text-[11px] font-medium text-[#102A43] shadow-sm">
            <CatIcon className="w-3.5 h-3.5" style={{ color: category?.color || "#246BCE" }} />
            <span>{lang === "ar" ? category?.nameAr : category?.nameEn}</span>
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(business.id);
            }}
            aria-label={isFav ? "Remove favorite" : "Save favorite"}
            className="w-8 h-8 rounded-full bg-white/95 backdrop-blur flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isFav ? "fill-[#D64545] text-[#D64545]" : "text-[#486581]"
              }`}
            />
          </button>
        </div>

        {/* Emergency or Distance badge */}
        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
          {business.isEmergency ? (
            <span className="px-2.5 py-1 rounded-full bg-[#D64545] text-white text-[11px] font-semibold shadow-sm">
              {lang === "ar" ? "طوارئ" : "Emergency"}
            </span>
          ) : (
            <span />
          )}
          <span className="px-2.5 py-1 rounded-full bg-[#102A43]/85 backdrop-blur text-white text-[11px] font-medium">
            {distanceKm} {lang === "ar" ? "كم" : "km"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="text-[15px] font-bold text-[#102A43] truncate group-hover:text-[#246BCE] transition-colors">
                {name}
              </h3>
              {business.isOfficialVerified && (
                <BadgeCheck className="w-4 h-4 text-[#246BCE] shrink-0" />
              )}
            </div>
            <p className="text-xs text-[#486581] mt-0.5 truncate">{sub}</p>
          </div>
          {business.ratingAvg > 0 && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#102A43] bg-[#F4F6F8] px-2 py-1 rounded-lg shrink-0">
              <Star className="w-3.5 h-3.5 fill-[#F2B544] text-[#F2B544]" />
              {business.ratingAvg.toFixed(1)}
            </span>
          )}
        </div>

        <p className="text-xs text-[#7B8FA3] mt-2 inline-flex items-center gap-1 truncate">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{address}</span>
        </p>

        <div className="mt-3 pt-3 border-t border-[#F4F6F8] flex items-center justify-between gap-2">
          <TrustBadge business={business} lang={lang} compact />
          <div className="flex items-center gap-2.5 text-[11px] text-[#7B8FA3]">
            <span className="inline-flex items-center gap-1" title={lang === "ar" ? "عدد التأكيدات" : "Confirmations"}>
              <Users className="w-3 h-3" />
              {business.confirmationsCount}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatRelativeTime(business.lastVerifiedAt, lang)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
