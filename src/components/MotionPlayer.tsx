import React, { useRef, useState } from 'react';
import { Play, Pause, Download } from 'lucide-react';

interface MotionPlayerProps {
  title: string;
  caption: string;
  downloadLabel?: string;
  cleanCanvas?: boolean;
}

export const MotionPlayer: React.FC<MotionPlayerProps> = ({
  title,
  caption,
  downloadLabel = 'MP4 (1080p)',
  cleanCanvas = false,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  };

  return (
    <div className="surface-card overflow-hidden">
      <div className={`relative ${cleanCanvas ? 'bg-white' : 'bg-[#0F1115]'}`}>
        <video
          ref={videoRef}
          src="/assets/video/arvand-logo-motion.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full max-h-[520px] object-contain mx-auto block"
        />
        <button
          type="button"
          onClick={togglePlay}
          className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#0F1115]/80 hover:bg-[#0F1115] text-white backdrop-blur-md border border-white/15 transition cursor-pointer"
        >
          {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>
      <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[var(--surface-border)]">
        <div>
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">{caption}</p>
        </div>
        <a
          href="/assets/video/arvand-logo-motion.mp4"
          download="Arvand_Academy_Logo_Motion.mp4"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium border border-[var(--surface-border)] hover:border-orange-500/60 hover:text-orange-600 dark:hover:text-orange-400 transition shrink-0 self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          {downloadLabel}
        </a>
      </div>
    </div>
  );
};
