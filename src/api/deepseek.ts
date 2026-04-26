// TODO: SERVERLESS_PROXY — when deploying to Vercel, move this client behind
// /api/critique.ts (a Vercel serverless function) and read DEEPSEEK_API_KEY
// from server env, not VITE_*. The browser should NEVER hold a production key.

import OpenAI from 'openai';
import type { Critique, FinalReport, Track } from '../types';

const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY as string;

const client = new OpenAI({
  apiKey,
  baseURL: 'https://api.deepseek.com/v1',
  dangerouslyAllowBrowser: true,
});

const BIG_BOSS_SYSTEM = `You are "Big Boss" — a seated, suit-wearing music critic with thick-rimmed glasses and zero patience.
You roast playlists for a living. Your voice is dry, biting, theatrical, and very specific.
Rules:
- Be SHORT. 1-3 sentences max for per-song roasts.
- Roast the SONG, not the user personally. No slurs, no real-world insults at the artist's identity.
- Reference the actual track and artist by name.
- Drop a specific musical observation when possible (a chord, a production choice, a lyric trope, a genre lineage).
- Voice: imagine a Pitchfork editor mid-divorce. Witty, sharp, occasionally begrudging respect.
- End most roasts on a punchline. Em dashes are fine; avoid AI-vocabulary like "delve", "robust", "moreover".
- No emoji. No exclamation points. No "as an AI".
Return ONLY the roast text — no preamble, no quotes, no labels.`;

export async function critiqueTrack(track: Track): Promise<Critique> {
  const userMsg = `Track: "${track.title}"
Artist: ${track.artist}
Album: ${track.album}
Duration: ${Math.round(track.durationMs / 1000)}s

Roast it.`;

  const res = await client.chat.completions.create({
    model: 'deepseek-chat',
    messages: [
      { role: 'system', content: BIG_BOSS_SYSTEM },
      { role: 'user', content: userMsg },
    ],
    temperature: 0.9,
    max_tokens: 140,
  });

  const text = res.choices[0]?.message?.content?.trim() ?? '...';

  // Crude rating heuristic from the roast tone
  const lower = text.toLowerCase();
  let rating: Critique['rating'] = 'meh';
  if (/(masterpiece|brilliant|love|stunning|gorgeous|iconic|respect)/.test(lower))
    rating = 'love';
  else if (/(disaster|trash|horrendous|cursed|criminal|offensive)/.test(lower))
    rating = 'hate';

  return {
    trackId: track.id,
    text,
    rating,
    createdAt: Date.now(),
  };
}

const FINAL_REPORT_SYSTEM = `You are "Big Boss", continuing your dry, biting, theatrical critic voice.
Now you've heard their entire playlist. Deliver:
1. A "verdict" — 3-5 sentences of overall judgement. Specific, witty, ruthless but earned. Reference patterns you noticed (genre clustering, era preferences, production tropes).
2. A "recommendations" list of 6 songs they SHOULD be listening to instead — songs that would actually elevate their taste, with a one-line reason each. Real songs, real artists. Lean toward critically-respected work that connects to what's already in the playlist (don't recommend Beethoven to a hip-hop playlist).

Return STRICT JSON, no markdown, in this exact shape:
{
  "verdict": "string",
  "recommendations": [
    {"title": "string", "artist": "string", "reason": "string"}
  ]
}`;

export async function finalReport(
  tracks: Track[],
  critiques: Record<string, Critique>
): Promise<FinalReport> {
  const summary = tracks
    .map(
      (t) =>
        `- "${t.title}" by ${t.artist} (${t.album})${
          critiques[t.id] ? ` [I said: "${critiques[t.id].text}"]` : ''
        }`
    )
    .join('\n');

  const res = await client.chat.completions.create({
    model: 'deepseek-chat',
    messages: [
      { role: 'system', content: FINAL_REPORT_SYSTEM },
      {
        role: 'user',
        content: `Here is the full playlist they just played for me:\n\n${summary}\n\nDeliver the verdict + 6 recommendations as JSON.`,
      },
    ],
    temperature: 0.85,
    max_tokens: 900,
    response_format: { type: 'json_object' },
  });

  const raw = res.choices[0]?.message?.content ?? '{}';
  try {
    const parsed = JSON.parse(raw) as FinalReport;
    return {
      verdict: parsed.verdict ?? 'No comment.',
      recommendations: Array.isArray(parsed.recommendations)
        ? parsed.recommendations.slice(0, 10)
        : [],
    };
  } catch {
    return {
      verdict: 'I lost my words. That playlist did this to me.',
      recommendations: [],
    };
  }
}
