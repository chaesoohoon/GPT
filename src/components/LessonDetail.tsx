import Link from "next/link";
import { AlertTriangle, ArrowLeft, ArrowRight, BookCheck, Boxes, CheckSquare2, ChevronDown, ClipboardList, Clock3, GraduationCap, HelpCircle, Lightbulb, PackageCheck, PencilLine, ShieldAlert, Sparkles, Target, Wrench } from "lucide-react";
import type { Lesson } from "@/types";
import { fieldGuides } from "@/data/fieldGuides";
import { Checklist } from "./Checklist";
import { CopyButton } from "./CopyButton";
import { FeaturedPracticeBoard } from "./FeaturedPracticeBoard";
import { LessonAudiencePanels } from "./LessonAudiencePanels";
import { NoteBox } from "./NoteBox";
import { Timer } from "./Timer";

export function LessonDetail({ lesson }: { lesson: Lesson }) {
  const guide = fieldGuides[lesson.id];
  const totalMinutes = lesson.steps.reduce((sum, step) => sum + step.minutes, 0);

  return (
    <div className="mx-auto max-w-[1240px] space-y-8">
      <nav className="flex items-center gap-2 text-sm font-bold text-[#687770]" aria-label="현재 위치"><Link href="/lessons" className="hover:text-[#167a5a]">전체 커리큘럼</Link><span>/</span><span>{lesson.id}회차</span></nav>
      <header className="relative overflow-hidden rounded-[1.8rem] bg-[#173c31] p-6 text-white shadow-xl sm:p-9 lg:p-10">
        <div className="absolute -right-12 -top-16 size-56 rounded-full border-[28px] border-white/5" />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-white/15 px-4 py-2 font-black">{lesson.id}회차</span><span className="flex items-center gap-2 rounded-full bg-[#f4c95d] px-4 py-2 font-black text-[#4d3b08]"><Clock3 className="size-5" />{lesson.duration}</span></div>
          <h1 className="mt-5 max-w-5xl text-3xl font-black leading-tight tracking-[-0.045em] sm:text-5xl">{lesson.title}</h1>
          <p className="mt-4 max-w-4xl text-lg font-semibold text-[#d8eee5] sm:text-xl">{lesson.summary}</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-4"><p className="text-sm font-bold text-[#a9d8c7]">오늘 진행</p><p className="mt-1 text-2xl font-black">{lesson.steps.length}단계 · {totalMinutes}분</p></div>
            <div className="rounded-2xl bg-white/10 p-4"><p className="text-sm font-bold text-[#a9d8c7]">복사 프롬프트</p><p className="mt-1 text-2xl font-black">{lesson.prompts.length}개</p></div>
            <div className="rounded-2xl bg-white/10 p-4"><p className="text-sm font-bold text-[#a9d8c7]">완성 결과물</p><p className="mt-1 text-2xl font-black">{lesson.outcomes.length}개</p></div>
          </div>
        </div>
      </header>
      <Timer />

      <section className="grid gap-5 md:grid-cols-2">
        <div className="card border-2 p-5 sm:p-7"><h2 className="section-title flex items-center gap-3"><Target className="size-8 text-[#167a5a]" /> 수업 목표</h2><p className="mt-4 text-lg font-semibold text-[#4f6259] sm:text-xl">{lesson.goal}</p></div>
        <div className="card border-2 p-5 sm:p-7"><h2 className="section-title flex items-center gap-3"><PackageCheck className="size-8 text-[#b97914]" /> 오늘 만들 결과물</h2><ul className="mt-4 space-y-3">{lesson.outcomes.map((item) => <li key={item} className="flex gap-3 text-lg font-bold"><CheckSquare2 className="mt-1 size-6 shrink-0 text-[#30a074]" />{item}</li>)}</ul></div>
      </section>

      <LessonAudiencePanels lesson={lesson} guide={guide} />

      <FeaturedPracticeBoard lessonId={lesson.id} />

      <section className="card p-5 sm:p-7">
        <h2 className="section-title flex items-center gap-3"><Boxes className="size-7 text-[#6e55a7]" /> 준비물</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">{lesson.materials.map((item) => <div key={item} className="flex items-center gap-3 rounded-xl bg-[#f5f3fa] p-4 font-bold text-[#51436e]"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-sm">✓</span>{item}</div>)}</div>
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="eyebrow">STEP BY STEP</p><h2 className="section-title mt-1 flex items-center gap-3"><ClipboardList className="size-8 text-[#167a5a]" /> 따라 하기 순서</h2></div><strong className="rounded-full bg-white px-4 py-2 text-lg text-[#3f5c50] shadow-sm">총 {totalMinutes}분</strong></div>
        <div className="space-y-4">{lesson.steps.map((step, index) => <article key={step.title} className="card flex gap-4 p-5 sm:gap-6 sm:p-6"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#173c31] text-xl font-black text-white sm:size-14">{index + 1}</span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-3"><h3 className="text-xl font-black">{step.title}</h3><span className="rounded-full bg-[#fff3d7] px-3 py-1 text-sm font-extrabold text-[#8e6110]">{step.minutes}분</span></div><p className="mt-2 text-[#5c6c64]">{step.description}</p>{step.tip && <p className="mt-3 flex gap-2 rounded-lg bg-[#eef8f4] p-3 text-sm font-bold text-[#25664e]"><Lightbulb className="size-5 shrink-0" />{step.tip}</p>}</div></article>)}</div>
      </section>

      <section className="card p-5 sm:p-7">
        <h2 className="section-title flex items-center gap-3"><Wrench className="size-7 text-[#b45d2b]" /> 실습 예제</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">{lesson.exercises.map((exercise) => <article key={exercise.title} className="rounded-2xl border border-[#eadbcf] bg-[#fffaf6] p-5"><h3 className="text-xl font-black text-[#8a461f]">{exercise.title}</h3><p className="mt-3"><strong>상황:</strong> {exercise.situation}</p><p className="mt-2"><strong>할 일:</strong> {exercise.task}</p></article>)}</div>
      </section>

      <section>
        <div className="mb-5"><p className="eyebrow">COPY & PASTE</p><h2 className="section-title mt-1 flex items-center gap-3"><Sparkles className="size-7 text-[#6e55a7]" /> 복사용 ChatGPT 프롬프트</h2></div>
        <div className="space-y-4">{lesson.prompts.map((prompt, index) => <article key={`${prompt.title}-${index}`} className="card p-5 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-black"><span className="mr-2 text-[#167a5a]">{index + 1}.</span>{prompt.title}</h3><CopyButton text={prompt.body} /></div><div className="prompt-box mt-4">{prompt.body}</div></article>)}</div>
      </section>

      <section className="space-y-3">
        <h2 className="section-title flex items-center gap-3"><BookCheck className="size-7 text-[#b97914]" /> 예상 결과물 예시</h2>
        {lesson.expectedResults.map((result) => <details key={result.title} className="group card overflow-hidden"><summary className="flex min-h-17 cursor-pointer list-none items-center gap-3 px-5 py-4 font-black sm:px-6"><span className="grid size-9 place-items-center rounded-xl bg-[#fff2cf] text-[#9a6915]">✓</span>{result.title}<span className="ml-auto text-sm text-[#7b8781]">예시 보기</span><ChevronDown className="size-5 transition group-open:rotate-180" /></summary><pre className="mx-5 mb-5 whitespace-pre-wrap rounded-xl bg-[#f7f7f5] p-4 font-sans text-[16px] leading-relaxed sm:mx-6 sm:mb-6">{result.content}</pre></details>)}
      </section>

      <section className="rounded-3xl border-2 border-[#84c4a6] bg-[#eaf8f1] p-5 sm:p-8"><div className="flex items-start gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#167a5a] text-white"><PencilLine className="size-7" /></span><div><p className="text-sm font-black tracking-wider text-[#167a5a]">직접 해보기</p><h2 className="section-title text-[#155b42]">수강생 실습 과제</h2><p className="mt-4 text-lg font-bold leading-relaxed text-[#325f4e] sm:text-xl">{lesson.studentTask}</p></div></div></section>

      <Checklist lessonId={lesson.id} items={lesson.checklist} />

      <section className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#f0c9ac] bg-[#fff5ed] p-5 sm:p-6"><h2 className="section-title flex items-center gap-3 text-[#9b451e]"><AlertTriangle className="size-7" /> 주의사항</h2><ul className="mt-4 space-y-3">{lesson.cautions.map((item) => <li key={item} className="flex gap-2 font-semibold text-[#7a4127]"><ShieldAlert className="mt-1 size-5 shrink-0" />{item}</li>)}</ul></div>
        <div className="card p-5 sm:p-6"><h2 className="section-title flex items-center gap-3"><HelpCircle className="size-7 text-[#5573a9]" /> 어려울 때 도움말</h2><div className="mt-4 space-y-3">{lesson.faq.map((item) => <details key={item.question} className="rounded-xl border border-[#dbe2de] p-4"><summary className="cursor-pointer font-black">{item.question}</summary><p className="mt-2 text-[#52645b]">{item.answer}</p></details>)}</div></div>
      </section>

      <NoteBox lessonId={lesson.id} />
      <section className="rounded-2xl bg-[#263b54] p-5 text-white sm:p-7"><div className="flex items-start gap-4"><GraduationCap className="mt-1 size-8 shrink-0 text-[#a9d5ff]" /><div><p className="text-sm font-black tracking-wider text-[#a9d5ff]">다음 회차 예고</p><p className="mt-2 text-xl font-bold">{lesson.nextPreview}</p></div></div></section>
      <nav className="flex flex-col gap-3 sm:flex-row sm:justify-between no-print">
        {lesson.id > 1 ? <Link href={`/lessons/${lesson.id - 1}`} className="btn-secondary"><ArrowLeft className="size-5" /> 이전 회차</Link> : <span />}
        {lesson.id < 10 ? <Link href={`/lessons/${lesson.id + 1}`} className="btn-primary">다음 회차 <ArrowRight className="size-5" /></Link> : <Link href="/final-project" className="btn-primary">종합 실습 화면 <ArrowRight className="size-5" /></Link>}
      </nav>
    </div>
  );
}
