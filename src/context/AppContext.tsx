"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_USER,
  INITIAL_BUSINESSES,
  INITIAL_REPORTS,
  INITIAL_REVIEWS,
  SERVICE_CATEGORIES,
  SUDAN_CITIES,
} from "@/data/seed";
import type {
  AvailabilityReport,
  AvailabilityStatus,
  Business,
  City,
  Language,
  NavTab,
  Neighborhood,
  ReportType,
  Review,
  SearchFilters,
  ServiceCategory,
  UserProfile,
  UserRole,
} from "@/types";
import { calculateDistanceKm, evaluateTrust } from "@/lib/trust";

const STORAGE_KEY = "mutawafir_sudan_state_v1";

interface ToastMessage {
  id: string;
  text: string;
  tone: "emerald" | "navy" | "amber" | "rose";
}

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  cities: City[];
  categories: ServiceCategory[];
  selectedCityId: string;
  setSelectedCityId: (cityId: string) => void;
  selectedNeighborhoodId: string;
  setSelectedNeighborhoodId: (neighborhoodId: string) => void;
  selectedCity: City;
  selectedNeighborhood: Neighborhood | null;
  userLocation: { lat: number; lng: number };
  setUserLocation: (loc: { lat: number; lng: number }) => void;
  isOffline: boolean;
  lowDataMode: boolean;
  setLowDataMode: (val: boolean) => void;
  businesses: Business[];
  approvedBusinesses: Business[];
  filteredBusinesses: Business[];
  reviews: Review[];
  reports: AvailabilityReport[];
  favoriteIds: string[];
  toggleFavorite: (businessId: string) => void;
  filters: SearchFilters;
  updateFilters: (patch: Partial<SearchFilters>) => void;
  resetFilters: () => void;
  selectedBusinessId: string | null;
  openBusiness: (businessId: string) => void;
  closeBusiness: () => void;
  submitAvailabilityReport: (
    businessId: string,
    reportType: ReportType,
    note?: string
  ) => void;
  submitReview: (businessId: string, rating: number, comment: string) => void;
  replyToReview: (reviewId: string, replyText: string) => void;
  addBusiness: (payload: {
    nameAr: string;
    nameEn: string;
    categoryId: string;
    subcategoryAr: string;
    cityId: string;
    neighborhoodId: string;
    addressAr: string;
    phone: string;
    whatsapp: string;
    workingHoursAr: string;
    descriptionAr: string;
    isEmergency?: boolean;
    asOwner?: boolean;
  }) => void;
  updateBusinessStatus: (
    businessId: string,
    updates: Partial<
      Pick<
        Business,
        | "availabilityStatus"
        | "isOpenNow"
        | "workingHoursAr"
        | "listingStatus"
        | "isOfficialVerified"
        | "lastVerifiedAt"
        | "verificationSource"
      >
    >
  ) => void;
  deleteBusiness: (businessId: string) => void;
  dismissSuspiciousReport: (reportId: string) => void;
  user: UserProfile | null;
  signInDemo: (email: string, name?: string, role?: UserRole) => void;
  signOut: () => void;
  switchRole: (role: UserRole) => void;
  activeDashboard: "none" | "owner" | "admin";
  setActiveDashboard: (d: "none" | "owner" | "admin") => void;
  locationModalOpen: boolean;
  setLocationModalOpen: (open: boolean) => void;
  suggestModalOpen: boolean;
  setSuggestModalOpen: (open: boolean) => void;
  showToast: (text: string, tone?: ToastMessage["tone"]) => void;
  toast: ToastMessage | null;
  getDistanceForBusiness: (b: Business) => number;
}

