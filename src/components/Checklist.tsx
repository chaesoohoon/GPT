"use client";

import { CheckCircle2, HardDriveDownload, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

export function Checklist({ lessonId, items, title = "수업 체크리스트" }: { lessonId: number | string; items: string[]; title?: string }) {
  const storageKey = `ai-office-checklist-${lessonId}`;
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));
  const [saveState, setSaveState] = useState<"저장 준비" | "자동 저장됨" | "저장 실패">("저장 준비");

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
          const parsed: unknown = JSON.parse(saved);
          if (Array.isArray(parsed)) setChecked(items.map((_, index) => Boolean(parsed[index])));
        }
        setSaveState("자동 저장됨");
      } catch {
        setSaveState("저장 실패");
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [items, storageKey]);

  const persist = (next: boolean[]) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setSaveState("자동 저장됨");
    } catch {
      setSaveState("저장 실패");
    }
  };

  const toggleItem = (index: number) => {
    const next = checked.map((value, itemIndex) => itemIndex === index ? !value : value);
    setChecked(next);
    persist(next);
  };

  const reset = () => {
    const next = items.map(() => false);
    setChecked(next);
    persist(next);
  };
  const done = checked.filter(Boolean).length;
  const percent = Math.round((done / Math.max(items.length, 1)) * 100);

  return (
    <section className="card overflow-hidden" aria-labelledby={`checklist-${lessonId}`}>
      <div className="flex flex-wrap items-center gap-5 border-b border-[#dfe6e2] bg-[#eaf7f1] p-5 sm:p-7">
        <div className="flex items-center gap-3"><CheckCircle2 className="size-9 text-[#167a5a]" /><div><p className="text-sm font-black tracking-wider text-[#167a5a]">수업 진도</p><h2 id={`checklist-${lessonId}`} className="section-title">{title}</h2></div></div>
        <div className="ml-auto flex items-center gap-4">
          <div className="text-right"><strong className="block text-3xl font-black text-[#116344]" aria-live="polite">{percent}%</strong><span className="font-bold text-[#4a6559]">{done} / {items.length} 완료</span></div>
          <button type="button" onClick={reset} className="grid size-12 place-items-center rounded-xl border border-[#c9d9d1] bg-white text-[#607068] hover:border-[#167a5a]" aria-label="체크리스트 초기화"><RotateCcw className="size-6" /></button>
        </div>
        <div className="basis-full overflow-hidden rounded-full bg-[#cedfd7]" aria-label={`진행률 ${percent}%`}><div className="h-4 rounded-full bg-gradient-to-r from-[#167a5a] to-[#38b989] transition-all duration-300" style={{ width: `${percent}%` }} /></div>
        <p className={`flex basis-full items-center gap-2 text-sm font-bold ${saveState === "저장 실패" ? "text-red-700" : "text-[#46675a]"}`}><HardDriveDownload className="size-5" /> {saveState === "저장 실패" ? "저장하지 못했습니다. 브라우저 저장 권한을 확인하세요." : "체크 상태는 이 기기에 자동 저장됩니다."}</p>
      </div>
      <div className="grid gap-3 p-5 sm:p-6 md:grid-cols-2">
        {items.map((item, index) => (
          <label key={item} className={`flex min-h-16 cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 transition ${checked[index] ? "border-[#7ac7a5] bg-[#e7f8f0] text-[#14553e]" : "border-[#dbe2de] bg-white hover:border-[#8fc4ac]"}`}>
            <input type="checkbox" checked={checked[index]} onChange={() => toggleItem(index)} className="size-7 shrink-0 accent-[#167a5a]" />
            <span className={checked[index] ? "text-lg font-bold line-through decoration-[#64a68b]" : "text-lg font-bold"}>{item}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
