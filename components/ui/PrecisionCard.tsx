'use client';

import React from "react";
import { cn } from "@/lib/utils/cn"

export function PrecisionCard({ children, className, label }: { children: React.ReactNode, className?: string, label?: string }) {
  const glowStyles = "group-hover:border-white/15";

  return (
    <div className={cn(
      "relative group transition-all duration-500 bg-[#030308]",
      "border border-white/5",
      glowStyles,
      className
    )}>
      {/* Coins Lumineux (Style Quasars) */}
      <div className="absolute top-0 left-0 w-px h-4 bg-gradient-to-b from-white/25 to-transparent group-hover:h-full group-hover:from-white/35 transition-all duration-700" />
      <div className="absolute top-0 right-0 w-px h-4 bg-gradient-to-b from-white/25 to-transparent group-hover:h-full group-hover:from-white/35 transition-all duration-700 delay-100" />
      
      {/* Label Flottant */}
      {label && (
        <div className="absolute -top-3 left-4 bg-[#030308] px-3 py-0.5 text-[9px] font-mono tracking-[0.2em] text-white/60 border border-white/10 uppercase z-20 group-hover:text-white group-hover:border-white/25 transition-colors">
          {label}
        </div>
      )}
      
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}