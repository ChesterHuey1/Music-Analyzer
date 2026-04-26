import { create } from 'zustand';
import type { Critique, FinalReport, Playlist, Track } from '../types';

interface SessionState {
  playlist: Playlist | null;
  tracks: Track[];
  activeTrackId: string | null;
  critiques: Record<string, Critique>;
  roastedIds: Set<string>;
  finalReport: FinalReport | null;
  setPlaylist: (p: Playlist | null) => void;
  setTracks: (t: Track[]) => void;
  setActiveTrack: (id: string) => void;
  addCritique: (c: Critique) => void;
  markRoasted: (trackId: string) => void;
  setFinalReport: (r: FinalReport | null) => void;
  reset: () => void;
}

export const useSession = create<SessionState>((set) => ({
  playlist: null,
  tracks: [],
  activeTrackId: null,
  critiques: {},
  roastedIds: new Set(),
  finalReport: null,
  setPlaylist: (p) => set({ playlist: p }),
  setTracks: (t) => set({ tracks: t }),
  setActiveTrack: (id) => set({ activeTrackId: id }),
  addCritique: (c) =>
    set((s) => ({ critiques: { ...s.critiques, [c.trackId]: c } })),
  markRoasted: (trackId) =>
    set((s) => {
      const next = new Set(s.roastedIds);
      next.add(trackId);
      return { roastedIds: next };
    }),
  setFinalReport: (r) => set({ finalReport: r }),
  reset: () =>
    set({
      playlist: null,
      tracks: [],
      activeTrackId: null,
      critiques: {},
      roastedIds: new Set(),
      finalReport: null,
    }),
}));
