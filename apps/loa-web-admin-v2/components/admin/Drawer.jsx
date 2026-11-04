"use client";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export default function Drawer({ onClose, label, children }) {
  const ref = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const prev = document.activeElement;
    ref.current?.querySelector("button")?.focus();
    const key = (e) => e.key === "Escape" && close.current();
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = ""; prev?.focus?.(); };
  }, []);
  return createPortal(
    <div className="ad-dw-wrap">
      <div className="ad-dw-back" onClick={onClose} />
      <aside className="ad-dw" role="dialog" aria-modal="true" aria-label={label} ref={ref}>
        <div className="ad-dw-top"><span>{label}</span><button type="button" onClick={onClose} aria-label="Fechar painel"><X size={22} /></button></div>
        <div className="ad-dw-body">{children}</div>
      </aside>
    </div>,
    document.body
  );
}
