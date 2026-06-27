"use client";

import { useEffect, useState } from "react";

function isWeChatBrowser() {
  if (typeof navigator === "undefined") return false;
  return /MicroMessenger/i.test(navigator.userAgent);
}

export function WeChatTip() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(isWeChatBrowser());
  }, []);

  if (!show) return null;

  return (
    <div className="fixed top-0 inset-x-0 z-[100] px-4 pt-[env(safe-area-inset-top)]">
      <div className="mt-2 mx-auto max-w-lg glass-strong rounded-2xl px-4 py-3 flex items-start gap-3 shadow-lg">
        <span className="text-lg shrink-0" aria-hidden>
          ↗
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-snug">
            微信内浏览体验有限
          </p>
          <p className="text-xs text-muted mt-1 leading-relaxed">
            点击右上角 <strong className="text-foreground">···</strong>，选择
            <strong className="text-foreground"> 在浏览器中打开 </strong>
            ，阅读与交互会更流畅。
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShow(false)}
          className="shrink-0 w-7 h-7 flex items-center justify-center rounded-full text-muted hover:text-foreground hover:bg-black/5 cursor-pointer"
          aria-label="关闭提示"
        >
          ×
        </button>
      </div>
    </div>
  );
}
