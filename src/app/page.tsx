"use client";

import { useApp } from "@/context/AppContext";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { HomeView } from "@/components/HomeView";
import { ExploreView } from "@/components/ExploreView";
import { MapView } from "@/components/MapView";
import { FavoritesView } from "@/components/FavoritesView";
import { AccountView } from "@/components/AccountView";
import { OwnerDashboard } from "@/components/OwnerDashboard";
import { AdminDashboard } from "@/components/AdminDashboard";
import { BusinessProfileModal } from "@/components/BusinessProfileModal";
import { LocationModal } from "@/components/LocationModal";
import { SuggestBusinessModal } from "@/components/SuggestBusinessModal";
import { Toast } from "@/components/Toast";

export default function MutawafirApp() {
  const { activeTab, activeDashboard } = useApp();

  const renderMain = () => {
    if (activeDashboard === "owner") return <OwnerDashboard />;
    if (activeDashboard === "admin") return <AdminDashboard />;

    switch (activeTab) {
      case "explore":
        return <ExploreView />;
      case "map":
        return <MapView />;
      case "favorites":
        return <FavoritesView />;
      case "account":
        return <AccountView />;
      case "home":
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#F4F6F8]">
      <Header />
      <main className="flex-1">{renderMain()}</main>
      <BottomNav />
      <BusinessProfileModal />
      <LocationModal />
      <SuggestBusinessModal />
      <Toast />
    </div>
  );
}
