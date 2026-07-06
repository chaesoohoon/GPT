"use client";

import { CheckCircle2, X } from "lucide-react";
import { createContext, useCallback, useContext, useRef, useState } from "react";

type ToastContextType = { showToast: (message: string) => void };
const ToastContext = createContext<ToastContextType | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((nextMessage: string) => {
    setMessage(nextMessage);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setMessage(""), 2200);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {message && (
        <div role="status" aria-live="polite" className="fixed bottom-6 left-1/2 z-[100] flex min-w-64 -translate-x-1/2 items-center gap-3 rounded-2xl bg-[#172b23] px-5 py-4 font-bold text-white shadow-2xl">
          <CheckCircle2 className="size-6 text-emerald-300" aria-hidden="true" />
          <span>{message}</span>
          <button onClick={() => setMessage("")} aria-label="알림 닫기" className="ml-auto rounded-lg p-1 hover:bg-white/10"><X className="size-5" /></button>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast는 ToastProvider 안에서 사용해야 합니다.");
  return context;
}
