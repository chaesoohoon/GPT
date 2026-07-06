import { Library } from "lucide-react";
import { PromptLibrary } from "@/components/PromptLibrary";
export const metadata = { title: "프롬프트 라이브러리" };
export default function PromptsPage() { return <div className="mx-auto max-w-7xl"><header className="mb-8"><div className="flex items-center gap-3"><span className="grid size-12 place-items-center rounded-2xl bg-[#e5f5ee] text-[#167a5a]"><Library /></span><div><p className="eyebrow">PROMPT LIBRARY</p><h1 className="text-3xl font-black tracking-[-0.045em] sm:text-5xl">프롬프트 모음</h1></div></div><p className="mt-4 max-w-3xl text-lg text-[#5c6d65]">원하는 업무를 검색하고 회차와 난이도를 확인한 뒤 ‘복사하기’를 눌러 ChatGPT에 붙여넣으세요.</p></header><PromptLibrary /></div>; }
