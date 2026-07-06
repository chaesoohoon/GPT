"use client";

import { Search, X } from "lucide-react";

export function SearchBar({ value, onChange, placeholder = "검색어를 입력하세요" }: { value: string; onChange: (value: string) => void; placeholder?: string }) {
  return (
    <label className="relative block flex-1">
      <span className="sr-only">검색</span>
      <Search className="pointer-events-none absolute left-4 top-1/2 size-6 -translate-y-1/2 text-[#718078]" />
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="h-14 w-full rounded-2xl border border-[#cfd9d4] bg-white pl-13 pr-12 text-lg shadow-sm placeholder:text-[#8a958f]" />
      {value && <button type="button" onClick={() => onChange("")} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 hover:bg-[#edf2ef]" aria-label="검색어 지우기"><X className="size-5" /></button>}
    </label>
  );
}
