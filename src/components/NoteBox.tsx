"use client";

import { HardDriveDownload, Save, StickyNote } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "./Toast";

export function NoteBox({ lessonId }: { lessonId: number | string }) {
  const key = `ai-office-note-${lessonId}`;
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"자동 저장됨" | "입력 중" | "저장 실패">("자동 저장됨");
  const { showToast } = useToast();
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        setNote(localStorage.getItem(key) ?? "");
      } catch {
        setStatus("저장 실패");
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [key]);
  const save = () => {
    try {
      localStorage.setItem(key, note);
      setStatus("자동 저장됨");
      showToast("메모를 저장했습니다");
    } catch {
      setStatus("저장 실패");
      showToast("메모를 저장하지 못했습니다");
    }
  };

  return (
    <section className="card p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-3"><StickyNote className="size-7 text-[#c27816]" /><h2 className="section-title">내 메모</h2></div>
      <p className="mb-4 text-[#607068]">궁금한 점, 내가 바꾼 프롬프트, 다음에 다시 해볼 내용을 적어두세요. 이 기기에만 저장됩니다.</p>
      <textarea value={note} onChange={(event) => { setNote(event.target.value); setStatus("입력 중"); }} onBlur={save} rows={7} placeholder="예: COUNTIF에서 글자는 따옴표로 감싸기" className="w-full resize-y rounded-2xl border-2 border-[#cfd9d4] bg-[#fbfcfb] p-5 text-lg leading-relaxed" />
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center"><button type="button" onClick={save} className="btn-primary"><Save className="size-6" /> 메모 저장</button><p className={`flex items-center gap-2 font-bold ${status === "저장 실패" ? "text-red-700" : "text-[#607068]"}`} aria-live="polite"><HardDriveDownload className="size-5" />{status === "입력 중" ? "입력 중 · 칸을 벗어나면 자동 저장" : status}</p></div>
    </section>
  );
}
