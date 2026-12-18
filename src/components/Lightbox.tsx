import React, { useEffect } from 'react';
import { X, Download } from 'lucide-react';

export interface LightboxItem {
  title: string;
  subtitle?: string;
  src?: string;
  customNode?: React.ReactNode;
}

interface LightboxProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#0B0D12]/95 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10 bg-[#0F1115]/90"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white truncate">{item.title}</p>
          {item.subtitle && (
            <p className="text-xs font-mono text-slate-400 truncate mt-0.5">{item.subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {item.src && (
            <a
              href={item.src}
              download
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-white/10 hover:bg-white/20 text-white transition"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stage */}
      <div
        className="flex-1 flex items-center justify-center p-4 sm:p-8 overflow-auto"
        onClick={onClose}
      >
        <div
          className="max-w-5xl max-h-[82vh] w-full flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          {item.src ? (
            <img
              src={item.src}
              alt={item.title}
              className="max-h-[80vh] max-w-full rounded-xl object-contain shadow-2xl border border-white/10"
            />
          ) : (
            <div className="w-full max-w-3xl bg-white rounded-2xl p-6 shadow-2xl">
              {item.customNode}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
