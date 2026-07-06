"use client";

import { ArrowDown, Award, CheckCircle2, ChevronDown, Circle, Clock3, FileCheck2, Flag, LayoutDashboard, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Checklist } from "./Checklist";
import { CopyButton } from "./CopyButton";
import { NoteBox } from "./NoteBox";

const flow = [
  { phase: "자료 읽기", minutes: 10, title: "이미지에서 OCR로 글자 추출", output: "교육 안내 텍스트", prompt: "첨부한 이미지 속 교육 안내 내용을 텍스트로 추출해줘. 오탈자가 있으면 자연스럽게 수정하고, 수정한 부분은 따로 알려줘. 읽기 어려운 곳은 추측하지 말고 [확인 필요]로 표시해줘.", example: "교육명: ChatGPT 사무활용 기초\n일시: 7월 15일 오전 10시\n장소: 3층 컴퓨터실\n준비물: 노트북, 필기도구", check: "원본 이미지와 날짜·장소를 대조했나요?" },
  { phase: "자료 읽기", minutes: 10, title: "추출 내용을 표로 정리", output: "항목·내용·비고 표", prompt: "위 내용을 엑셀에 붙여넣기 좋은 표로 정리해줘. 열은 항목, 내용, 비고로 만들어줘. 날짜와 장소는 원문 그대로 유지해줘.", example: "항목 | 내용 | 비고\n교육명 | ChatGPT 사무활용 기초 | -\n일시 | 7월 15일 오전 10시 | 원본 확인\n장소 | 3층 컴퓨터실 | -", check: "엑셀에 붙였을 때 세 열로 나뉘나요?" },
  { phase: "회의 정리", minutes: 20, title: "회의 음성을 회의록으로 정리", output: "회의록·담당자별 할 일", prompt: "첨부한 회의 음성 내용을 전사하고 회의록 형식으로 정리해줘. 회의명, 주요 안건, 논의 내용, 결정 사항을 나누고 담당자별 할 일을 표로 정리해줘. 불명확한 정보는 ‘확인 필요’로 표시해줘.", example: "결정: 블로그·카카오톡 채널 홍보, 다음 주 카드뉴스 완성\n김대리 | 블로그 글 작성 | 마감 확인 필요\n이과장 | 카드뉴스 제작 | 다음 주\n박팀장 | 예산 확인 | 마감 확인 필요", check: "담당자와 마감일을 음성 원본에서 확인했나요?" },
  { phase: "계산·분석", minutes: 15, title: "엑셀 함수로 핵심 수치 계산", output: "참석자·평균 만족도·입금 완료 수", prompt: "엑셀에서 참석여부가 C2:C6, 만족도가 D2:D6, 입금여부가 E2:E6에 있어. ‘참석’인 사람 수, 참석자의 평균 만족도, ‘완료’인 사람 수를 구하는 함수를 각각 알려줘. 초보자가 알 수 있게 설명해줘.", example: "참석자: =COUNTIF(C2:C6,\"참석\")\n참석자 평균: =AVERAGEIF(C2:C6,\"참석\",D2:D6)\n입금 완료: =COUNTIF(E2:E6,\"완료\")", check: "함수 범위와 결과를 손계산으로 검산했나요?" },
  { phase: "문서 만들기", minutes: 20, title: "분석 결과를 보고서로 작성", output: "교육 결과 보고서", prompt: "위 만족도 분석 결과를 바탕으로 교육 결과 보고서를 작성해줘. 교육 개요, 참여 현황, 주요 반응, 개선 의견, 향후 운영 방향으로 정리해줘. 모든 숫자는 제공한 자료만 사용하고 없는 사실은 만들지 마.", example: "참석자 4명의 평균 만족도는 4.25점이었다. 쉬운 설명과 즉시 활용 가능성이 장점으로 나타났으며, 실습 시간 확대와 진행 속도 조절 의견이 있었다. 다음 운영에서는 단계별 반복 시간을 늘릴 필요가 있다.", check: "보고서의 모든 숫자에 원자료가 있나요?" },
  { phase: "발표 준비", minutes: 15, title: "보고서를 PPT 7장으로 변환", output: "슬라이드 7장 구성안", prompt: "위 보고서를 바탕으로 PPT 발표자료 7장 구성을 만들어줘. 각 슬라이드 제목, 핵심 내용 3개 이내, 추천 표나 그림을 정리해줘.", example: "1 표지 / 2 교육 개요 / 3 운영 내용 / 4 참여 현황 / 5 만족도 결과 / 6 개선 계획 / 7 마무리", check: "한 슬라이드의 핵심 내용이 세 개 이하인가요?" },
  { phase: "발표 준비", minutes: 15, title: "1분 발표 대본 작성", output: "말하기 쉬운 발표 대본", prompt: "위 PPT 내용을 바탕으로 1분 발표 대본을 작성해줘. 말하듯이 자연스럽고 쉽게 작성하고, 핵심 수치는 3개 이하로 포함해줘.", example: "안녕하세요. 중장년 초보자를 위한 ChatGPT 사무활용 교육 결과를 말씀드리겠습니다. 이번 교육은 총 20시간 동안...", check: "소리 내어 읽었을 때 1분 안에 끝나나요?" },
  { phase: "최종 확인", minutes: 15, title: "최종 결과물 확인", output: "완성 파일·프롬프트 모음", prompt: "지금까지 만든 결과물을 최종 점검해줘. 개인정보 노출, 날짜·숫자 불일치, 담당자·마감일 추측, 맞춤법, 보고서와 PPT 내용 일치를 확인하는 체크리스트를 만들어줘.", example: "□ 가짜 자료만 사용함\n□ 날짜·숫자를 원자료와 대조함\n□ 모르는 정보는 ‘확인 필요’로 표시함\n□ 보고서와 PPT의 수치가 같음\n□ 발표 대본을 소리 내어 읽음", check: "개인정보와 보고서·PPT의 숫자를 모두 확인했나요?" },
];

