"use client";

import Link from "next/link";
import { BookOpenCheck, Menu, ShieldCheck, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { lessons } from "@/data/lessons";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const match = pathname.match(/^\/lessons\/(\d+)/);
  const lesson = match ? lessons.find((item) => item.id === Number(match[1])) : undefined;

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#d8e1dc] bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-[84px] max-w-[1600px] items-center gap-4 px-4 md:px-7">
        <button onClick={() => setOpen(!open)} className="rounded-xl border border-[#d8e1dc] p-3 lg:hidden" aria-label={open ? "전체 메뉴 닫기" : "전체 메뉴 열기"} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#167a5a] text-white"><BookOpenCheck className="size-7" /></span>
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-extrabold text-[#167a5a]">20시간 실습 과정</span>
            <span className="block truncate text-lg font-black tracking-[-0.04em] text-[#173c31] sm:text-2xl">ChatGPT로 배우는 AI 사무활용 기초</span>
          </span>
        </Link>
        <div className="ml-auto hidden items-center gap-3 md:flex">
          {lesson ? <span className="rounded-full bg-[#e5f5ee] px-4 py-2 font-bold text-[#116344]">{lesson.id}회차 · {lesson.duration}</span> : <span className="rounded-full bg-[#eef2f7] px-4 py-2 font-bold text-[#38546b]">10회 · 총 20시간</span>}
          <Link href="/privacy" className="flex items-center gap-2 rounded-xl px-3 py-2 font-bold text-[#a4471d] hover:bg-orange-50"><ShieldCheck className="size-5" /> 안전 안내</Link>
        </div>
      </div>
      {open && (
        <nav className="max-h-[calc(100vh-84px)] overflow-y-auto border-t bg-white p-4 lg:hidden">
          <div className="grid gap-2">
            {[{ href: "/lessons", label: "전체 커리큘럼" }, { href: "/prompts", label: "프롬프트 모음" }, { href: "/examples", label: "예제자료" }, { href: "/teacher", label: "강사용 모드" }, { href: "/student", label: "수강생 모드" }, { href: "/final-project", label: "최종 결과물" }, { href: "/privacy", label: "개인정보 보호" }].map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl bg-[#f4f7f5] px-4 py-3 font-bold">{item.label}</Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
