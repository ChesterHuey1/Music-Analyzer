import { useEffect } from 'react';
import { useAuth } from './store/useAuth';
import { useSession } from './store/useSession';
import { Login } from './components/Login';
import { PlaylistPicker } from './components/PlaylistPicker';
import { Analyzer } from './components/Analyzer';

export default function App() {
  const sdk = useAuth((s) => s.sdk);
  const ready = useAuth((s) => s.ready);
  const init = useAuth((s) => s.init);
  const playlist = useSession((s) => s.playlist);

  useEffect(() => {
    void init();
  }, [init]);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[12px] italic text-ink-4 font-serif">Loading...</p>
      </div>
    );
  }

  if (!sdk) return <Login />;
  if (!playlist) return <PlaylistPicker />;
  return <Analyzer />;
}
