import { Files } from "lucide-react";
import { ExampleLibrary } from "@/components/ExampleLibrary";
export const metadata = { title: "예제자료" };
export default function ExamplesPage() { return <div className="mx-auto max-w-6xl"><header className="mb-8"><div className="flex items-center gap-3"><span className="grid size-12 place-items-center rounded-2xl bg-[#e9f2f8] text-[#2d6f9c]"><Files /></span><div><p className="eyebrow text-[#2d6f9c]">CLASS MATERIALS</p><h1 className="text-3xl font-black tracking-[-0.045em] sm:text-5xl">예제자료</h1></div></div><p className="mt-4 max-w-3xl text-lg text-[#5c6d65]">수업에서 안전하게 사용할 수 있는 가짜 원본, 입력 프롬프트, 예상 결과물을 한곳에 모았습니다.</p></header><ExampleLibrary /></div>; }
