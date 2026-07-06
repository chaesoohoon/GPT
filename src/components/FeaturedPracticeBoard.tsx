import { FileImage, FileSpreadsheet, Mic2, ScanText, Sparkles } from "lucide-react";
import { examples } from "@/data/examples";
import { CopyButton } from "./CopyButton";

const lessonExampleIds: Record<number, string[]> = {
  5: ["ocr-class"],
  6: ["voice-meeting"],
  7: ["excel-basic"],
  8: ["excel-basic"],
  9: ["analysis-satisfaction"],
  10: ["ocr-class", "voice-meeting", "analysis-satisfaction"],
};

const iconByCategory = {
  "OCR 예제": ScanText,
  "음성 회의록 예제": Mic2,
  "엑셀 함수 예제": FileSpreadsheet,
  "엑셀 분석 예제": FileSpreadsheet,
} as const;

export function FeaturedPracticeBoard({ lessonId }: { lessonId: number }) {
  const featured = examples.filter((example) => lessonExampleIds[lessonId]?.includes(example.id));
  if (!featured.length) return null;

  return (
    <section className="overflow-hidden rounded-3xl border-2 border-[#e2bc5e] bg-[#fffaf0] shadow-[0_14px_45px_rgba(126,88,13,0.1)]">
      <div className="flex flex-wrap items-center gap-4 border-b-2 border-[#ecd28f] bg-[#fff0bd] px-5 py-5 sm:px-7">
        <span className="grid size-12 place-items-center rounded-2xl bg-[#9a6913] text-white"><Sparkles className="size-7" /></span>
        <div><p className="text-sm font-black tracking-wider text-[#93620e]">핵심 실습 자료</p><h2 className="section-title text-[#5f430e]">큰 화면으로 함께 보는 예제</h2></div>
        <span className="ml-auto rounded-full bg-white px-4 py-2 font-black text-[#735214]">원본 → 프롬프트 → 결과</span>
      </div>
      <div className={`grid gap-5 p-5 sm:p-7 ${featured.length > 1 ? "xl:grid-cols-3" : ""}`}>
        {featured.map((example) => {
          const Icon = iconByCategory[example.category as keyof typeof iconByCategory] ?? FileImage;
          return (
            <article key={example.id} className="overflow-hidden rounded-2xl border border-[#ead7a7] bg-white">
              <div className="flex items-center gap-3 border-b bg-[#fffdf8] p-5"><Icon className="size-8 text-[#a66f10]" /><div><p className="text-sm font-black text-[#956715]">{example.category}</p><h3 className="text-xl font-black">{example.title}</h3></div></div>
              <div className="space-y-4 p-5">
                <div><p className="mb-2 font-black text-[#5a6671]">① 원본 자료</p><pre className="max-h-52 overflow-auto whitespace-pre-wrap rounded-xl bg-[#f4f6f7] p-4 font-sans text-base leading-relaxed">{example.original}</pre></div>
                <div><div className="mb-2 flex flex-wrap items-center justify-between gap-2"><p className="font-black text-[#176348]">② 입력 프롬프트</p><CopyButton text={example.prompt} label="프롬프트 복사" /></div><div className="prompt-box text-base">{example.prompt}</div></div>
                <details className="group rounded-xl border border-[#b9d9c9] bg-[#eff9f4]"><summary className="flex min-h-14 cursor-pointer list-none items-center px-4 font-black text-[#176348]">③ 예상 결과 보기 <span className="ml-auto group-open:rotate-180">⌄</span></summary><pre className="border-t border-[#cbe3d7] p-4 whitespace-pre-wrap font-sans text-base">{example.result}</pre></details>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
