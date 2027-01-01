"use client";

import { useState } from "react";

export default function PromoBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="mx-auto max-w-6xl px-6 pb-10">
      <div className="flex items-center justify-between rounded-lg bg-orange-400 px-5 py-3 text-sm font-medium text-black">
        <span>First ride free. Valid within 14 days of signup.</span>
        <button
          type="button"
          onClick={() => setIsVisible(false)}
          aria-label="Close offer banner"
          className="font-bold hover:opacity-70"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
