"use client";

import { useState } from "react";
import { Building2, X } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function SuggestBusinessModal() {
  const {
    lang,
    categories,
    cities,
    selectedCityId,
    suggestModalOpen,
    setSuggestModalOpen,
    addBusiness,
  } = useApp();

  const [nameAr, setNameAr] = useState("");
  const [categoryId, setCategoryId] = useState("health");
  const [subcategoryAr, setSubcategoryAr] = useState("");
  const [cityId, setCityId] = useState(selectedCityId);
  const [neighborhoodId, setNeighborhoodId] = useState(
    cities.find((c) => c.id === selectedCityId)?.neighborhoods[0]?.id || "riyadh"
  );
  const [addressAr, setAddressAr] = useState("");
  const [phone, setPhone] = useState("+249 ");
  const [workingHoursAr, setWorkingHoursAr] = useState("يومياً 8:00 ص – 9:00 م");
  const [descriptionAr, setDescriptionAr] = useState("");
  const [isEmergency, setIsEmergency] = useState(false);

  if (!suggestModalOpen) return null;

  const activeCity = cities.find((c) => c.id === cityId) || cities[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameAr.trim() || !addressAr.trim()) return;
    addBusiness({
      nameAr: nameAr.trim(),
      nameEn: nameAr.trim(),
      categoryId,
      subcategoryAr: subcategoryAr.trim() || "خدمة عامة",
      cityId,
      neighborhoodId,
      addressAr: addressAr.trim(),
      phone: phone.trim(),
      whatsapp: phone.trim(),
      workingHoursAr: workingHoursAr.trim(),
      descriptionAr: descriptionAr.trim() || "منشأة مقترحة من المجتمع (بيانات تجريبية).",
      isEmergency,
    });
    setNameAr("");
    setAddressAr("");
    setDescriptionAr("");
    setSuggestModalOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#102A43]/45 backdrop-blur-[2px]"
      onClick={() => setSuggestModalOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-lg max-h-[90dvh] overflow-y-auto bg-white rounded-t-[28px] sm:rounded-[28px] p-5 shadow-float animate-sheet"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#246BCE]" />
            <h2 className="text-base font-bold text-[#102A43]">
              {lang === "ar" ? "اقترح منشأة جديدة" : "Suggest a New Business"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setSuggestModalOpen(false)}
            className="w-8 h-8 rounded-full bg-[#F4F6F8] flex items-center justify-center text-[#486581]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="font-semibold text-[#102A43] block mb-1">
              {lang === "ar" ? "اسم المنشأة *" : "Business Name *"}
            </label>
            <input
              required
              value={nameAr}
              onChange={(e) => setNameAr(e.target.value)}
              placeholder={lang === "ar" ? "مثال: صيدلية الأمل الحديثة" : "e.g. Al-Amal Pharmacy"}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E2EC] outline-none focus:border-[#246BCE]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="font-semibold text-[#102A43] block mb-1">
                {lang === "ar" ? "القسم" : "Category"}
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D9E2EC] bg-white outline-none focus:border-[#246BCE]"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {lang === "ar" ? c.nameAr : c.nameEn}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-semibold text-[#102A43] block mb-1">
                {lang === "ar" ? "التخصص / الخدمة" : "Subcategory"}
              </label>
              <input
                value={subcategoryAr}
                onChange={(e) => setSubcategoryAr(e.target.value)}
                placeholder={lang === "ar" ? "صيدلية، مخبز..." : "Pharmacy, bakery..."}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D9E2EC] outline-none focus:border-[#246BCE]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="font-semibold text-[#102A43] block mb-1">
                {lang === "ar" ? "المدينة" : "City"}
              </label>
              <select
                value={cityId}
                onChange={(e) => {
                  const next = e.target.value;
                  setCityId(next);
                  const found = cities.find((c) => c.id === next);
                  if (found?.neighborhoods[0]) setNeighborhoodId(found.neighborhoods[0].id);
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D9E2EC] bg-white outline-none focus:border-[#246BCE]"
              >
                {cities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {lang === "ar" ? c.nameAr : c.nameEn}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-semibold text-[#102A43] block mb-1">
                {lang === "ar" ? "الحي" : "Neighborhood"}
              </label>
              <select
                value={neighborhoodId}
                onChange={(e) => setNeighborhoodId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D9E2EC] bg-white outline-none focus:border-[#246BCE]"
              >
                {activeCity.neighborhoods.map((n) => (
                  <option key={n.id} value={n.id}>
                    {lang === "ar" ? n.nameAr : n.nameEn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="font-semibold text-[#102A43] block mb-1">
              {lang === "ar" ? "العنوان التفصيلي *" : "Address *"}
            </label>
            <input
              required
              value={addressAr}
              onChange={(e) => setAddressAr(e.target.value)}
              placeholder={lang === "ar" ? "اسم الشارع أو معلم قريب" : "Street or nearby landmark"}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E2EC] outline-none focus:border-[#246BCE]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="font-semibold text-[#102A43] block mb-1">
                {lang === "ar" ? "رقم الهاتف (سوداني)" : "Phone (Sudan)"}
              </label>
              <input
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+249 9X XXX XXXX"
                className="w-full px-3 py-2.5 rounded-xl border border-[#D9E2EC] outline-none focus:border-[#246BCE]"
              />
            </div>
            <div>
              <label className="font-semibold text-[#102A43] block mb-1">
                {lang === "ar" ? "ساعات العمل" : "Working hours"}
              </label>
              <input
                value={workingHoursAr}
                onChange={(e) => setWorkingHoursAr(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D9E2EC] outline-none focus:border-[#246BCE]"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-[#102A43] block mb-1">
              {lang === "ar" ? "وصف مختصر" : "Description"}
            </label>
            <textarea
              rows={2}
              value={descriptionAr}
              onChange={(e) => setDescriptionAr(e.target.value)}
              placeholder={lang === "ar" ? "الخدمات المتاحة وملاحظات الوصول..." : "Services offered..."}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E2EC] outline-none focus:border-[#246BCE] resize-none"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer select-none text-[#102A43]">
            <input
              type="checkbox"
              checked={isEmergency}
              onChange={(e) => setIsEmergency(e.target.checked)}
              className="rounded border-[#D9E2EC]"
            />
            <span>{lang === "ar" ? "تقدم خدمات طوارئ" : "Provides emergency services"}</span>
          </label>

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-[#102A43] hover:bg-[#1B3B5A] text-white text-sm font-bold transition-colors"
          >
            {lang === "ar" ? "إرسال للمراجعة" : "Submit for Review"}
          </button>
        </form>
      </div>
    </div>
  );
}
