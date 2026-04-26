import { useQuery } from '@tanstack/react-query';
import { fetchUserPlaylists } from '../api/spotify';
import { useAuth } from '../store/useAuth';
import { useSession } from '../store/useSession';
import type { Playlist } from '../types';

export function PlaylistPicker() {
  const sdk = useAuth((s) => s.sdk);
  const setPlaylist = useSession((s) => s.setPlaylist);

  const { data, isLoading, error } = useQuery({
    queryKey: ['playlists'],
    enabled: !!sdk,
    queryFn: () => fetchUserPlaylists(sdk!),
  });

  return (
    <div className="max-w-[1040px] mx-auto px-7 pt-10 pb-12">
      <div className="mb-8">
        <p className="text-[10px] font-bold tracking-label uppercase text-ink-4 mb-2">
          Step One
        </p>
        <h1 className="font-serif italic text-[32px] text-ink leading-[1.1] mb-1">
          Pick a playlist for Big Boss to dismantle.
        </h1>
        <p className="text-[12px] text-ink-3">
          Then play it from any Spotify device. He'll roast each song as it comes on.
        </p>
      </div>

      {isLoading && (
        <p className="text-[12px] text-ink-4 italic font-serif">Fetching your playlists...</p>
      )}
      {error && (
        <p className="text-[12px] text-[#B83050]">
          Couldn't load playlists. Try logging out and back in.
        </p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {(data ?? []).map((p) => (
          <PlaylistCard key={p.id} p={p} onPick={() => setPlaylist(p)} />
        ))}
      </div>
    </div>
  );
}

function PlaylistCard({ p, onPick }: { p: Playlist; onPick: () => void }) {
  return (
    <button
      onClick={onPick}
      className="text-left bg-surface border border-border rounded-lg p-3 hover:bg-[#FAFAF7] transition-colors group"
    >
      <div
        className="w-full aspect-square bg-bg rounded-md overflow-hidden mb-2.5 border border-border"
      >
        {p.imageUrl ? (
          // eslint-disable-next-line jsx-a11y/alt-text
          <img src={p.imageUrl} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ink-4 font-serif italic text-[14px]">
            no art
          </div>
        )}
      </div>
      <p className="text-[12px] font-semibold text-ink truncate" title={p.name}>
        {p.name}
      </p>
      <p className="text-[10px] text-ink-4">{p.trackCount} tracks</p>
    </button>
  );
}
