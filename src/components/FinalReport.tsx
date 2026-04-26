import { motion } from 'framer-motion';
import type { FinalReport as Report } from '../types';
import { BigBoss } from './BigBoss';

interface Props {
  report: Report | null;
  isLoading: boolean;
  onReset: () => void;
}

export function FinalReport({ report, isLoading, onReset }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-surface border border-border rounded-lg p-7"
    >
      <div className="flex items-start gap-5 mb-6">
        <div className="shrink-0">
          <BigBoss size={100} critique={null} isTyping={false} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-bold tracking-label uppercase text-ink-4 mb-1.5">
            Final Verdict
          </p>
          <h2 className="font-serif italic text-[24px] text-ink leading-[1.15] mb-3">
            Big Boss has finished his judgement.
          </h2>
          <p className="font-serif italic text-[14px] text-ink-2 leading-[1.55] min-h-[40px]">
            {isLoading ? 'Drafting the verdict...' : report?.verdict ?? '...'}
          </p>
        </div>
      </div>

      <div className="border-t border-border pt-5">
        <p className="text-[10px] font-bold tracking-label uppercase text-ink-4 mb-3">
          What You Should Be Listening To
        </p>
        {isLoading && (
          <p className="text-[12px] italic text-ink-4">
            Crafting recommendations...
          </p>
        )}
        <ol className="space-y-3">
          {(report?.recommendations ?? []).map((r, i) => (
            <li key={`${r.title}-${i}`} className="flex gap-3">
              <span className="text-[11px] font-bold text-ink-4 tabular w-5 shrink-0 pt-0.5">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-ink">
                  {r.title}{' '}
                  <span className="text-ink-3 font-normal">— {r.artist}</span>
                </p>
                <p className="text-[11px] text-ink-3 leading-snug mt-0.5">
                  {r.reason}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="border-t border-border mt-6 pt-5 flex justify-end">
        <button
          onClick={onReset}
          className="text-[12px] font-semibold text-ink-2 border border-border rounded-md px-4 py-2 hover:bg-[#FAFAF7] transition-colors"
        >
          Pick another playlist
        </button>
      </div>
    </motion.div>
  );
}
