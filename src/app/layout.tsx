import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { ToastProvider } from "@/components/Toast";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ChatGPT로 배우는 AI 사무활용 기초", template: "%s | AI 사무활용 기초" },
  description: "중장년 초보자를 위한 20시간 ChatGPT 사무활용 수업 운영 도구",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <ToastProvider>
          <Header />
          <div className="mx-auto flex max-w-[1600px]">
            <Sidebar />
            <main className="min-w-0 flex-1 px-4 py-6 md:px-7 md:py-8 xl:px-10">{children}</main>
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
