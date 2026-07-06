"use client";

import { useMemo, useState } from "react";
import { prompts, promptCategories } from "@/data/prompts";
import { DifficultyFilter, type DifficultyOption } from "./DifficultyFilter";
import { PromptCard } from "./PromptCard";
import { SearchBar } from "./SearchBar";

export function PromptLibrary() {
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<DifficultyOption>("전체");
  const [category, setCategory] = useState("전체");
  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return prompts.filter((item) => (difficulty === "전체" || item.difficulty === difficulty) && (category === "전체" || item.category === category) && (!keyword || [item.title, item.situation, item.body, item.category].join(" ").toLowerCase().includes(keyword)));
  }, [query, difficulty, category]);
  return (
    <div className="space-y-6">
      <section className="card p-5 sm:p-6"><div className="flex flex-col gap-4 xl:flex-row"><SearchBar value={query} onChange={setQuery} placeholder="공지문, 이메일, OCR, IF, COUNTIF, 보고서, PPT 검색" /><DifficultyFilter value={difficulty} onChange={setDifficulty} /></div><div className="mt-4 flex gap-2 overflow-x-auto pb-2">{["전체", ...promptCategories].map((item) => <button key={item} onClick={() => setCategory(item)} className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-extrabold ${category === item ? "bg-[#167a5a] text-white" : "bg-[#eef2f0] text-[#52645b]"}`}>{item}</button>)}</div></section>
      <p className="font-bold text-[#65736d]">{filtered.length}개의 프롬프트를 찾았습니다.</p>
      {filtered.length ? <div className="grid gap-5 xl:grid-cols-2">{filtered.map((prompt) => <PromptCard key={prompt.id} prompt={prompt} />)}</div> : <div className="card p-10 text-center"><p className="text-xl font-black">검색 결과가 없습니다</p><p className="mt-2 text-[#65736d]">검색어를 줄이거나 난이도를 ‘전체’로 바꿔보세요.</p></div>}
    </div>
  );
}
