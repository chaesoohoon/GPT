import { Presentation } from "lucide-react";
import { ModeLessonSelector } from "@/components/ModeLessonSelector";
export const metadata = { title: "강사용 모드" };
export default function TeacherPage() { return <div className="mx-auto max-w-5xl"><header className="mb-7"><div className="flex items-center gap-3"><span className="grid size-12 place-items-center rounded-2xl bg-[#eaf4fb] text-[#2d6f9c]"><Presentation /></span><div><p className="eyebrow text-[#2d6f9c]">TEACHER MODE</p><h1 className="text-3xl font-black sm:text-5xl">강사용 모드</h1></div></div><p className="mt-4 text-lg text-[#5c6d65]">진행 순서, 설명 멘트, 난관과 질문 답변을 회차별로 확인하세요.</p></header><ModeLessonSelector mode="teacher" /></div>; }
