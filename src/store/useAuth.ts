import { create } from 'zustand';
import { SpotifyApi } from '@spotify/web-api-ts-sdk';

const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID as string;
// Build redirect URI from the current origin so it always matches the protocol
// the user is actually on (http or https). Register both in the Spotify dashboard.
const REDIRECT_URI = `${window.location.origin}/callback`;

const SCOPES = [
  'playlist-read-private',
  'playlist-read-collaborative',
  'user-read-currently-playing',
  'user-read-playback-state',
  'user-read-email',
  'user-read-private',
];

interface AuthState {
  sdk: SpotifyApi | null;
  ready: boolean;
  error: string | null;
  init: () => Promise<void>;
  login: () => void;
  logout: () => void;
}

export const useAuth = create<AuthState>((set) => ({
  sdk: null,
  ready: false,
  error: null,

  init: async () => {
    if (!CLIENT_ID || !REDIRECT_URI) {
      set({ ready: true, error: 'Missing Spotify credentials in .env' });
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const hasCode = params.has('code');
    const hasState = params.has('state');

    // Case 1: Spotify redirected back with the auth code — exchange it
    if (hasCode && hasState) {
      try {
        const sdk = SpotifyApi.withUserAuthorization(CLIENT_ID, REDIRECT_URI, SCOPES);
        // authenticate() detects the ?code= in the URL, exchanges it for a token,
        // stores it in localStorage, then removes the code from the URL.
        await sdk.authenticate();
        set({ sdk, ready: true, error: null });
        return;
      } catch (e) {
        console.error('Spotify callback exchange failed:', e);
        set({ sdk: null, ready: true, error: 'Spotify login failed. Please try again.' });
        return;
      }
    }

    // Case 2: Returning user — check if we have a valid stored token
    try {
      const sdk = SpotifyApi.withUserAuthorization(CLIENT_ID, REDIRECT_URI, SCOPES);
      const token = await sdk.getAccessToken();
      if (token) {
        set({ sdk, ready: true, error: null });
        return;
      }
    } catch {
      // no stored token — that's fine, show login screen
    }

    // Case 3: Not authed — show login screen
    set({ sdk: null, ready: true, error: null });
  },

  // Kick off the PKCE redirect — user leaves the app here and comes back via callback
  login: () => {
    const sdk = SpotifyApi.withUserAuthorization(CLIENT_ID, REDIRECT_URI, SCOPES);
    // Fire-and-forget: authenticate() immediately redirects the browser to Spotify
    void sdk.authenticate();
  },

  logout: () => {
    Object.keys(localStorage)
      .filter((k) => k.startsWith('spotify-sdk:'))
      .forEach((k) => localStorage.removeItem(k));
    set({ sdk: null, error: null });
  },
}));
