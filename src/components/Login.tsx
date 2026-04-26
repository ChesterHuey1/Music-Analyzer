import { useAuth } from '../store/useAuth';
import { BigBoss } from './BigBoss';

export function Login() {
  const login = useAuth((s) => s.login);
  const error = useAuth((s) => s.error);

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <div className="flex justify-center mb-4">
          <BigBoss size={140} critique={null} isTyping={false} />
        </div>
        <h1 className="font-serif italic text-[34px] leading-[1.05] text-ink mb-3">
          Big Boss is ready to judge your taste.
        </h1>
        <p className="text-[13px] text-ink-2 leading-relaxed mb-7">
          Connect your Spotify, pick a playlist, and let the boss roast every song
          as it plays. He'll deliver a final verdict and tell you what you{' '}
          <span className="italic font-serif">should</span> be listening to.
        </p>
        <button
          onClick={() => void login()}
          className="bg-ink text-bg font-semibold text-[13px] px-6 py-3 rounded-md hover:bg-ink-2 transition-colors"
        >
          Connect Spotify
        </button>
        <p className="text-[10px] text-ink-4 mt-4">
          Read-only access to your playlists and currently-playing track.
        </p>
        {error && (
          <p className="text-[11px] text-red-500 mt-3 border border-red-200 bg-red-50 rounded-md px-3 py-2">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
