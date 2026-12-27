"use client";

import { useState } from "react";
import {
  Building2,
  Database,
  Globe,
  Heart,
  LogIn,
  LogOut,
  MapPin,
  PlusCircle,
  Shield,
  Store,
  User,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { isSupabaseConfigured } from "@/lib/supabase";

export function AccountView() {
  const {
    lang,
    toggleLang,
    user,
    signInDemo,
    signOut,
    switchRole,
    setActiveDashboard,
    favoriteIds,
    selectedCity,
    setLocationModalOpen,
    lowDataMode,
    setLowDataMode,
    setSuggestModalOpen,
  } = useApp();

  const [email, setEmail] = useState("ahmed@mutawafir.sd");
  const [name, setName] = useState("أحمد محمد");

  if (!user) {
    return (
      <section className="max-w-md mx-auto px-4 pt-10 pb-24 animate-fade-up">
        <div className="bg-white rounded-3xl border border-[#E1E6EC] p-6 shadow-card">
          <div className="w-12 h-12 rounded-2xl bg-[#EEF4FD] text-[#246BCE] flex items-center justify-center mb-4">
            <LogIn className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-[#102A43]">
            {lang === "ar" ? "تسجيل الدخول إلى مُتَوَفِّر" : "Sign in to MUTAWAFIR"}
          </h1>
          <p className="text-xs text-[#486581] mt-1 mb-5">
            {lang === "ar"
              ? "دخول تجريبي سريع لحفظ المفضلة، إرسال البلاغات وإدارة المنشآت."
              : "Quick demo sign-in to save favorites, submit reports, and manage listings."}
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              signInDemo(email, name, "user");
            }}
            className="space-y-3"
          >
            <div>
              <label className="text-xs font-semibold text-[#102A43] block mb-1">
                {lang === "ar" ? "الاسم الكامل" : "Full name"}
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E2EC] text-sm outline-none focus:border-[#246BCE]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#102A43] block mb-1">
                {lang === "ar" ? "البريد الإلكتروني" : "Email"}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E2EC] text-sm outline-none focus:border-[#246BCE]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#102A43] hover:bg-[#1B3B5A] text-white text-sm font-bold transition-colors"
            >
              {lang === "ar" ? "دخول / إنشاء حساب" : "Sign in / Register"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-24 lg:pb-14 space-y-5 animate-fade-up">
      {/* Profile Card */}
      <div className="bg-white rounded-3xl border border-[#E1E6EC] p-5 sm:p-6 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#102A43] text-white flex items-center justify-center shrink-0">
            <User className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#102A43]">{user.fullName}</h1>
            <p className="text-xs text-[#486581]" dir="ltr">
              {user.phone} · {user.email}
            </p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-[#EEF4FD] text-[#246BCE] text-[10px] font-bold">
                {user.role === "admin"
                  ? lang === "ar" ? "مشرف النظام" : "Admin"
                  : user.role === "owner"
                    ? lang === "ar" ? "صاحب منشأة" : "Business Owner"
                    : lang === "ar" ? "مستخدم" : "Member"}
              </span>
              <span className="text-[11px] text-[#7B8FA3]">
                {lang === "ar"
                  ? `${user.reportsCount} مساهمة`
                  : `${user.reportsCount} reports`}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={signOut}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E1E6EC] text-xs font-semibold text-[#D64545] hover:bg-[#FDF0F0] transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>{lang === "ar" ? "تسجيل الخروج" : "Sign out"}</span>
        </button>
      </div>

      {/* Role-based Dashboards Access */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <button
          type="button"
          onClick={() => {
            switchRole("owner");
            setActiveDashboard("owner");
          }}
          className="group bg-white rounded-3xl border border-[#E1E6EC] p-5 shadow-soft hover:shadow-card hover:border-[#246BCE] transition-all text-start flex items-start gap-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#EEF4FD] text-[#246BCE] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#102A43]">
              {lang === "ar" ? "لوحة صاحب المنشأة" : "Business Owner Dashboard"}
            </h2>
            <p className="text-xs text-[#486581] mt-1">
              {lang === "ar"
                ? "إدارة ساعات العمل، تحديث التوفر الحي، والرد على تقييمات الزوار."
                : "Manage hours, update live availability, and reply to reviews."}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            switchRole("admin");
            setActiveDashboard("admin");
          }}
          className="group bg-white rounded-3xl border border-[#E1E6EC] p-5 shadow-soft hover:shadow-card hover:border-[#102A43] transition-all text-start flex items-start gap-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#102A43] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#102A43]">
              {lang === "ar" ? "لوحة الإدارة والمشرف" : "Admin Control Panel"}
            </h2>
            <p className="text-xs text-[#486581] mt-1">
              {lang === "ar"
                ? "مراجعة الطلبات الجديدة، توثيق المنشآت، وفحص البلاغات المشبوهة."
                : "Approve listings, verify badges, and audit suspicious reports."}
            </p>
          </div>
        </button>
      </div>

      {/* Quick Actions & Settings */}
      <div className="bg-white rounded-3xl border border-[#E1E6EC] divide-y divide-[#F4F6F8] shadow-soft overflow-hidden">
        <button
          type="button"
          onClick={() => setSuggestModalOpen(true)}
          className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#F4F6F8] transition-colors"
        >
          <div className="flex items-center gap-3 text-sm font-semibold text-[#102A43]">
            <PlusCircle className="w-4 h-4 text-[#159B72]" />
            <span>{lang === "ar" ? "اقترح منشأة جديدة" : "Suggest a new business"}</span>
          </div>
          <Building2 className="w-4 h-4 text-[#7B8FA3]" />
        </button>

        <button
          type="button"
          onClick={() => setLocationModalOpen(true)}
          className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#F4F6F8] transition-colors"
        >
          <div className="flex items-center gap-3 text-sm font-semibold text-[#102A43]">
            <MapPin className="w-4 h-4 text-[#246BCE]" />
            <span>{lang === "ar" ? "المدينة الافتراضية" : "Default City"}</span>
          </div>
          <span className="text-xs font-medium text-[#486581]">
            {lang === "ar" ? selectedCity.nameAr : selectedCity.nameEn}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleLang}
          className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#F4F6F8] transition-colors"
        >
          <div className="flex items-center gap-3 text-sm font-semibold text-[#102A43]">
            <Globe className="w-4 h-4 text-[#246BCE]" />
            <span>{lang === "ar" ? "اللغة" : "Language"}</span>
          </div>
          <span className="text-xs font-semibold text-[#246BCE]">
            {lang === "ar" ? "العربية (افتراضي)" : "English"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setLowDataMode(!lowDataMode)}
          className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#F4F6F8] transition-colors"
        >
          <div className="flex items-center gap-3 text-sm font-semibold text-[#102A43]">
            <Zap className="w-4 h-4 text-[#F2B544]" />
            <span>
              {lang === "ar"
                ? "وضع توفير البيانات (للإنترنت الضعيف)"
                : "Low-data mode (slow connections)"}
            </span>
          </div>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
              lowDataMode
                ? "bg-[#FEF7E6] text-[#9C6A08]"
                : "bg-[#F4F6F8] text-[#7B8FA3]"
            }`}
          >
            {lowDataMode
              ? lang === "ar" ? "مفعّل" : "ON"
              : lang === "ar" ? "مغلق" : "OFF"}
          </span>
        </button>

        <div className="px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 text-sm font-semibold text-[#102A43]">
            <Heart className="w-4 h-4 text-[#D64545]" />
            <span>{lang === "ar" ? "المفضلة المحفوظة" : "Saved Favorites"}</span>
          </div>
          <span className="text-xs font-bold text-[#102A43]">{favoriteIds.length}</span>
        </div>
      </div>

      {/* Technical Backend Status */}
      <div className="rounded-2xl bg-[#F4F6F8] border border-[#E1E6EC] p-4 flex items-center gap-3 text-xs text-[#486581]">
        <Database className="w-4 h-4 text-[#246BCE] shrink-0" />
        <span>
          {isSupabaseConfigured
            ? lang === "ar"
              ? "متصل بقاعدة بيانات Supabase الحية."
              : "Connected to live Supabase backend."
            : lang === "ar"
              ? "يعمل حالياً في الوضع التجريبي المحلي مع حفظ تلقائي (Offline-First). تم تضمين مخطط قاعدة البيانات في supabase/schema.sql للربط المباشر."
              : "Running in local Offline-First Demo Mode. Production PostgreSQL schema is ready at supabase/schema.sql."}
        </span>
      </div>
    </section>
  );
}
