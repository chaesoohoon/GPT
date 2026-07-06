"use client";

import { useMemo, useState } from "react";
import { exampleCategories, examples } from "@/data/examples";
import { ExampleCard } from "./ExampleCard";
import { SearchBar } from "./SearchBar";

export function ExampleLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("전체");
  const filtered = useMemo(() => { const keyword = query.trim().toLowerCase(); return examples.filter((item) => (category === "전체" || item.category === category) && (!keyword || [item.title, item.original, item.prompt, item.result, ...item.tags].join(" ").toLowerCase().includes(keyword))); }, [query, category]);
  return <div className="space-y-6"><section className="card p-5 sm:p-6"><SearchBar value={query} onChange={setQuery} placeholder="공지문, 이메일, OCR, 회의록, 엑셀, 보고서, PPT 검색" /><div className="mt-4 flex gap-2 overflow-x-auto pb-2">{["전체", ...exampleCategories].map((item) => <button key={item} onClick={() => setCategory(item)} className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-extrabold ${category === item ? "bg-[#173c31] text-white" : "bg-[#eef2f0] text-[#52645b]"}`}>{item}</button>)}</div></section><p className="font-bold text-[#65736d]">{filtered.length}개의 예제자료</p>{filtered.length ? <div className="space-y-6">{filtered.map((example) => <ExampleCard key={example.id} example={example} />)}</div> : <div className="card p-10 text-center font-bold">검색 결과가 없습니다.</div>}</div>;
}