const phaseStyles: Record<string, { badge: string; border: string }> = {
  "자료 읽기": { badge: "bg-sky-100 text-sky-800", border: "border-sky-300" },
  "회의 정리": { badge: "bg-violet-100 text-violet-800", border: "border-violet-300" },
  "계산·분석": { badge: "bg-amber-100 text-amber-900", border: "border-amber-300" },
  "문서 만들기": { badge: "bg-emerald-100 text-emerald-800", border: "border-emerald-300" },
  "발표 준비": { badge: "bg-blue-100 text-blue-800", border: "border-blue-300" },
  "최종 확인": { badge: "bg-rose-100 text-rose-800", border: "border-rose-300" },
};

const finalReviewItems = [
  "교육 안내 OCR 텍스트를 원본과 대조했다",
  "회의 담당자와 마감일을 확인했다",
  "참석자 수·평균 만족도·입금 완료 수를 검산했다",
  "보고서와 PPT의 날짜·숫자가 같다",
  "1분 발표 대본을 소리 내어 읽었다",
  "개인정보와 회사 내부자료가 없다",
  "유용한 프롬프트 5개를 저장했다",
];

export function FinalProjectFlow() {
  const storageKey = "ai-office-final-workflow-v2";
  const [completed, setCompleted] = useState(() => flow.map(() => false));

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
        if (Array.isArray(saved)) setCompleted(flow.map((_, index) => Boolean(saved[index])));
      } catch {
        localStorage.removeItem(storageKey);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [storageKey]);

  const toggleStep = (index: number) => {
    const next = completed.map((value, itemIndex) => itemIndex === index ? !value : value);
    setCompleted(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // 저장이 제한된 브라우저에서도 워크플로우 자체는 계속 사용할 수 있습니다.
    }
  };

  const done = completed.filter(Boolean).length;
  const percent = Math.round((done / flow.length) * 100);

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-[1.8rem] bg-gradient-to-br from-[#173c31] to-[#0d684b] p-6 text-white shadow-xl sm:p-10">
        <div className="absolute -right-10 -top-12 size-56 rounded-full border-[32px] border-white/5" />
        <Award className="size-12 text-[#f2cd65]" />
        <p className="mt-4 font-bold text-[#b5e3d3]">10회차 · 120분 종합 실습</p>
        <h1 className="mt-1 max-w-4xl text-3xl font-black tracking-[-0.045em] sm:text-5xl">교육 운영 결과를 하나의 발표자료로 완성하기</h1>
        <p className="mt-4 max-w-4xl text-lg font-semibold text-[#d9efe7] sm:text-xl">OCR → 회의록 → 엑셀 → 보고서 → PPT → 발표를 실제 업무 순서대로 진행합니다.</p>
      </section>

      <section className="sticky top-[88px] z-30 rounded-3xl border-2 border-[#9bcbb8] bg-white/95 p-5 shadow-xl backdrop-blur sm:p-6">
        <div className="flex flex-wrap items-center gap-4">
          <span className="grid size-12 place-items-center rounded-2xl bg-[#173c31] text-white"><LayoutDashboard className="size-7" /></span>
          <div><p className="text-sm font-black text-[#167a5a]">종합 실습 진행률</p><p className="text-2xl font-black">{done} / {flow.length}단계 완료</p><p className="text-sm font-bold text-[#687a71]">완료 상태는 이 기기에 자동 저장됩니다.</p></div>
          <strong className="ml-auto text-4xl font-black text-[#167a5a]" aria-live="polite">{percent}%</strong>
          <div className="basis-full overflow-hidden rounded-full bg-[#dce9e3]" role="progressbar" aria-label="종합 실습 진행률" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><div className="h-4 rounded-full bg-gradient-to-r from-[#167a5a] to-[#3ec28f] transition-all" style={{ width: `${percent}%` }} /></div>
          <nav className="flex basis-full gap-2 overflow-x-auto pb-1" aria-label="종합 실습 단계 바로가기">{flow.map((step, index) => <a key={step.title} href={`#final-step-${index + 1}`} className={`grid size-11 shrink-0 place-items-center rounded-full border-2 font-black ${completed[index] ? "border-[#167a5a] bg-[#167a5a] text-white" : "border-[#cad8d1] bg-white text-[#52645b]"}`} aria-label={`${index + 1}단계 ${step.title}`}>{completed[index] ? <CheckCircle2 className="size-6" /> : index + 1}</a>)}</nav>
        </div>
      </section>

      <section className="flex gap-4 rounded-2xl border-2 border-[#efc19b] bg-[#fff4eb] p-5 text-[#793e24] sm:p-6"><ShieldCheck className="mt-1 size-8 shrink-0" /><div><h2 className="text-xl font-black">시작 전 안전 확인</h2><p className="mt-1 font-semibold">제공된 가짜 이미지·음성·엑셀 자료만 사용하세요. 실제 개인정보와 회사 내부자료는 올리지 않으며, 녹음은 참석자 동의 후 사용합니다.</p></div></section>

      <div>
        {flow.map((step, index) => {
          const style = phaseStyles[step.phase];
          return (
            <div key={step.title}>
              <article id={`final-step-${index + 1}`} className={`scroll-mt-48 overflow-hidden rounded-3xl border-2 bg-white shadow-sm ${completed[index] ? "border-[#65b794]" : style.border}`}>
                <div className="flex flex-col gap-5 p-5 sm:p-7 lg:flex-row">
                  <div className="flex shrink-0 items-start gap-4 lg:w-64 lg:flex-col">
                    <span className={`grid size-16 shrink-0 place-items-center rounded-2xl text-3xl font-black ${completed[index] ? "bg-[#167a5a] text-white" : "bg-[#173c31] text-white"}`}>{completed[index] ? <CheckCircle2 className="size-9" /> : index + 1}</span>
                    <div><span className={`rounded-full px-3 py-1 text-sm font-black ${style.badge}`}>{step.phase}</span><p className="mt-3 flex items-center gap-2 font-bold text-[#66756e]"><Clock3 className="size-5" /> 예상 {step.minutes}분</p></div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-black tracking-wider text-[#167a5a]">만들 결과 · {step.output}</p>
                    <h2 className="mt-1 text-2xl font-black tracking-[-0.03em] sm:text-3xl">{step.title}</h2>
                    <div className="mt-5 rounded-2xl border border-[#d8e0dc] bg-[#f4f6f5] p-4 sm:p-5"><div className="mb-3 flex flex-wrap items-center justify-between gap-3"><p className="font-black text-[#42554c]">ChatGPT에 붙여넣을 프롬프트</p><CopyButton text={step.prompt} /></div><p className="whitespace-pre-wrap text-lg font-semibold leading-relaxed">{step.prompt}</p></div>
                    <details className="group mt-4 rounded-2xl border border-[#e5d6ae] bg-[#fffbf2]"><summary className="flex min-h-16 cursor-pointer list-none items-center gap-2 px-5 font-black text-[#7c5b17]"><FileCheck2 className="size-6" /> 예시 결과물 보기 <ChevronDown className="ml-auto size-6 transition group-open:rotate-180" /></summary><pre className="border-t border-[#eee0bb] p-5 whitespace-pre-wrap font-sans text-lg leading-relaxed">{step.example}</pre></details>
                    <div className="mt-4 flex flex-col gap-4 rounded-2xl bg-[#f7f3e9] p-4 sm:flex-row sm:items-center"><p className="flex-1 font-bold text-[#665630]"><Flag className="mr-2 inline size-5" />확인 질문: {step.check}</p><button type="button" onClick={() => toggleStep(index)} className={completed[index] ? "btn-secondary min-w-44 border-[#6db596] text-[#145f44]" : "btn-primary min-w-44"}>{completed[index] ? <><CheckCircle2 className="size-6" /> 완료됨</> : <><Circle className="size-6" /> 단계 완료</>}</button></div>
                  </div>
                </div>
              </article>
              {index < flow.length - 1 && <ArrowDown className="mx-auto my-4 size-10 text-[#69a68e]" />}
            </div>
          );
        })}
      </div>

      <Checklist lessonId="final-project-review" title="최종 품질 확인" items={finalReviewItems} />
      <NoteBox lessonId="final-project" />
    </div>
  );
}
