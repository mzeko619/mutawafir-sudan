export type Language = "ar" | "en";

export type NavTab = "home" | "explore" | "map" | "favorites" | "account";

export type UserRole = "user" | "owner" | "admin";

export type AvailabilityStatus =
  | "verified_available"
  | "unconfirmed_open"
  | "temp_unavailable"
  | "closed"
  | "needs_update";

export type ReportType = "available" | "unavailable" | "temp_closed" | "wrong_info";

export type VerificationSource = "community" | "owner" | "admin";

export type ListingStatus = "pending" | "approved" | "rejected";

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface Neighborhood {
  id: string;
  cityId: string;
  nameAr: string;
  nameEn: string;
  lat: number;
  lng: number;
}

export interface City {
  id: string;
  nameAr: string;
  nameEn: string;
  stateAr: string;
  stateEn: string;
  lat: number;
  lng: number;
  neighborhoods: Neighborhood[];
}

export interface CategorySubItem {
  id: string;
  nameAr: string;
  nameEn: string;
}

export interface ServiceCategory {
  id: string;
  nameAr: string;
  nameEn: string;
  icon: string;
  color: string;
  bgSoft: string;
  subcategories: CategorySubItem[];
}

export interface BusinessServiceItem {
  nameAr: string;
  nameEn: string;
  price?: string;
  available?: boolean;
  requiresConfirmation?: boolean;
}

export interface Review {
  id: string;
  businessId: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
  ownerReply?: string;
  ownerRepliedAt?: string;
}

export interface AvailabilityReport {
  id: string;
  businessId: string;
  businessNameAr: string;
  reporterName: string;
  reportType: ReportType;
  note?: string;
  createdAt: string;
  source: VerificationSource;
  suspicious?: boolean;
}

export interface Business {
  id: string;
  ownerId?: string;
  nameAr: string;
  nameEn: string;
  categoryId: string;
  subcategoryAr: string;
  subcategoryEn: string;
  cityId: string;
  neighborhoodId: string;
  addressAr: string;
  addressEn: string;
  lat: number;
  lng: number;
  phone: string;
  whatsapp: string;
  workingHoursAr: string;
  workingHoursEn: string;
  isOpenNow: boolean;
  isEmergency?: boolean;
  isFeatured?: boolean;
  isOfficialVerified: boolean;
  listingStatus: ListingStatus;
  priceLevel: 1 | 2 | 3;
  priceNoteAr?: string;
  priceNoteEn?: string;
  descriptionAr: string;
  descriptionEn: string;
  services: BusinessServiceItem[];
  photos: string[];
  availabilityStatus: AvailabilityStatus;
  lastVerifiedAt: string;
  verificationSource: VerificationSource;
  confirmationsCount: number;
  ratingAvg: number;
  reviewsCount: number;
  viewsCount: number;
  isDemoData: boolean;
  keywords: string[];
}

export interface UserProfile {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  role: UserRole;
  cityId: string;
  neighborhoodId: string;
  reportsCount: number;
  joinedAt: string;
}

export interface SearchFilters {
  query: string;
  categoryId: string;
  openNowOnly: boolean;
  verifiedOnly: boolean;
  minRating: number;
  maxDistanceKm: number | null;
  priceLevel: number | null;
  emergencyOnly: boolean;
}

export interface TrustEvaluation {
  effectiveStatus: AvailabilityStatus;
  isStale: boolean;
  confidence: "high" | "medium" | "low";
  labelAr: string;
  labelEn: string;
  shortLabelAr: string;
  shortLabelEn: string;
  tone: "emerald" | "amber" | "rose" | "slate" | "blue";
  hoursSinceUpdate: number;
}
