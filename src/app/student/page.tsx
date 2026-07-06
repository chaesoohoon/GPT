import { GraduationCap } from "lucide-react";
import { ModeLessonSelector } from "@/components/ModeLessonSelector";
export const metadata = { title: "수강생 모드" };
export default function StudentPage() { return <div className="mx-auto max-w-5xl"><header className="mb-7"><div className="flex items-center gap-3"><span className="grid size-12 place-items-center rounded-2xl bg-[#f8f1e5] text-[#a96d15]"><GraduationCap /></span><div><p className="eyebrow text-[#a96d15]">STUDENT MODE</p><h1 className="text-3xl font-black sm:text-5xl">수강생 모드</h1></div></div><p className="mt-4 text-lg text-[#5c6d65]">오늘 할 일부터 하나씩 따라 하고 완료 여부와 내 결과를 저장하세요.</p></header><ModeLessonSelector mode="student" /></div>; }
