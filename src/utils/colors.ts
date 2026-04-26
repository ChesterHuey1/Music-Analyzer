// Deterministic accent color per track id, in the muted-jewel palette of the reference design.
const PALETTE = [
  '#B83050', // crimson
  '#C97A2D', // ochre
  '#3F6E5C', // forest
  '#3B5A8A', // indigo
  '#7E3F8F', // plum
  '#A8552B', // rust
  '#256B6B', // teal
  '#8C5A2C', // bronze
  '#5C4B8A', // violet
  '#9B3B3B', // brick
];

export function colorFor(id: string): string {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (h * 31 + id.charCodeAt(i)) | 0;
  }
  return PALETTE[Math.abs(h) % PALETTE.length];
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

export function fmtDuration(ms: number): string {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
