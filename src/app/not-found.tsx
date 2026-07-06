import Link from "next/link";
import { SearchX } from "lucide-react";
export default function NotFound() { return <div className="mx-auto max-w-2xl py-20 text-center"><SearchX className="mx-auto size-16 text-[#8a9991]" /><h1 className="mt-5 text-3xl font-black">페이지를 찾을 수 없습니다</h1><p className="mt-3 text-[#607068]">주소를 다시 확인하거나 전체 커리큘럼에서 수업을 선택해 주세요.</p><Link href="/lessons" className="btn-primary mt-6">전체 커리큘럼 보기</Link></div>; }
