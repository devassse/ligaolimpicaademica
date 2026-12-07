"use client";
import { useState } from "react";
import { Eye } from "lucide-react";
import DetailDrawer from "./DetailDrawer";

export default function DetailButton({ detail, children = "Ver detalhes", className = "ad-more btn-link", iconOnly = false, label }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)} aria-label={label || (iconOnly ? "Ver detalhes" : undefined)}>
        <Eye size={15} />{!iconOnly && children}
      </button>
      {open && <DetailDrawer detail={detail} onClose={() => setOpen(false)} />}
    </>
  );
}
