import Link from "next/link";
import { AlertOctagon, CheckCircle2, LockKeyhole, Mic2, ShieldCheck, UserRoundX } from "lucide-react";

const rules = [
  { icon: UserRoundX, title: "민감한 개인정보 입력 금지", text: "주민등록번호, 계좌 비밀번호, 병원 기록, 건강 정보, 신분증 사진은 입력하지 않습니다." },
  { icon: LockKeyhole, title: "회사 내부자료 그대로 업로드 금지", text: "고객 명단, 계약서, 내부 매출, 미공개 사업자료는 회사 보안 규정 확인 없이 올리지 않습니다." },
  { icon: Mic2, title: "회의 녹음은 동의 후 사용", text: "참석자에게 녹음 목적과 사용 범위를 알리고 동의를 받은 뒤에만 음성 파일을 사용합니다." },
  { icon: CheckCircle2, title: "AI 결과는 사람이 검토", text: "날짜, 금액, 이름, 법률·의료·세무 내용은 원자료 또는 전문가에게 다시 확인합니다." },
  { icon: ShieldCheck, title: "예제에는 가짜 정보 사용", text: "이름은 김민수처럼 가상 이름으로, 전화번호·회사명·계좌정보도 가짜 값으로 바꿉니다." },
];

export function PrivacyGuide() {
  return (
    <div className="space-y-6">
      <section className="rounded-[1.7rem] bg-[#6e2d1a] p-6 text-white shadow-xl sm:p-9"><AlertOctagon className="size-11 text-[#ffd3b8]" /><p className="mt-4 font-bold text-[#ffd3b8]">실습 전에 꼭 읽어주세요</p><h1 className="mt-1 text-3xl font-black sm:text-4xl">개인정보 보호 안내</h1><p className="mt-4 max-w-3xl text-lg text-[#ffe8dc]">ChatGPT는 편리하지만 어떤 자료를 넣는지는 사용자가 결정합니다. 수업에서는 안전한 가짜 예제만 사용합니다.</p></section>
      <div className="grid gap-4 md:grid-cols-2">{rules.map(({ icon: Icon, title, text }, index) => <article key={title} className={`card p-5 sm:p-6 ${index === rules.length - 1 ? "md:col-span-2" : ""}`}><div className="flex items-start gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#fff0e7] text-[#a8451e]"><Icon className="size-6" /></span><div><h2 className="text-xl font-black">{title}</h2><p className="mt-2 text-[#596b62]">{text}</p></div></div></article>)}</div>
      <section className="rounded-2xl border border-[#f0bd95] bg-[#fff5ec] p-5 sm:p-7"><h2 className="section-title text-[#8d3c19]">강사가 읽어주는 안전 멘트</h2><blockquote className="mt-4 rounded-xl bg-white p-5 text-lg font-semibold text-[#6f3b27]">“오늘 실습에서는 제공된 가짜 자료만 사용합니다. 실제 이름, 전화번호, 주민등록번호, 계좌정보, 병원 기록, 회사 내부자료는 입력하지 않습니다. 회의 녹음은 반드시 참석자의 동의를 받은 뒤 사용하며, AI가 만든 결과는 보내기 전에 우리가 직접 확인합니다.”</blockquote></section>
      <div className="flex flex-wrap gap-3"><Link href="/lessons/1" className="btn-primary">안전하게 1회차 시작</Link><Link href="/examples" className="btn-secondary">가짜 예제자료 보기</Link></div>
    </div>
  );
}
