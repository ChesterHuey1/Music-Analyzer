import type { SpotifyApi } from '@spotify/web-api-ts-sdk';
import type { Playlist, Track } from '../types';

export async function fetchUserPlaylists(sdk: SpotifyApi): Promise<Playlist[]> {
  const out: Playlist[] = [];
  let offset = 0;
  const limit = 50;
  for (;;) {
    const page = await sdk.currentUser.playlists.playlists(limit, offset);
    for (const p of page.items) {
      if (!p) continue;
      out.push({
        id: p.id,
        name: p.name,
        description: p.description ?? '',
        trackCount: p.tracks?.total ?? 0,
        imageUrl: p.images?.[0]?.url ?? null,
      });
    }
    if (page.items.length < limit) break;
    offset += limit;
    if (offset > 500) break; // safety
  }
  return out;
}

export async function fetchPlaylistTracks(
  sdk: SpotifyApi,
  playlistId: string
): Promise<Track[]> {
  const out: Track[] = [];
  let offset = 0;
  const limit = 50;
  for (;;) {
    const page = await sdk.playlists.getPlaylistItems(
      playlistId,
      undefined,
      undefined,
      limit,
      offset
    );
    for (const item of page.items) {
      const t = item.track;
      if (!t || t.type !== 'track') continue;
      out.push({
        id: t.id,
        title: t.name,
        artist: t.artists.map((a) => a.name).join(', '),
        album: t.album?.name ?? '',
        durationMs: t.duration_ms,
        coverUrl: t.album?.images?.[0]?.url ?? null,
        uri: t.uri,
      });
    }
    if (page.items.length < limit) break;
    offset += limit;
    if (offset > 1000) break; // safety
  }
  return out;
}

export interface CurrentlyPlaying {
  trackId: string | null;
  isPlaying: boolean;
  progressMs: number;
}

export async function fetchCurrentlyPlaying(
  sdk: SpotifyApi
): Promise<CurrentlyPlaying> {
  try {
    const res = await sdk.player.getCurrentlyPlayingTrack();
    if (!res || !res.item || res.item.type !== 'track') {
      return { trackId: null, isPlaying: false, progressMs: 0 };
    }
    return {
      trackId: res.item.id,
      isPlaying: res.is_playing,
      progressMs: res.progress_ms ?? 0,
    };
  } catch {
    return { trackId: null, isPlaying: false, progressMs: 0 };
  }
}
