"use client";

import type { Difficulty } from "@/types";

export type DifficultyOption = "전체" | Difficulty;
const options: DifficultyOption[] = ["전체", "쉬움", "보통", "실무"];

export function DifficultyFilter({ value, onChange }: { value: DifficultyOption; onChange: (value: DifficultyOption) => void }) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="난이도 필터">
      {options.map((option) => <button key={option} type="button" onClick={() => onChange(option)} className={`min-h-12 rounded-xl px-5 font-extrabold ${value === option ? "bg-[#173c31] text-white" : "border border-[#cfd9d4] bg-white text-[#4c5f56] hover:bg-[#f1f6f3]"}`}>{option}</button>)}
    </div>
  );
}
