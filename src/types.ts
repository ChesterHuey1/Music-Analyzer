export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationMs: number;
  coverUrl: string | null;
  uri: string;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  trackCount: number;
  imageUrl: string | null;
}

export interface Critique {
  trackId: string;
  text: string;
  rating: 'love' | 'meh' | 'hate';
  createdAt: number;
}

export interface FinalReport {
  verdict: string;
  recommendations: { title: string; artist: string; reason: string }[];
}
