"use client";

import { Pause, Play, RotateCcw, TimerReset } from "lucide-react";
import { useEffect, useState } from "react";

const TWO_HOURS = 2 * 60 * 60;
export function Timer() {
  const [seconds, setSeconds] = useState(TWO_HOURS);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running || seconds <= 0) return;
    const timer = setInterval(() => setSeconds((value) => value - 1), 1000);
    return () => clearInterval(timer);
  }, [running, seconds]);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  const display = [hours, minutes, secs].map((value) => String(value).padStart(2, "0")).join(":");
  return (
    <section className="rounded-2xl border border-[#cfe0d8] bg-white p-4 shadow-sm" aria-label="2시간 수업 타이머">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3"><TimerReset className="size-7 text-[#167a5a]" /><div><p className="text-sm font-bold text-[#6b7b73]">2시간 수업 타이머</p><p className="font-mono text-3xl font-black tracking-tight text-[#173c31]" aria-live="polite">{display}</p></div></div>
        <div className="ml-auto flex flex-wrap gap-2">
          <button type="button" onClick={() => setRunning(true)} disabled={running || seconds === 0} className="btn-primary min-h-11 px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50"><Play className="size-5" /> 시작</button>
          <button type="button" onClick={() => setRunning(false)} disabled={!running} className="btn-secondary min-h-11 px-4 py-2 disabled:opacity-50"><Pause className="size-5" /> 일시정지</button>
          <button type="button" onClick={() => { setSeconds(TWO_HOURS); setRunning(false); }} className="btn-secondary min-h-11 px-4 py-2"><RotateCcw className="size-5" /> 초기화</button>
        </div>
      </div>
    </section>
  );
}
