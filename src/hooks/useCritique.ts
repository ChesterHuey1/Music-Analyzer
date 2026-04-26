import { useEffect, useRef, useState } from 'react';
import { critiqueTrack } from '../api/deepseek';
import { useSession } from '../store/useSession';
import type { Track } from '../types';

// Fetches a critique exactly once per (track) and caches it in the session store.
export function useCritique(track: Track | null) {
  const critiques = useSession((s) => s.critiques);
  const addCritique = useSession((s) => s.addCritique);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inFlightRef = useRef<string | null>(null);

  useEffect(() => {
    if (!track) return;
    if (critiques[track.id]) return;
    if (inFlightRef.current === track.id) return;

    inFlightRef.current = track.id;
    setIsLoading(true);
    setError(null);

    critiqueTrack(track)
      .then((c) => addCritique(c))
      .catch((e: unknown) => {
        const msg = e instanceof Error ? e.message : 'Big Boss is speechless.';
        setError(msg);
      })
      .finally(() => {
        if (inFlightRef.current === track.id) inFlightRef.current = null;
        setIsLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track?.id]);

  return {
    critique: track ? critiques[track.id] ?? null : null,
    isLoading,
    error,
  };
}
