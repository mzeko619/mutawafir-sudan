import {
  Building2,
  Car,
  Droplets,
  Fuel,
  GraduationCap,
  HeartPulse,
  Landmark,
  MapPin,
  Utensils,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Fuel,
  HeartPulse,
  Utensils,
  Car,
  Landmark,
  Droplets,
  Wrench,
  GraduationCap,
  Building2,
};

export function getCategoryIcon(iconName: string): LucideIcon {
  return ICON_MAP[iconName] || MapPin;
}
