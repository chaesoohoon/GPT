import { BookOpenCheck, Clock3 } from "lucide-react";
import { LessonCard } from "@/components/LessonCard";
import { lessons } from "@/data/lessons";

export const metadata = { title: "전체 커리큘럼" };
export default function LessonsPage() {
  return <div className="mx-auto max-w-7xl"><header className="mb-8"><p className="eyebrow">10 LESSONS · 20 HOURS</p><h1 className="mt-2 text-3xl font-black tracking-[-0.045em] sm:text-5xl">전체 커리큘럼</h1><p className="mt-3 max-w-3xl text-lg text-[#5c6d65]">가입부터 종합 발표까지, 2시간씩 천천히 따라가는 10회 수업입니다.</p><div className="mt-5 flex flex-wrap gap-3"><span className="flex items-center gap-2 rounded-full bg-[#e5f5ee] px-4 py-2 font-bold text-[#116344]"><BookOpenCheck className="size-5" />10회차</span><span className="flex items-center gap-2 rounded-full bg-[#fff3d8] px-4 py-2 font-bold text-[#8d6214]"><Clock3 className="size-5" />회차당 2시간</span></div></header><div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">{lessons.map((lesson) => <LessonCard key={lesson.id} lesson={lesson} />)}</div></div>;
}
