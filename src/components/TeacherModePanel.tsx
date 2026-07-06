import { AlertTriangle, Clock3, HelpCircle, Lightbulb, MessageSquareQuote, ShieldCheck, UsersRound } from "lucide-react";
import type { Lesson } from "@/types";
import { fieldGuides } from "@/data/fieldGuides";

export function TeacherModePanel({ lesson }: { lesson: Lesson }) {
  const guide = fieldGuides[lesson.id];
  return (
    <div className="space-y-6">
      <section className="card overflow-hidden"><div className="bg-[#173c31] p-5 text-white sm:p-6"><p className="font-bold text-[#a9d8c7]">{lesson.id}회차 · {lesson.duration}</p><h2 className="mt-1 text-2xl font-black sm:text-3xl">{lesson.title}</h2></div><div className="p-5 sm:p-6"><h3 className="mb-4 flex items-center gap-2 text-xl font-black"><Clock3 className="size-6 text-[#167a5a]" /> 시간 배분과 진행 순서</h3><div className="space-y-3">{lesson.steps.map((step, index) => <div key={step.title} className="flex items-center gap-3 rounded-xl bg-[#f4f7f5] p-3"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white font-black text-[#167a5a]">{index + 1}</span><span className="font-bold">{step.title}</span><span className="ml-auto whitespace-nowrap rounded-full bg-[#e5f5ee] px-3 py-1 text-sm font-black text-[#116344]">{step.minutes}분</span></div>)}</div></div></section>
      <section className="rounded-2xl border border-[#b7d5e8] bg-[#edf7fc] p-5 sm:p-6"><h3 className="section-title flex items-center gap-3 text-[#154e71]"><MessageSquareQuote className="size-7" /> 강사가 말할 설명 멘트</h3><div className="mt-4 space-y-3">{lesson.teacherScript.map((item) => <p key={item} className="rounded-xl bg-white/80 p-4 font-semibold text-[#244d66]">“{item}”</p>)}</div></section>
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card p-5 sm:p-6"><h3 className="text-xl font-black flex items-center gap-2"><UsersRound className="size-6 text-[#8b5ba7]" /> 수강생이 어려워할 부분</h3><ul className="mt-4 space-y-3">{lesson.difficulties.map((item) => <li key={item} className="rounded-xl bg-[#f7f2fa] p-3 font-semibold text-[#60466f]">• {item}</li>)}</ul></section>
        <section className="card p-5 sm:p-6"><h3 className="text-xl font-black flex items-center gap-2"><Lightbulb className="size-6 text-[#b97914]" /> 쉬운 설명과 현장 팁</h3><ul className="mt-4 space-y-3">{[...lesson.easyExplanations, ...guide.fieldTips].map((item) => <li key={item} className="rounded-xl bg-[#fff8e9] p-3 font-semibold text-[#76571e]">“{item}”</li>)}</ul></section>
      </div>
      <section className="rounded-2xl border-2 border-[#9fd5bd] bg-[#eefaf4] p-5 sm:p-6"><h3 className="text-xl font-black text-[#145b42]">수업 중 함께 물어볼 질문</h3><div className="mt-4 grid gap-3 md:grid-cols-2">{guide.classQuestions.map((question) => <p key={question} className="rounded-xl bg-white p-4 text-lg font-bold text-[#295d49]">Q. {question}</p>)}</div></section>
      <section className="rounded-2xl border border-[#f0c3a5] bg-[#fff3e9] p-5 sm:p-6"><h3 className="text-xl font-black flex items-center gap-2 text-[#963f18]"><AlertTriangle className="size-6" /> 주의사항</h3><ul className="mt-4 space-y-2 text-[#754029]">{lesson.cautions.map((item) => <li key={item} className="font-semibold">• {item}</li>)}</ul><div className="mt-5 rounded-xl bg-white/80 p-4"><p className="flex items-center gap-2 font-black text-[#8b3f20]"><ShieldCheck className="size-5" /> 개인정보 보호 안내 멘트</p><p className="mt-2 font-semibold">“오늘 실습에는 가짜 이름과 가짜 자료만 사용합니다. 주민등록번호, 계좌 비밀번호, 병원 기록, 회사 내부자료는 ChatGPT에 입력하지 마세요. 회의 녹음은 참석자 동의가 있을 때만 사용합니다.”</p></div></section>
      <section className="card p-5 sm:p-6"><h3 className="section-title flex items-center gap-3"><HelpCircle className="size-7 text-[#5573a9]" /> 자주 나오는 질문과 답변</h3><div className="mt-4 divide-y divide-[#e0e6e3]">{lesson.faq.map((item) => <div key={item.question} className="py-4"><p className="font-black text-[#284d6a]">Q. {item.question}</p><p className="mt-2 text-[#52645b]">A. {item.answer}</p></div>)}</div></section>
    </div>
  );
}
