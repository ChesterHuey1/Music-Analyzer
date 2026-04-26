import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../store/useAuth';
import { useSession } from '../store/useSession';
import { fetchPlaylistTracks } from '../api/spotify';
import { finalReport as buildFinalReport } from '../api/deepseek';
import { useCritique } from '../hooks/useCritique';
import { PlaylistColumn } from './PlaylistColumn';
import { CriticPanel } from './CriticPanel';
import { SongDetail } from './SongDetail';
import { FinalReport } from './FinalReport';

export function Analyzer() {
  const sdk = useAuth((s) => s.sdk);
  const playlist = useSession((s) => s.playlist);
  const tracks = useSession((s) => s.tracks);
  const setTracks = useSession((s) => s.setTracks);
  const activeTrackId = useSession((s) => s.activeTrackId);
  const setActiveTrack = useSession((s) => s.setActiveTrack);
  const roastedIds = useSession((s) => s.roastedIds);
  const markRoasted = useSession((s) => s.markRoasted);
  const critiques = useSession((s) => s.critiques);
  const finalReport = useSession((s) => s.finalReport);
  const setFinalReport = useSession((s) => s.setFinalReport);
  const reset = useSession((s) => s.reset);

  const activeTrack = tracks.find((t) => t.id === activeTrackId) ?? null;

  // Load tracks for the selected playlist
  const { isLoading: tracksLoading } = useQuery({
    queryKey: ['playlist-tracks', playlist?.id],
    enabled: !!sdk && !!playlist,
    queryFn: async () => {
      const ts = await fetchPlaylistTracks(sdk!, playlist!.id);
      setTracks(ts);
      // Auto-select the first track
      if (ts.length > 0) setActiveTrack(ts[0].id);
      return ts;
    },
  });

  // Mark current track as roasted when a critique arrives
  const { critique, isLoading: critiqueLoading } = useCritique(activeTrack);
  useEffect(() => {
    if (critique) markRoasted(critique.trackId);
  }, [critique, markRoasted]);

  // Navigate prev / next via keyboard
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!tracks.length) return;
      const idx = tracks.findIndex((t) => t.id === activeTrackId);
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        const next = tracks[idx + 1];
        if (next) setActiveTrack(next.id);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        const prev = tracks[idx - 1];
        if (prev) setActiveTrack(prev.id);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [tracks, activeTrackId, setActiveTrack]);

  // Final report: all tracks roasted
  const allRoasted = tracks.length > 0 && tracks.every((t) => roastedIds.has(t.id));
  const [reportLoading, setReportLoading] = useState(false);
  useEffect(() => {
    if (!allRoasted || finalReport || reportLoading) return;
    setReportLoading(true);
    buildFinalReport(tracks, critiques)
      .then(setFinalReport)
      .catch(() =>
        setFinalReport({
          verdict: "I've seen enough. The verdict won't load.",
          recommendations: [],
        })
      )
      .finally(() => setReportLoading(false));
  }, [allRoasted, finalReport, reportLoading, tracks, critiques, setFinalReport]);

  const activeIdx = tracks.findIndex((t) => t.id === activeTrackId);
  const canPrev = activeIdx > 0;
  const canNext = activeIdx < tracks.length - 1;

  return (
    <div className="max-w-[1040px] mx-auto px-7 pt-6 pb-12">
      {/* header */}
      <header className="flex items-center justify-between border-b border-border pb-3 mb-5">
        <div className="flex items-center gap-2">
          <h1 className="font-serif italic text-[16px] text-ink">Music Analyzer</h1>
          <span className="text-[8px] font-bold tracking-label uppercase text-ink-4 border border-border rounded-full px-1.5 py-px">
            BETA
          </span>
        </div>
        <div className="flex items-center gap-2">
          {/* prev/next */}
          <button
            aria-label="Previous track"
            disabled={!canPrev}
            onClick={() => canPrev && setActiveTrack(tracks[activeIdx - 1].id)}
            className="w-[26px] h-[26px] border border-border rounded-[4px] flex items-center justify-center hover:bg-[#F3F1EE] disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg width="9" height="9" fill="none" viewBox="0 0 9 9">
              <path d="M5.5 1.5L3 4.5L5.5 7.5" stroke="#46403A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <span className="text-[11px] text-ink-4 tabular w-12 text-center">
            {activeIdx >= 0 ? `${activeIdx + 1} / ${tracks.length}` : `— / ${tracks.length}`}
          </span>
          <button
            aria-label="Next track"
            disabled={!canNext}
            onClick={() => canNext && setActiveTrack(tracks[activeIdx + 1].id)}
            className="w-[26px] h-[26px] border border-border rounded-[4px] flex items-center justify-center hover:bg-[#F3F1EE] disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg width="9" height="9" fill="none" viewBox="0 0 9 9">
              <path d="M3.5 1.5L6 4.5L3.5 7.5" stroke="#46403A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <span className="w-px h-4 bg-border mx-1" />
          <span className="font-semibold text-[12px] text-ink truncate max-w-[180px]" title={playlist?.name}>
            {playlist?.name}
          </span>
          <button
            onClick={reset}
            className="text-[10px] text-ink-4 hover:text-ink-2 underline underline-offset-2"
          >
            change
          </button>
        </div>
      </header>

      {tracksLoading && (
        <p className="text-[12px] italic text-ink-4 mb-4 font-serif">Loading tracks...</p>
      )}

      {/* 3-column grid */}
      <main className="grid gap-3.5 mb-6" style={{ gridTemplateColumns: '230px 230px 1fr' }}>
        <div className="h-[460px]">
          <PlaylistColumn
            tracks={tracks}
            activeTrackId={activeTrackId}
            roastedIds={roastedIds}
            onSelect={setActiveTrack}
          />
        </div>
        <div className="h-[460px]">
          <CriticPanel
            track={activeTrack}
            critique={critique}
            isLoading={critiqueLoading && !critique}
          />
        </div>
        <div>
          <SongDetail track={activeTrack} />
        </div>
      </main>

      {/* Footer: final report or progress */}
      {allRoasted || finalReport || reportLoading ? (
        <FinalReport
          report={finalReport}
          isLoading={reportLoading || (allRoasted && !finalReport)}
          onReset={reset}
        />
      ) : (
        <ProgressBar roasted={roastedIds.size} total={tracks.length} critiqued={Object.keys(critiques).length} />
      )}

      {!activeTrackId && tracks.length > 0 && !tracksLoading && (
        <p className="text-center text-[11px] italic text-ink-4 font-serif mt-4">
          Click any track to start — Big Boss is warming up.
        </p>
      )}
    </div>
  );
}

function ProgressBar({ roasted, total, critiqued }: { roasted: number; total: number; critiqued: number }) {
  const pct = total ? Math.round((roasted / total) * 100) : 0;
  return (
    <div className="bg-surface border border-border rounded-lg grid grid-cols-3 divide-x divide-border">
      <Cell label="Tracks Judged" value={`${roasted}`} unit={`of ${total}`} />
      <Cell label="Roasts Delivered" value={`${critiqued}`} />
      <Cell label="Progress" value={`${pct}%`} />
    </div>
  );
}

function Cell({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="px-5 py-4">
      <p className="text-[9px] font-bold tracking-label uppercase text-ink-4 mb-1.5">{label}</p>
      <p className="font-serif italic text-[22px] text-ink leading-none">
        {value}
        {unit && <span className="text-[9px] text-ink-4 ml-1.5 not-italic">{unit}</span>}
      </p>
    </div>
  );
}
