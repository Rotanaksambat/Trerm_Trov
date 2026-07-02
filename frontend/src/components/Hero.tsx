'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '@/i18n';
import { AIVerdictSeal } from './AIVerdictSeal';

// The hero's job is to show the product, not describe it: two listings
// facing off, with the AI seal as the fulcrum between them. That's the
// platform's whole pitch in one glance, before a single word is read.
export function Hero({ locale }: { locale: Locale }) {
  const t = useTranslations('hero');

  return (
    <section className="relative overflow-hidden border-b border-panel-border">
      <div className="pointer-events-none absolute inset-0 bg-krama-weave opacity-[0.04]" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-gold">
          {t('eyebrow')}
        </p>
        <h1 className="max-w-2xl font-display text-4xl leading-[1.1] text-ivory sm:text-5xl">
          {t('title')}
        </h1>
        <p className="mt-5 max-w-xl text-ivory-dim">{t('subtitle')}</p>

        <Link
          href={`/${locale}/compare`}
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 font-medium text-ink transition-opacity hover:opacity-90"
        >
          {t('cta')}
          <ArrowRight className="h-4 w-4" />
        </Link>

        {/* The duel */}
        <div className="mt-16 flex items-center justify-center gap-4 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="h-40 w-32 rounded-lg border border-panel-border bg-panel sm:h-52 sm:w-40"
          />

          <div className="flex flex-col items-center gap-2">
            <span className="font-display text-sm text-ivory-dim">{t('vsLabel')}</span>
            <AIVerdictSeal label={t('sealCaption')} score={87} />
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="h-40 w-32 rounded-lg border border-gold/60 bg-panel shadow-seal sm:h-52 sm:w-40"
          />
        </div>
      </div>
    </section>
  );
}