const DEFAULT_FILTERS: SearchFilters = {
  query: "",
  categoryId: "all",
  openNowOnly: false,
  verifiedOnly: false,
  minRating: 0,
  maxDistanceKm: null,
  priceLevel: null,
  emergencyOnly: false,
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("ar");
  const [activeTab, setActiveTab] = useState<NavTab>("home");
  const [selectedCityId, setSelectedCityIdState] = useState<string>("khartoum");
  const [selectedNeighborhoodId, setSelectedNeighborhoodId] = useState<string>("all");
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number }>({
    lat: 15.5651,
    lng: 32.5712,
  });
  const [isOffline, setIsOffline] = useState(false);
  const [lowDataMode, setLowDataMode] = useState(false);
  const [businesses, setBusinesses] = useState<Business[]>(INITIAL_BUSINESSES);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [reports, setReports] = useState<AvailabilityReport[]>(INITIAL_REPORTS);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(["biz-fuel-1", "biz-health-1", "biz-food-1"]);
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile | null>(DEFAULT_USER);
  const [activeDashboard, setActiveDashboard] = useState<"none" | "owner" | "admin">("none");
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [suggestModalOpen, setSuggestModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate cached offline data from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.lang) setLangState(parsed.lang);
        if (parsed.selectedCityId) setSelectedCityIdState(parsed.selectedCityId);
        if (parsed.selectedNeighborhoodId) setSelectedNeighborhoodId(parsed.selectedNeighborhoodId);
        if (Array.isArray(parsed.favoriteIds)) setFavoriteIds(parsed.favoriteIds);
        if (Array.isArray(parsed.businesses) && parsed.businesses.length > 0) {
          setBusinesses(parsed.businesses);
        }
        if (Array.isArray(parsed.reviews)) setReviews(parsed.reviews);
        if (Array.isArray(parsed.reports)) setReports(parsed.reports);
        if (typeof parsed.lowDataMode === "boolean") setLowDataMode(parsed.lowDataMode);
        if (parsed.user !== undefined) setUser(parsed.user);
      }
    } catch {
      // Ignore malformed cache
    }
    setHydrated(true);
  }, []);

  // Persist to localStorage for offline-first Sudan experience
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang,
          selectedCityId,
          selectedNeighborhoodId,
          favoriteIds,
          businesses,
          reviews,
          reports,
          lowDataMode,
          user,
        })
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [
    hydrated,
    lang,
    selectedCityId,
    selectedNeighborhoodId,
    favoriteIds,
    businesses,
    reviews,
    reports,
    lowDataMode,
    user,
  ]);

  // Sync HTML lang/dir for full RTL/LTR support
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  // Register lightweight service worker & listen for online/offline changes
  useEffect(() => {
    setIsOffline(!navigator.onLine);
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  const showToast = useCallback((text: string, tone: ToastMessage["tone"] = "navy") => {
    const id = String(Date.now());
    setToast({ id, text, tone });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3200);
  }, []);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === "ar" ? "en" : "ar"));
  }, []);

  const selectedCity = useMemo(
    () => SUDAN_CITIES.find((c) => c.id === selectedCityId) || SUDAN_CITIES[0],
    [selectedCityId]
  );

  const selectedNeighborhood = useMemo(() => {
    if (selectedNeighborhoodId === "all") return null;
    return (
      selectedCity.neighborhoods.find((n) => n.id === selectedNeighborhoodId) || null
    );
  }, [selectedCity, selectedNeighborhoodId]);

  const setSelectedCityId = useCallback((cityId: string) => {
    setSelectedCityIdState(cityId);
    setSelectedNeighborhoodId("all");
    const city = SUDAN_CITIES.find((c) => c.id === cityId);
    if (city) {
      setUserLocation({ lat: city.lat, lng: city.lng });
    }
  }, []);

  const getDistanceForBusiness = useCallback(
    (b: Business) => calculateDistanceKm(userLocation.lat, userLocation.lng, b.lat, b.lng),
    [userLocation]
  );

  const approvedBusinesses = useMemo(
    () => businesses.filter((b) => b.listingStatus === "approved"),
    [businesses]
  );

  const filteredBusinesses = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return approvedBusinesses
      .filter((b) => {
        if (filters.categoryId !== "all" && b.categoryId !== filters.categoryId) {
          return false;
        }
        if (filters.emergencyOnly && !b.isEmergency) return false;
        if (filters.openNowOnly && !b.isOpenNow) return false;
        if (filters.verifiedOnly) {
          const trust = evaluateTrust(b);
          if (trust.effectiveStatus !== "verified_available") return false;
        }
        if (filters.minRating > 0 && b.ratingAvg < filters.minRating) return false;
        if (filters.priceLevel !== null && b.priceLevel !== filters.priceLevel) return false;
        if (filters.maxDistanceKm !== null) {
          if (getDistanceForBusiness(b) > filters.maxDistanceKm) return false;
        }

        // City / neighborhood match only when query doesn't explicitly mention another city
        const cityMatch =
          b.cityId === selectedCityId &&
          (selectedNeighborhoodId === "all" || b.neighborhoodId === selectedNeighborhoodId);

        if (!q) {
          return cityMatch || filters.emergencyOnly;
        }

        const cityObj = SUDAN_CITIES.find((c) => c.id === b.cityId);
        const nbObj = cityObj?.neighborhoods.find((n) => n.id === b.neighborhoodId);
        const haystack = [
          b.nameAr,
          b.nameEn,
          b.subcategoryAr,
          b.subcategoryEn,
          b.addressAr,
          b.addressEn,
          b.descriptionAr,
          cityObj?.nameAr || "",
          cityObj?.nameEn || "",
          nbObj?.nameAr || "",
          nbObj?.nameEn || "",
          ...b.keywords,
          ...b.services.flatMap((s) => [s.nameAr, s.nameEn]),
        ]
          .join(" ")
          .toLowerCase();

        // Smart Arabic synonyms / phrase matching
        const tokens = q.split(/\s+/).filter((t) => t.length > 1 && t !== "في" && t !== "أقرب" && t !== "فيه" && t !== "قريب" && t !== "يقدم" && t !== "in" && t !== "near");
        if (tokens.length === 0) return haystack.includes(q);
        return tokens.some((tok) => haystack.includes(tok));
      })
      .sort((a, b) => {
        // Prioritize verified & closer locations
        const trustA = evaluateTrust(a).effectiveStatus === "verified_available" ? 1 : 0;
        const trustB = evaluateTrust(b).effectiveStatus === "verified_available" ? 1 : 0;
        if (trustB !== trustA) return trustB - trustA;
        return getDistanceForBusiness(a) - getDistanceForBusiness(b);
      });
  }, [
    approvedBusinesses,
    filters,
    selectedCityId,
    selectedNeighborhoodId,
    getDistanceForBusiness,
  ]);

  const toggleFavorite = useCallback(
    (businessId: string) => {
      setFavoriteIds((prev) => {
        const exists = prev.includes(businessId);
        const next = exists ? prev.filter((id) => id !== businessId) : [...prev, businessId];
        showToast(
          exists
            ? lang === "ar"
              ? "تمت الإزالة من المفضلة"
              : "Removed from favorites"
            : lang === "ar"
              ? "تم الحفظ في المفضلة للوصول السريع"
              : "Saved to favorites",
          exists ? "navy" : "emerald"
        );
        return next;
      });
    },
    [lang, showToast]
  );

  const updateFilters = useCallback((patch: Partial<SearchFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const openBusiness = useCallback((businessId: string) => {
    setSelectedBusinessId(businessId);
    setBusinesses((prev) =>
      prev.map((b) => (b.id === businessId ? { ...b, viewsCount: b.viewsCount + 1 } : b))
    );
  }, []);

  const closeBusiness = useCallback(() => {
    setSelectedBusinessId(null);
  }, []);

  const submitAvailabilityReport = useCallback(
    (businessId: string, reportType: ReportType, note?: string) => {
      const target = businesses.find((b) => b.id === businessId);
      if (!target) return;
      const now = new Date().toISOString();
      const source = user?.role === "admin" ? "admin" : user?.role === "owner" ? "owner" : "community";

      const newReport: AvailabilityReport = {
        id: `rep-${Date.now()}`,
        businessId,
        businessNameAr: target.nameAr,
        reporterName: user?.fullName || (lang === "ar" ? "مستخدم مُتَوَفِّر" : "Community User"),
        reportType,
        note: note?.trim() || undefined,
        createdAt: now,
        source,
      };
      setReports((prev) => [newReport, ...prev]);

      let nextStatus: AvailabilityStatus = target.availabilityStatus;
      let nextOpen = target.isOpenNow;
      let nextConfirmations = target.confirmationsCount;

      if (reportType === "available") {
        nextStatus = "verified_available";
        nextOpen = true;
        nextConfirmations += 1;
      } else if (reportType === "unavailable") {
        nextStatus = "temp_unavailable";
      } else if (reportType === "temp_closed") {
        nextStatus = "closed";
        nextOpen = false;
      } else if (reportType === "wrong_info") {
        nextStatus = "needs_update";
      }

      setBusinesses((prev) =>
        prev.map((b) =>
          b.id === businessId
            ? {
                ...b,
                availabilityStatus: nextStatus,
                isOpenNow: nextOpen,
                lastVerifiedAt: now,
                verificationSource: source,
                confirmationsCount: nextConfirmations,
              }
            : b
        )
      );

      if (user) {
        setUser((prev) => (prev ? { ...prev, reportsCount: prev.reportsCount + 1 } : null));
      }

      showToast(
        lang === "ar"
          ? "شكراً لمساهمتك! تم تحديث حالة التوفر فوراً."
          : "Thank you! Availability status updated.",
        reportType === "available" ? "emerald" : reportType === "wrong_info" ? "amber" : "rose"
      );
    },
    [businesses, user, lang, showToast]
  );

  const submitReview = useCallback(
    (businessId: string, rating: number, comment: string) => {
      if (!comment.trim()) return;
      const newRev: Review = {
        id: `rev-${Date.now()}`,
        businessId,
        authorName: user?.fullName || (lang === "ar" ? "مستخدم مُتَوَفِّر" : "MUTAWAFIR User"),
        rating,
        comment: comment.trim(),
        createdAt: new Date().toISOString(),
      };
      setReviews((prev) => [newRev, ...prev]);
      setBusinesses((prev) =>
        prev.map((b) => {
          if (b.id !== businessId) return b;
          const total = b.ratingAvg * b.reviewsCount + rating;
          const nextCount = b.reviewsCount + 1;
          return {
            ...b,
            reviewsCount: nextCount,
            ratingAvg: Math.round((total / nextCount) * 10) / 10,
          };
        })
      );
      showToast(
        lang === "ar" ? "تم نشر تقييمك بنجاح" : "Your review has been posted",
        "emerald"
      );
    },
    [user, lang, showToast]
  );

  const replyToReview = useCallback(
    (reviewId: string, replyText: string) => {
      if (!replyText.trim()) return;
      setReviews((prev) =>
        prev.map((r) =>
          r.id === reviewId
            ? {
                ...r,
                ownerReply: replyText.trim(),
                ownerRepliedAt: new Date().toISOString(),
              }
            : r
        )
      );
      showToast(lang === "ar" ? "تم إرسال رد المنشأة" : "Owner reply published", "emerald");
    },
    [lang, showToast]
  );

  const addBusiness = useCallback(
    (payload: {
      nameAr: string;
      nameEn: string;
      categoryId: string;
      subcategoryAr: string;
      cityId: string;
      neighborhoodId: string;
      addressAr: string;
      phone: string;
      whatsapp: string;
      workingHoursAr: string;
      descriptionAr: string;
      isEmergency?: boolean;
      asOwner?: boolean;
    }) => {
      const city = SUDAN_CITIES.find((c) => c.id === payload.cityId) || SUDAN_CITIES[0];
      const nb = city.neighborhoods.find((n) => n.id === payload.neighborhoodId);
      const imageByCategory: Record<string, string> = {
        fuel: "/images/fuel.jpg",
        health: "/images/hospital.jpg",
        food: "/images/restaurant.jpg",
        finance: "/images/bank.jpg",
        essential: "/images/bakery.jpg",
      };
      const newBiz: Business = {
        id: `biz-${Date.now()}`,
        ownerId: payload.asOwner ? user?.id : undefined,
        nameAr: payload.nameAr,
        nameEn: payload.nameEn || payload.nameAr,
        categoryId: payload.categoryId,
        subcategoryAr: payload.subcategoryAr || "خدمة عامة",
        subcategoryEn: payload.subcategoryAr || "General Service",
        cityId: payload.cityId,
        neighborhoodId: payload.neighborhoodId,
        addressAr: payload.addressAr,
        addressEn: payload.addressAr,
        lat: (nb?.lat || city.lat) + (Math.random() - 0.5) * 0.008,
        lng: (nb?.lng || city.lng) + (Math.random() - 0.5) * 0.008,
        phone: payload.phone,
        whatsapp: payload.whatsapp || payload.phone.replace(/\s+/g, ""),
        workingHoursAr: payload.workingHoursAr || "يومياً 8:00 ص – 8:00 م",
        workingHoursEn: payload.workingHoursAr || "Daily 8:00 AM – 8:00 PM",
        isOpenNow: true,
        isEmergency: Boolean(payload.isEmergency),
        isOfficialVerified: false,
        listingStatus: "pending",
        priceLevel: 2,
        descriptionAr: payload.descriptionAr,
        descriptionEn: payload.descriptionAr,
        services: [{ nameAr: payload.subcategoryAr || "الخدمة الأساسية", nameEn: payload.subcategoryAr || "Main service", available: true }],
        photos: [imageByCategory[payload.categoryId] || "/images/bank.jpg"],
        availabilityStatus: "unconfirmed_open",
        lastVerifiedAt: new Date().toISOString(),
        verificationSource: payload.asOwner ? "owner" : "community",
        confirmationsCount: 0,
        ratingAvg: 0,
        reviewsCount: 0,
        viewsCount: 1,
        isDemoData: true,
        keywords: [payload.nameAr, payload.nameEn, payload.subcategoryAr],
      };
      setBusinesses((prev) => [newBiz, ...prev]);
      showToast(
        lang === "ar"
          ? "تم إرسال المنشأة للمراجعة في لوحة المشرف"
          : "Listing submitted for admin review",
        "emerald"
      );
    },
    [user, lang, showToast]
  );

  const updateBusinessStatus = useCallback(
    (
      businessId: string,
      updates: Partial<
        Pick<
          Business,
          | "availabilityStatus"
          | "isOpenNow"
          | "workingHoursAr"
          | "listingStatus"
          | "isOfficialVerified"
          | "lastVerifiedAt"
          | "verificationSource"
        >
      >
    ) => {
      setBusinesses((prev) =>
        prev.map((b) => (b.id === businessId ? { ...b, ...updates } : b))
      );
      showToast(
        lang === "ar" ? "تم تحديث بيانات المنشأة" : "Business updated successfully",
        "emerald"
      );
    },
    [lang, showToast]
  );

  const deleteBusiness = useCallback(
    (businessId: string) => {
      setBusinesses((prev) => prev.filter((b) => b.id !== businessId));
      setSelectedBusinessId((prev) => (prev === businessId ? null : prev));
      showToast(
        lang === "ar" ? "تم حذف المنشأة" : "Business removed",
        "rose"
      );
    },
    [lang, showToast]
  );

  const dismissSuspiciousReport = useCallback(
    (reportId: string) => {
      setReports((prev) =>
        prev.map((r) => (r.id === reportId ? { ...r, suspicious: false } : r))
      );
      showToast(lang === "ar" ? "تمت مراجعة البلاغ" : "Report reviewed", "navy");
    },
    [lang, showToast]
  );

  const signInDemo = useCallback(
    (email: string, name?: string, role: UserRole = "user") => {
      setUser({
        id: `user-${role}-1`,
        fullName: name?.trim() || (role === "admin" ? "مشرف مُتَوَفِّر (تجريبي)" : role === "owner" ? "صاحب منشأة (تجريبي)" : "مستخدم مُتَوَفِّر"),
        phone: "+249 91 234 5678",
        email: email.trim() || "demo@mutawafir.sd",
        role,
        cityId: selectedCityId,
        neighborhoodId: "riyadh",
        reportsCount: 4,
        joinedAt: new Date().toISOString(),
      });
      showToast(
        lang === "ar" ? "تم تسجيل الدخول بنجاح" : "Signed in successfully",
        "emerald"
      );
    },
    [selectedCityId, lang, showToast]
  );

  const signOut = useCallback(() => {
    setUser(null);
    setActiveDashboard("none");
    showToast(lang === "ar" ? "تم تسجيل الخروج" : "Signed out", "navy");
  }, [lang, showToast]);

  const switchRole = useCallback(
    (role: UserRole) => {
      setUser((prev) =>
        prev
          ? { ...prev, role }
          : { ...DEFAULT_USER, role }
      );
      if (role === "owner") setActiveDashboard("owner");
      else if (role === "admin") setActiveDashboard("admin");
      else setActiveDashboard("none");
    },
    []
  );

  const value: AppContextValue = {
    lang,
    setLang,
    toggleLang,
    activeTab,
    setActiveTab,
    cities: SUDAN_CITIES,
    categories: SERVICE_CATEGORIES,
    selectedCityId,
    setSelectedCityId,
    selectedNeighborhoodId,
    setSelectedNeighborhoodId,
    selectedCity,
    selectedNeighborhood,
    userLocation,
    setUserLocation,
    isOffline,
    lowDataMode,
    setLowDataMode,
    businesses,
    approvedBusinesses,
    filteredBusinesses,
    reviews,
    reports,
    favoriteIds,
    toggleFavorite,
    filters,
    updateFilters,
    resetFilters,
    selectedBusinessId,
    openBusiness,
    closeBusiness,
    submitAvailabilityReport,
    submitReview,
    replyToReview,
    addBusiness,
    updateBusinessStatus,
    deleteBusiness,
    dismissSuspiciousReport,
    user,
    signInDemo,
    signOut,
    switchRole,
    activeDashboard,
    setActiveDashboard,
    locationModalOpen,
    setLocationModalOpen,
    suggestModalOpen,
    setSuggestModalOpen,
    showToast,
    toast,
    getDistanceForBusiness,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
