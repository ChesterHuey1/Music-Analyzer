import { useEffect, useRef } from 'react';
import type { Track } from '../types';
import { colorFor, fmtDuration, initials } from '../utils/colors';

interface Props {
  tracks: Track[];
  activeTrackId: string | null;
  roastedIds: Set<string>;
  onSelect: (id: string) => void;
}

export function PlaylistColumn({ tracks, activeTrackId, roastedIds, onSelect }: Props) {
  const activeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [activeTrackId]);

  return (
    <div className="flex flex-col h-full">
      <p className="text-[10px] font-bold tracking-label uppercase text-ink-4 mb-2">
        Playlist
      </p>
      <div
        role="listbox"
        aria-label="Playlist tracks"
        className="bg-surface border border-border rounded-lg overflow-hidden flex-1 min-h-0 overflow-y-auto"
      >
        {tracks.map((t, i) => {
          const isActive = t.id === activeTrackId;
          const isRoasted = roastedIds.has(t.id);
          const color = colorFor(t.id);
          return (
            <div
              key={t.id}
              ref={isActive ? activeRef : null}
              role="option"
              aria-selected={isActive}
              tabIndex={0}
              onClick={() => onSelect(t.id)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect(t.id)}
              className="flex items-center gap-2 px-3 py-2 cursor-pointer border-l-[3px] transition-[background,border-left-color] duration-200 select-none"
              style={{
                backgroundColor: isActive ? '#FAFAF7' : 'transparent',
                borderLeftColor: isActive ? color : 'transparent',
              }}
            >
              <span
                className="text-[9px] font-semibold tabular w-4 text-right shrink-0"
                style={{ color: isActive ? color : '#ABA39A' }}
              >
                {isRoasted && !isActive ? '✓' : i + 1}
              </span>
              <div
                className="w-7 h-7 rounded-[3px] shrink-0 flex items-center justify-center overflow-hidden"
                style={{ background: color }}
              >
                {t.coverUrl ? (
                  <img src={t.coverUrl} alt="" className="w-full h-full object-cover" />
                ) : (
                  <span className="font-serif italic text-[8px] text-white/30">
                    {initials(t.artist)}
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className={`text-[11px] truncate ${
                    isActive ? 'font-semibold text-ink' : isRoasted ? 'text-ink-4' : 'font-normal text-ink-2'
                  }`}
                  title={t.title}
                >
                  {t.title}
                </p>
                <p className="text-[9px] text-ink-4 truncate" title={t.artist}>
                  {t.artist}
                </p>
              </div>
              <span className="text-[9px] text-ink-4 tabular shrink-0">
                {fmtDuration(t.durationMs)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
