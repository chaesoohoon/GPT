"use client";

import { ChevronDown, FileInput, Sparkles } from "lucide-react";
import type { ExampleItem } from "@/types";
import { CopyButton } from "./CopyButton";

export function ExampleCard({ example }: { example: ExampleItem }) {
  return (
    <article className="card overflow-hidden">
      <div className="border-b border-[#e0e6e3] p-5 sm:p-6">
        <span className="rounded-full bg-[#e9f2f8] px-3 py-1 text-sm font-extrabold text-[#285c7d]">{example.category}</span>
        <h2 className="mt-3 text-2xl font-black tracking-[-0.035em]">{example.title}</h2>
        <div className="mt-3 flex flex-wrap gap-2">{example.tags.map((tag) => <span key={tag} className="rounded-lg bg-[#f3f5f4] px-2 py-1 text-sm font-bold text-[#68766f]">#{tag}</span>)}</div>
      </div>
      <div className="grid gap-5 p-5 sm:p-6 xl:grid-cols-2">
        <section><h3 className="mb-2 flex items-center gap-2 font-black text-[#38556b]"><FileInput className="size-5" /> 원본 자료</h3><pre className="prompt-box min-h-44 overflow-x-auto font-sans text-[15px]">{example.original}</pre></section>
        <section><div className="mb-2 flex items-center justify-between gap-3"><h3 className="font-black text-[#176449]">ChatGPT에 입력할 프롬프트</h3><CopyButton text={example.prompt} label="복사" /></div><div className="prompt-box min-h-44 text-[15px]">{example.prompt}</div></section>
      </div>
      <details className="group border-t border-[#e0e6e3] bg-[#fbfcfb]">
        <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-5 font-black text-[#6c4d10] sm:px-6"><Sparkles className="size-5 text-[#c98719]" /> 예상 결과물 보기 <ChevronDown className="ml-auto size-5 transition group-open:rotate-180" /></summary>
        <pre className="mx-5 mb-5 whitespace-pre-wrap rounded-xl border border-[#eeddb7] bg-[#fffaf0] p-4 font-sans text-[16px] sm:mx-6 sm:mb-6">{example.result}</pre>
      </details>
    </article>
  );
}
