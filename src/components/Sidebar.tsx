"use client";

import Link from "next/link";
import { Award, BookOpen, FileText, GraduationCap, Home, Library, Presentation, ShieldCheck, Users } from "lucide-react";
import { usePathname } from "next/navigation";
import { lessons } from "@/data/lessons";

const topLinks = [
  { href: "/", label: "홈", icon: Home },
  { href: "/lessons", label: "전체 커리큘럼", icon: BookOpen },
  { href: "/prompts", label: "프롬프트 모음", icon: Library },
  { href: "/examples", label: "예제자료", icon: FileText },
];
const modeLinks = [
  { href: "/teacher", label: "강사용 모드", icon: Presentation },
  { href: "/student", label: "수강생 모드", icon: Users },
  { href: "/final-project", label: "최종 결과물", icon: Award },
  { href: "/privacy", label: "개인정보 보호", icon: ShieldCheck },
];

export function Sidebar() {
  const pathname = usePathname();
  const active = (href: string) => href === "/" ? pathname === "/" : pathname === href;

  return (
    <aside className="sticky top-[84px] hidden h-[calc(100vh-84px)] w-[310px] shrink-0 overflow-y-auto border-r-2 border-[#dce3df] bg-white px-4 py-5 lg:block">
      <nav aria-label="주요 메뉴" className="space-y-1">
        {topLinks.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className={`flex min-h-12 items-center gap-3 rounded-xl px-3 font-bold ${active(href) ? "bg-[#e5f5ee] text-[#0d6648]" : "text-[#52625b] hover:bg-[#f4f7f5]"}`}>
            <Icon className="size-5" />{label}
          </Link>
        ))}
      </nav>
      <div className="my-5 border-t border-[#e4e8e6]" />
      <p className="mb-2 px-3 text-sm font-black tracking-wide text-[#77847e]">10회차 수업</p>
      <nav aria-label="회차별 수업" className="space-y-1">
        {lessons.map((lesson) => {
          const href = `/lessons/${lesson.id}`;
          const selected = pathname === href;
          return (
            <Link key={lesson.id} href={href} className={`group flex min-h-12 items-start gap-3 rounded-xl px-3 py-2.5 text-[15px] leading-snug ${selected ? "bg-[#173c31] font-bold text-white" : "font-semibold text-[#52625b] hover:bg-[#f4f7f5]"}`}>
              <span className={`grid size-7 shrink-0 place-items-center rounded-lg text-sm font-black ${selected ? "bg-white/15" : "bg-[#edf2ef] text-[#27765c]"}`}>{lesson.id}</span>
              <span>{lesson.title}</span>
            </Link>
          );
        })}
      </nav>
      <div className="my-5 border-t border-[#e4e8e6]" />
      <nav aria-label="수업 모드" className="space-y-1">
        {modeLinks.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className={`flex min-h-12 items-center gap-3 rounded-xl px-3 font-bold ${active(href) ? "bg-[#fff1e8] text-[#a1461e]" : "text-[#52625b] hover:bg-[#f4f7f5]"}`}>
            <Icon className="size-5" />{label}
          </Link>
        ))}
      </nav>
      <div className="mt-5 rounded-2xl bg-[#f2f8f5] p-4 text-sm text-[#476156]">
        <GraduationCap className="mb-2 size-6 text-[#167a5a]" />
        <strong className="block text-[#214a3a]">수업 운영 팁</strong>
        한 단계씩 직접 눌러본 뒤 다음 단계로 넘어가세요.
      </div>
    </aside>
  );
}
