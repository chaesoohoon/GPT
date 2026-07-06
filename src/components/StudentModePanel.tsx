"use client";

import { CircleHelp, ClipboardCheck, PenLine } from "lucide-react";
import type { Lesson } from "@/types";
import { fieldGuides } from "@/data/fieldGuides";
import { Checklist } from "./Checklist";
import { CopyButton } from "./CopyButton";
import { NoteBox } from "./NoteBox";

export function StudentModePanel({ lesson }: { lesson: Lesson }) {
  const mainSteps = lesson.steps.slice(0, 3);
  const guide = fieldGuides[lesson.id];
  return (
    <div className="space-y-6">
      <section className="rounded-[1.6rem] bg-[#173c31] p-6 text-white sm:p-8"><p className="text-[#a9d8c7] font-bold">오늘 할 일 · {lesson.id}회차</p><h2 className="mt-2 text-3xl font-black tracking-[-0.04em]">{lesson.title}</h2><p className="mt-4 text-lg text-[#d8eee5]">{lesson.goal}</p><div className="mt-5 flex flex-wrap gap-2">{lesson.outcomes.map((item) => <span key={item} className="rounded-full bg-white/10 px-3 py-1.5 font-bold">✓ {item}</span>)}</div></section>
      <section className="rounded-3xl border-2 border-[#91ccb0] bg-[#ebf9f2] p-5 sm:p-7"><p className="text-sm font-black tracking-wider text-[#167a5a]">수강생용 쉬운 설명</p><h3 className="section-title mt-1 text-[#134d39]">이 세 문장만 먼저 읽어보세요</h3><div className="mt-5 grid gap-3">{guide.studentExplanation.map((text, index) => <div key={text} className="flex gap-4 rounded-2xl bg-white p-4 text-lg font-bold text-[#315b4b]"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#167a5a] text-white">{index + 1}</span>{text}</div>)}</div></section>
      <section><h3 className="section-title mb-5 flex items-center gap-3"><ClipboardCheck className="size-7 text-[#167a5a]" /> 먼저 이 3단계를 따라 하세요</h3><div className="grid gap-4 lg:grid-cols-3">{mainSteps.map((step, index) => <article key={step.title} className="card p-5"><span className="grid size-14 place-items-center rounded-2xl bg-[#e5f5ee] text-2xl font-black text-[#116344]">{index + 1}</span><h4 className="mt-4 text-xl font-black">{step.title}</h4><p className="mt-2 text-[#596b62]">{step.description}</p></article>)}</div></section>
      <section><h3 className="section-title mb-5">복사해서 쓸 프롬프트</h3><div className="space-y-4">{lesson.prompts.map((prompt) => <article key={prompt.title} className="card p-5 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-3"><h4 className="text-xl font-black">{prompt.title}</h4><CopyButton text={prompt.body} /></div><div className="prompt-box mt-4">{prompt.body}</div></article>)}</div></section>
      <section className="rounded-2xl border border-[#c9bde7] bg-[#f7f4fd] p-5 sm:p-6"><h3 className="section-title flex items-center gap-3 text-[#574081]"><PenLine className="size-7" /> 내가 만든 결과물 적는 칸</h3><p className="mt-2 text-[#695b83]">아래 ‘내 메모’에 완성한 문장, 함수 또는 문서 위치를 적어두세요.</p></section>
      <NoteBox lessonId={`student-${lesson.id}`} />
      <Checklist lessonId={`student-${lesson.id}`} items={lesson.checklist} title="완료 체크" />
      <section className="card p-5 sm:p-6"><h3 className="section-title flex items-center gap-3"><CircleHelp className="size-7 text-[#5573a9]" /> 어려울 때 보는 도움말</h3><div className="mt-4 space-y-3">{lesson.faq.map((item) => <details key={item.question} className="rounded-xl border border-[#dbe2de] p-4"><summary className="cursor-pointer font-black">{item.question}</summary><p className="mt-2 text-[#52645b]">{item.answer}</p></details>)}</div></section>
    </div>
  );
}
