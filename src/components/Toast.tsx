"use client";

import { useApp } from "@/context/AppContext";

const TONE_BG = {
  navy: "bg-[#102A43] text-white",
  emerald: "bg-[#159B72] text-white",
  amber: "bg-[#F2B544] text-[#102A43]",
  rose: "bg-[#D64545] text-white",
};

export function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  return (
    <div className="fixed bottom-20 lg:bottom-6 inset-x-0 z-[60] flex justify-center px-4 pointer-events-none">
      <div
        className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold shadow-float animate-sheet ${TONE_BG[toast.tone]}`}
      >
        {toast.text}
      </div>
    </div>
  );
}
