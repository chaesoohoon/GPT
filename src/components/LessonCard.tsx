import Link from "next/link";
import { ArrowRight, Clock3, Target } from "lucide-react";
import type { Lesson } from "@/types";

export function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <div className="h-2 bg-gradient-to-r from-[#167a5a] to-[#5fb792]" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="grid size-12 place-items-center rounded-2xl bg-[#e5f5ee] text-xl font-black text-[#116344]">{lesson.id}</span>
          <span className="flex items-center gap-2 rounded-full bg-[#f3f5f4] px-3 py-1.5 text-sm font-extrabold text-[#5d6b64]"><Clock3 className="size-4" />{lesson.duration}</span>
        </div>
        <h2 className="text-2xl font-black leading-snug tracking-[-0.04em] group-hover:text-[#116344]">{lesson.title}</h2>
        <p className="mt-3 flex gap-2 text-[#5b6d64]"><Target className="mt-1.5 size-5 shrink-0 text-[#2f8b69]" />{lesson.goal}</p>
        <div className="my-5 border-t border-[#e3e8e5]" />
        <div><p className="text-sm font-black text-[#77847e]">핵심 실습</p><p className="mt-1 font-semibold">{lesson.exercises.map((item) => item.title).join(" · ")}</p></div>
        <div className="mt-4"><p className="text-sm font-black text-[#77847e]">최종 결과물</p><p className="mt-1 text-[#52645b]">{lesson.outcomes.join(" · ")}</p></div>
        <Link href={`/lessons/${lesson.id}`} className="btn-primary mt-6 w-full">수업 보기 <ArrowRight className="size-5" /></Link>
      </div>
    </article>
  );
}
