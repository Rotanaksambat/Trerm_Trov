'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link2, Search, Sparkles } from 'lucide-react';
import type { Locale } from '@/i18n';
import { api } from '@/lib/api';
import { AIVerdictSeal } from './AIVerdictSeal';
import { ProductPicker } from './ProductPicker';

type SideInput = { type: 'catalog' | 'url'; value: string };

const emptySide = (): SideInput => ({ type: 'catalog', value: '' });

export function CompareArena({
  locale,
  prefillA,
  prefillB,
}: {
  locale: Locale;
  prefillA?: string;
  prefillB?: string;
}) {
  const t = useTranslations('compare');
  const [sideA, setSideA] = useState<SideInput>(
    prefillA ? { type: 'catalog', value: prefillA } : emptySide(),
  );
  const [sideB, setSideB] = useState<SideInput>(
    prefillB ? { type: 'catalog', value: prefillB } : emptySide(),
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  const canSubmit = sideA.value.trim().length > 0 && sideB.value.trim().length > 0;

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await api.compare({ productA: sideA, productB: sideB, locale });
      setResult(data);
    } catch (err: any) {
      setError(err.message ?? 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <SideEditor label={t('productA')} side={sideA} onChange={setSideA} locale={locale} />
        <SideEditor label={t('productB')} side={sideB} onChange={setSideB} locale={locale} />
      </div>

      <button
        onClick={handleSubmit}
        disabled={!canSubmit || loading}
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 font-medium text-ink transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Sparkles className="h-4 w-4" />
        {loading ? t('loading') : t('submit')}
      </button>

      {error ? <p className="mt-4 text-sm text-brick">{error}</p> : null}

      <AnimatePresence>
        {result ? <VerdictPanel key="result" result={result} locale={locale} /> : null}
      </AnimatePresence>
    </div>
  );
}

function SideEditor({
  label,
  side,
  onChange,
  locale,
}: {
  label: string;
  side: SideInput;
  onChange: (side: SideInput) => void;
  locale: Locale;
}) {
  const t = useTranslations('compare');

  return (
    <div className="rounded-lg border border-panel-border bg-panel p-5">
      <h3 className="mb-4 font-display text-lg text-ivory">{label}</h3>

      <div className="mb-4 flex gap-1 rounded-full border border-panel-border p-1 text-xs">
        <button
          onClick={() => onChange({ type: 'catalog', value: '' })}
          className={`flex flex-1 items-center justify-center gap-1 rounded-full py-1.5 ${
            side.type === 'catalog' ? 'bg-gold text-ink' : 'text-ivory-dim'
          }`}
        >
          <Search className="h-3.5 w-3.5" /> {t('catalogTab')}
        </button>
        <button
          onClick={() => onChange({ type: 'url', value: '' })}
          className={`flex flex-1 items-center justify-center gap-1 rounded-full py-1.5 ${
            side.type === 'url' ? 'bg-gold text-ink' : 'text-ivory-dim'
          }`}
        >
          <Link2 className="h-3.5 w-3.5" /> {t('linkTab')}
        </button>
      </div>

      {side.type === 'catalog' ? (
        <ProductPicker
          locale={locale}
          selectedId={side.value}
          onSelect={(id) => onChange({ type: 'catalog', value: id })}
        />
      ) : (
        <input
          type="url"
          value={side.value}
          onChange={(e) => onChange({ type: 'url', value: e.target.value })}
          placeholder={t('linkPlaceholder')}
          className="w-full rounded-md border border-panel-border bg-ink px-3 py-2 text-sm text-ivory placeholder:text-ivory-dim focus:border-gold focus:outline-none"
        />
      )}
    </div>
  );
}

function VerdictPanel({ result, locale }: { result: any; locale: Locale }) {
  const t = useTranslations('compare');
  const aWins = result.winner === 'A';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-12 rounded-lg border border-panel-border bg-panel p-6"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_auto_1fr]">
        <ProductResultCard
          data={result.productA}
          score={result.scoreA}
          breakdown={result.breakdownA}
          isWinner={aWins}
        />
        <div className="flex items-center justify-center">
          <AIVerdictSeal label={t('winner')} score={Math.max(result.scoreA, result.scoreB)} />
        </div>
        <ProductResultCard
          data={result.productB}
          score={result.scoreB}
          breakdown={result.breakdownB}
          isWinner={!aWins}
        />
      </div>

      <div className="gilt-rule my-8" />

      <h3 className="mb-2 font-display text-lg text-gold">{t('verdictTitle')}</h3>
      <p className="whitespace-pre-line text-ivory-dim">{result.verdict}</p>
    </motion.div>
  );
}

function ProductResultCard({
  data,
  score,
  breakdown,
  isWinner,
}: {
  data: any;
  score: number;
  breakdown: Record<string, number>;
  isWinner: boolean;
}) {
  const t = useTranslations('compare');

  return (
    <div
      className={`rounded-md border p-4 ${
        isWinner ? 'border-gold bg-gold/5' : 'border-panel-border'
      }`}
    >
      <h4 className="font-display text-base text-ivory">{data.name}</h4>
      {data.price != null ? (
        <p className="mt-1 font-mono text-sm text-ivory-dim">
          {data.currency ?? ''} {data.price}
        </p>
      ) : null}

      <p className="mt-3 font-mono text-3xl text-gold">{score}</p>
      <p className="text-xs uppercase tracking-wide text-ivory-dim">{t('scoreLabel')}</p>

      <div className="mt-4 space-y-2">
        {Object.entries(breakdown).map(([key, value]) => (
          <ScoreBar key={key} labelKey={key} value={value} />
        ))}
      </div>
    </div>
  );
}

function ScoreBar({ labelKey, value }: { labelKey: string; value: number }) {
  const t = useTranslations('compare.breakdown');
  const label = t(labelKey as any);

  return (
    <div>
      <div className="mb-1 flex justify-between text-[11px] text-ivory-dim">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-ink">
        <div className="h-full rounded-full bg-jade" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
