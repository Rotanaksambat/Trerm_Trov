import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n';
import { CompareArena } from '@/components/CompareArena';

export default async function ComparePage({
  params: { locale },
  searchParams,
}: {
  params: { locale: Locale };
  searchParams: { a?: string; b?: string };
}) {
  const t = await getTranslations('compare');

  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="font-display text-3xl text-ivory">{t('title')}</h1>
      <p className="mt-2 text-ivory-dim">{t('subtitle')}</p>

      <div className="mt-10">
        <CompareArena locale={locale} prefillA={searchParams.a} prefillB={searchParams.b} />
      </div>
    </section>
  );
}
