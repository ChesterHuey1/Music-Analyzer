import { motion } from 'framer-motion';
import type { Track } from '../types';
import { colorFor, fmtDuration, initials } from '../utils/colors';

interface Props {
  track: Track | null;
}

export function SongDetail({ track }: Props) {
  if (!track) {
    return (
      <div
        className="bg-surface border border-border rounded-lg p-6 flex items-center justify-center text-center h-full"
        style={{ borderLeft: '3px solid #E4DFD9' }}
      >
        <p className="font-serif italic text-ink-4 text-[14px]">
          Pick a track from the playlist. Big Boss is ready.
        </p>
      </div>
    );
  }

  const color = colorFor(track.id);

  return (
    <motion.div
      key={track.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="bg-surface border border-border rounded-lg p-6 transition-[border-left-color] duration-300"
      style={{ borderLeft: `3px solid ${color}` }}
    >
      <div className="flex gap-4 items-start mb-5">
        {/* cover */}
        <div
          role="img"
          aria-label={`${track.album} by ${track.artist}`}
          className="w-[120px] h-[120px] rounded-md shrink-0 flex items-center justify-center relative overflow-hidden"
          style={{ background: color, boxShadow: '0 2px 10px rgba(0,0,0,0.14)' }}
        >
          {track.coverUrl ? (
            <img src={track.coverUrl} alt="" className="w-full h-full object-cover" />
          ) : (
            <>
              <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100">
                {[80, 58, 36, 14].map((r) => (
                  <circle key={r} cx="50" cy="50" r={r / 2} fill="none" stroke="white" strokeWidth="0.5" />
                ))}
              </svg>
              <span className="font-serif italic text-white/25 relative z-10 text-[24px]">
                {initials(track.artist)}
              </span>
            </>
          )}
        </div>

        <div className="flex-1 pt-0.5 min-w-0">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="w-1.5 h-1.5 rounded-full animate-blink" style={{ background: color }} />
            <span className="text-[9px] font-bold tracking-label uppercase text-ink-3">
              Now Judging
            </span>
          </div>
          <h2
            className="font-serif italic text-[26px] font-normal leading-[1.05] text-ink mb-1.5 truncate"
            title={track.title}
          >
            {track.title}
          </h2>
          <p className="text-[13px] font-medium text-ink-2 mb-0.5 truncate" title={track.artist}>
            {track.artist}
          </p>
          <p className="text-[11px] text-ink-4 truncate" title={track.album}>
            {track.album}
          </p>
          <p className="text-[10px] text-ink-4 mt-1 tabular">
            {fmtDuration(track.durationMs)}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
