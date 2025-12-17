"use client";

import { useEffect } from "react";

export default function IrisTransition({ active }: { active: boolean }) {
  useEffect(() => {
    if (active) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  if (!active) return null;

  return (
    <div className="iris-overlay">
      <div className="iris-glass" />
    </div>
  );
}




