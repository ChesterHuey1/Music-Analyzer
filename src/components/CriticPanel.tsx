import { useState } from 'react';
import { BigBoss } from './BigBoss';
import { SpeechBubble } from './SpeechBubble';
import type { Critique, Track } from '../types';
import { colorFor } from '../utils/colors';

interface Props {
  track: Track | null;
  critique: Critique | null;
  isLoading: boolean;
}

export function CriticPanel({ track, critique, isLoading }: Props) {
  const [isTyping, setIsTyping] = useState(false);
  const speakingKey = critique?.trackId ?? (isLoading ? `loading:${track?.id}` : 'idle');

  return (
    <div className="flex flex-col h-full">
      <p className="text-[10px] font-bold tracking-label uppercase text-ink-4 mb-2">
        Your Judge
      </p>
      <div className="bg-surface border border-border rounded-lg flex flex-col items-center px-5 pt-6 pb-5 flex-1">
        <BigBoss critique={critique} isTyping={isTyping} />

        <div className="w-full mt-3 mb-3">
          <SpeechBubble
            text={critique?.text ?? ''}
            isLoading={isLoading}
            speakingKey={speakingKey}
            onTypingChange={setIsTyping}
          />
        </div>

        {/* "Currently judging" card */}
        {track && (
          <div className="bg-bg border border-border rounded-md px-3 py-2.5 w-full mt-2">
            <p className="text-[9px] font-bold tracking-label uppercase text-ink-4 mb-1">
              Currently Judging
            </p>
            <div className="flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full animate-blink shrink-0"
                style={{ background: colorFor(track.id) }}
              />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-ink truncate">{track.title}</p>
                <p className="text-[10px] text-ink-4 truncate">{track.artist}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
