"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import { useApp } from "@/context/AppContext";
import { evaluateTrust, formatRelativeTime, getGoogleMapsDirectionsUrl } from "@/lib/trust";
import type { Business } from "@/types";

interface LeafletMapProps {
  businesses: Business[];
  heightClass?: string;
}

const STATUS_DOT_COLOR: Record<string, string> = {
  verified_available: "#159B72",
  unconfirmed_open: "#F2B544",
  temp_unavailable: "#D64545",
  closed: "#7B8FA3",
  needs_update: "#246BCE",
};

const CATEGORY_GLYPH: Record<string, string> = {
  fuel: "⛽",
  health: "✚",
  food: "🍽",
  transport: "🚌",
  finance: "🏦",
  essential: "💧",
  pro: "🔧",
  education: "🎓",
  other: "🏢",
};

export default function LeafletMap({
  businesses,
  heightClass = "h-[calc(100dvh-230px)] min-h-[420px]",
}: LeafletMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const {
    lang,
    categories,
    selectedCity,
    userLocation,
    openBusiness,
    getDistanceForBusiness,
  } = useApp();

  // Initialize map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [selectedCity.lat, selectedCity.lng],
      zoom: 12,
      zoomControl: false,
    });

    L.control.zoom({ position: "bottomright" }).addTo(map);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-center when city changes
  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.flyTo([selectedCity.lat, selectedCity.lng], 12, {
      duration: 0.7,
    });
  }, [selectedCity.lat, selectedCity.lng]);

  // Render user location & business pins
  useEffect(() => {
    const layer = markersLayerRef.current;
    if (!layer) return;
    layer.clearLayers();

    // User location marker
    const userIcon = L.divIcon({
      className: "",
      html: `<div class="mutawafir-user-pin" title="${lang === "ar" ? "موقعك الحالي" : "Your location"}"></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
    });
    L.marker([userLocation.lat, userLocation.lng], { icon: userIcon }).addTo(layer);

    // Business markers
    businesses.forEach((b) => {
      const cat = categories.find((c) => c.id === b.categoryId);
      const trust = evaluateTrust(b);
      const color = cat?.color || "#246BCE";
      const dotColor = STATUS_DOT_COLOR[trust.effectiveStatus] || "#7B8FA3";
      const glyph = CATEGORY_GLYPH[b.categoryId] || "●";
      const dist = getDistanceForBusiness(b);
      const name = lang === "ar" ? b.nameAr : b.nameEn;
      const statusLabel = lang === "ar" ? trust.shortLabelAr : trust.shortLabelEn;
      const timeLabel = formatRelativeTime(b.lastVerifiedAt, lang);
      const dirUrl = getGoogleMapsDirectionsUrl(b.lat, b.lng);

      const icon = L.divIcon({
        className: "",
        html: `
          <div class="mutawafir-pin" style="width:38px;height:38px;background:${color};font-size:15px;">
            <span>${glyph}</span>
            <span class="mutawafir-pin-dot" style="background:${dotColor};"></span>
          </div>
        `,
        iconSize: [38, 38],
        iconAnchor: [19, 19],
        popupAnchor: [0, -20],
      });

      const marker = L.marker([b.lat, b.lng], { icon }).addTo(layer);

      const popupDiv = document.createElement("div");
      popupDiv.dir = lang === "ar" ? "rtl" : "ltr";
      popupDiv.className = "p-3.5 text-start font-sans";
      popupDiv.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
          <span style="font-size:11px;font-weight:600;color:${dotColor};background:#F4F6F8;padding:3px 8px;border-radius:999px;">
            ${statusLabel}
          </span>
          <span style="font-size:11px;color:#7B8FA3;">${dist} ${lang === "ar" ? "كم" : "km"}</span>
        </div>
        <div style="font-size:14px;font-weight:700;color:#102A43;line-height:1.35;margin-bottom:3px;">${name}</div>
        <div style="font-size:11px;color:#486581;margin-bottom:10px;">
          ${lang === "ar" ? b.subcategoryAr : b.subcategoryEn} · ${timeLabel}
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" data-open-id="${b.id}" style="flex:1;background:#102A43;color:#fff;border:none;border-radius:10px;padding:7px 10px;font-size:12px;font-weight:600;cursor:pointer;">
            ${lang === "ar" ? "عرض التفاصيل" : "View details"}
          </button>
          <a href="${dirUrl}" target="_blank" rel="noopener noreferrer" style="background:#EEF4FD;color:#246BCE;text-decoration:none;border-radius:10px;padding:7px 10px;font-size:12px;font-weight:600;display:inline-flex;align-items:center;">
            ${lang === "ar" ? "اتجاهات" : "Route"}
          </a>
        </div>
      `;

      const openBtn = popupDiv.querySelector(`[data-open-id="${b.id}"]`);
      if (openBtn) {
        openBtn.addEventListener("click", () => {
          openBusiness(b.id);
        });
      }

      marker.bindPopup(popupDiv);
    });
  }, [businesses, categories, lang, userLocation, openBusiness, getDistanceForBusiness]);

  return (
    <div
      ref={mapContainerRef}
      className={`w-full rounded-3xl overflow-hidden border border-[#E1E6EC] shadow-soft ${heightClass}`}
    />
  );
}
