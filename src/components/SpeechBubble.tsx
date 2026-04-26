import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface Props {
  text: string;
  isLoading: boolean;
  speakingKey: string; // changes per critique → restart typewriter
  onTypingChange?: (typing: boolean) => void;
}

export function SpeechBubble({ text, isLoading, speakingKey, onTypingChange }: Props) {
  const [shown, setShown] = useState('');

  useEffect(() => {
    if (isLoading) {
      setShown('');
      onTypingChange?.(false);
      return;
    }
    if (!text) {
      setShown('');
      return;
    }
    setShown('');
    onTypingChange?.(true);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) {
        window.clearInterval(id);
        onTypingChange?.(false);
      }
    }, 22);
    return () => {
      window.clearInterval(id);
      onTypingChange?.(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speakingKey, isLoading, text]);

  return (
    <div className="relative w-full">
      {/* tail */}
      <div
        className="absolute left-1/2 -top-1.5 -translate-x-1/2 w-0 h-0"
        style={{
          borderLeft: '6px solid transparent',
          borderRight: '6px solid transparent',
          borderBottom: '6px solid #E4DFD9',
        }}
      />
      <div
        className="absolute left-1/2 -top-[5px] -translate-x-1/2 w-0 h-0"
        style={{
          borderLeft: '5px solid transparent',
          borderRight: '5px solid transparent',
          borderBottom: '5px solid #F3F1EE',
        }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={speakingKey}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25 }}
          className="bg-bg border border-border rounded-lg px-4 py-3 text-center"
        >
          <p
            className="font-serif italic text-[12.5px] leading-[1.5] text-ink-2 min-h-[42px]"
            aria-live="polite"
          >
            {isLoading ? (
              <span className="inline-flex gap-1 items-center text-ink-4 not-italic">
                <span className="w-1 h-1 rounded-full bg-ink-4 animate-blink" />
                <span
                  className="w-1 h-1 rounded-full bg-ink-4 animate-blink"
                  style={{ animationDelay: '0.2s' }}
                />
                <span
                  className="w-1 h-1 rounded-full bg-ink-4 animate-blink"
                  style={{ animationDelay: '0.4s' }}
                />
              </span>
            ) : (
              <>
                {shown}
                {shown.length < text.length && (
                  <span className="inline-block w-[2px] h-[12px] bg-ink-2 ml-[1px] align-middle animate-blink" />
                )}
              </>
            )}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
