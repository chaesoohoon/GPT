import { GraduationCap, MessageSquareQuote, Presentation, UsersRound } from "lucide-react";
import type { Lesson } from "@/types";
import type { FieldGuide } from "@/data/fieldGuides";

export function LessonAudiencePanels({ lesson, guide }: { lesson: Lesson; guide: FieldGuide }) {
  return (
    <section className="grid gap-5 xl:grid-cols-2">
      <article className="overflow-hidden rounded-3xl border-2 border-[#a9cfe5] bg-[#eef8fd] shadow-sm">
        <div className="flex items-center gap-3 bg-[#dcedf7] px-5 py-4 sm:px-7">
          <span className="grid size-12 place-items-center rounded-2xl bg-[#226a96] text-white"><Presentation className="size-7" /></span>
          <div><p className="text-sm font-black tracking-wider text-[#28688f]">강사용</p><h2 className="section-title text-[#123f5b]">그대로 읽어도 되는 진행 멘트</h2></div>
        </div>
        <div className="space-y-4 p-5 sm:p-7">
          {lesson.teacherScript.map((script, index) => (
            <blockquote key={script} className="rounded-2xl border border-[#c5dfea] bg-white p-5 text-lg font-bold text-[#234e66]">
              <span className="mb-2 flex items-center gap-2 text-sm font-black text-[#2c739d]"><MessageSquareQuote className="size-5" /> 멘트 {index + 1}</span>
              “{script}”
            </blockquote>
          ))}
          <div className="rounded-2xl bg-[#173f59] p-5 text-white"><p className="flex items-center gap-2 font-black text-[#bfe4f7]"><UsersRound className="size-5" /> 현장 운영 팁</p><ul className="mt-3 space-y-2">{guide.fieldTips.map((tip) => <li key={tip}>• {tip}</li>)}</ul></div>
        </div>
      </article>

      <article className="overflow-hidden rounded-3xl border-2 border-[#9fd5bd] bg-[#eefaf4] shadow-sm">
        <div className="flex items-center gap-3 bg-[#d9f0e5] px-5 py-4 sm:px-7">
          <span className="grid size-12 place-items-center rounded-2xl bg-[#167a5a] text-white"><GraduationCap className="size-7" /></span>
          <div><p className="text-sm font-black tracking-wider text-[#167a5a]">수강생용</p><h2 className="section-title text-[#124c39]">화면에 보여줄 쉬운 설명</h2></div>
        </div>
        <div className="space-y-4 p-5 sm:p-7">
          {guide.studentExplanation.map((text, index) => (
            <div key={text} className="flex gap-4 rounded-2xl border border-[#c4e4d4] bg-white p-5">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#167a5a] text-lg font-black text-white">{index + 1}</span>
              <p className="text-lg font-bold leading-relaxed text-[#285646]">{text}</p>
            </div>
          ))}
          <div className="rounded-2xl border-2 border-dashed border-[#72b494] bg-white p-5"><p className="font-black text-[#176348]">함께 말해볼 질문</p><ul className="mt-3 space-y-2 text-lg font-semibold">{guide.classQuestions.map((question) => <li key={question}>Q. {question}</li>)}</ul></div>
        </div>
      </article>
    </section>
  );
}
