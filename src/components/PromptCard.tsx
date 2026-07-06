import { Gauge, MessageSquareText } from "lucide-react";
import type { PromptItem } from "@/types";
import { CopyButton } from "./CopyButton";

const difficultyStyle = { "쉬움": "bg-emerald-50 text-emerald-700", "보통": "bg-amber-50 text-amber-700", "실무": "bg-violet-50 text-violet-700" };
export function PromptCard({ prompt }: { prompt: PromptItem }) {
  return (
    <article className="card flex h-full flex-col p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#e7f4ee] px-3 py-1 text-sm font-extrabold text-[#176449]">{prompt.category}</span>
        <span className={`flex items-center gap-1 rounded-full px-3 py-1 text-sm font-extrabold ${difficultyStyle[prompt.difficulty]}`}><Gauge className="size-4" /> {prompt.difficulty}</span>
        <span className="ml-auto text-sm font-bold text-[#6b7a73]">추천 {prompt.lesson}회차</span>
      </div>
      <h2 className="text-xl font-black tracking-[-0.03em]">{prompt.title}</h2>
      <p className="mt-2 flex gap-2 text-[15px] text-[#65736d]"><MessageSquareText className="mt-1 size-4 shrink-0" /> {prompt.situation}</p>
      <div className="prompt-box my-5 flex-1 text-[16px]">{prompt.body}</div>
      <CopyButton text={prompt.body} />
    </article>
  );
}
