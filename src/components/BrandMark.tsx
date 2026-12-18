import React from 'react';

/** Official Arvand Academy circular emblem from Arvand - Final.svg */
export const ArvandLogoBadge: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <span
    className={`inline-flex items-center justify-center rounded-full bg-white p-0.5 ring-1 ring-black/10 dark:ring-white/15 overflow-hidden shrink-0 ${className}`}
  >
    <img
      src="/assets/brand/arvand-logo.svg"
      alt="Arvand Academy Official Emblem"
      className="w-full h-full object-contain"
    />
  </span>
);

/** Official Clear Space Specification Diagram using the real Arvand Academy SVG emblem */
export const ClearSpaceDiagram: React.FC = () => (
  <div className="relative flex items-center justify-center py-9 px-10 select-none">
    {/* Outer Clear Space Boundary (0.25x D) */}
    <div className="relative rounded-xl border border-dashed border-[#EA580C]/60 bg-[#EA580C]/[0.04] px-11 py-8 flex items-center justify-center">
      {/* Top / Bottom / Left / Right 0.25x D labels */}
      <span className="absolute top-1.5 left-1/2 -translate-x-1/2 font-mono text-[10px] font-semibold text-[#EA580C]">
        0.25× D
      </span>
      <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 font-mono text-[10px] font-semibold text-[#EA580C]">
        0.25× D
      </span>
      <span className="absolute left-2 top-1/2 -translate-y-1/2 font-mono text-[10px] font-semibold text-[#EA580C]">
        0.25×
      </span>
      <span className="absolute right-2 top-1/2 -translate-y-1/2 font-mono text-[10px] font-semibold text-[#EA580C]">
        0.25×
      </span>

      {/* Inner Safe Zone around Official Emblem */}
      <div className="rounded-lg border border-[#6B7280]/40 bg-white p-3 shadow-xs">
        <img
          src="/assets/brand/arvand-logo.svg"
          alt="Arvand Academy Emblem Clear Space"
          className="w-24 h-24 sm:w-28 sm:h-28 object-contain"
        />
      </div>
    </div>
  </div>
);
