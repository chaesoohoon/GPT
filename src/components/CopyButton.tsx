"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useToast } from "./Toast";

export function CopyButton({ text, label = "복사하기" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const [copying, setCopying] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { showToast } = useToast();

  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
  }, []);

  const showSuccess = () => {
    setCopied(true);
    showToast("복사되었습니다");
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopied(false), 2200);
  };

  const legacyCopy = () => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.setAttribute("aria-hidden", "true");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    textarea.style.left = "0";
    textarea.style.top = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const succeeded = document.execCommand("copy");
    textarea.remove();
    return succeeded;
  };

  const copy = async () => {
    if (copying) return;
    setCopying(true);
    try {
      if (window.isSecureContext && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        showSuccess();
      } else if (legacyCopy()) {
        showSuccess();
      } else {
        throw new Error("복사 기능을 사용할 수 없습니다.");
      }
    } catch {
      if (legacyCopy()) showSuccess();
      else {
        showToast("복사하지 못했습니다. 직접 선택해 주세요.");
      }
    } finally {
      setCopying(false);
    }
  };

  return (
    <button type="button" onClick={copy} disabled={copying} className="btn-secondary min-h-13 px-5 py-2 text-base disabled:cursor-wait disabled:opacity-70" aria-label={`${label}: 프롬프트를 클립보드에 복사`}>
      {copied ? <Check className="size-5 text-emerald-600" /> : <Copy className="size-5" />}
      {copied ? "복사 완료" : copying ? "복사 중" : label}
    </button>
  );
}
