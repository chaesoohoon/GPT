"use client";

import { useState } from "react";
import { lessons } from "@/data/lessons";
import { StudentModePanel } from "./StudentModePanel";
import { TeacherModePanel } from "./TeacherModePanel";

export function ModeLessonSelector({ mode }: { mode: "teacher" | "student" }) {
  const [lessonId, setLessonId] = useState(1);
  const lesson = lessons.find((item) => item.id === lessonId) ?? lessons[0];
  return (
    <div>
      <label className="mb-6 block rounded-2xl border border-[#cfd9d4] bg-white p-4 shadow-sm"><span className="mb-2 block font-black text-[#315347]">볼 회차 선택</span><select value={lessonId} onChange={(event) => setLessonId(Number(event.target.value))} className="h-14 w-full rounded-xl border border-[#bdcac3] bg-[#f8faf9] px-4 text-lg font-bold">{lessons.map((item) => <option key={item.id} value={item.id}>{item.id}회차 · {item.title}</option>)}</select></label>
      {mode === "teacher" ? <TeacherModePanel lesson={lesson} /> : <StudentModePanel lesson={lesson} />}
    </div>
  );
}
