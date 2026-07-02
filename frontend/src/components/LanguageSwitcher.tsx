'use client';

import { usePathname, useRouter } from 'next/navigation';
import type { Locale } from '@/i18n';

const LABELS: Record<Locale, string> = { en: 'EN', km: 'ខ្មែរ' };

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = (target: Locale) => {
    const segments = pathname.split('/');
    segments[1] = target; // [locale] is always the first path segment
    router.push(segments.join('/'));
  };

  return (
    <div className="flex items-center gap-1 rounded-full border border-panel-border p-1 text-sm">
      {(['en', 'km'] as const).map((code) => (
        <button
          key={code}
          onClick={() => switchTo(code)}
          aria-current={locale === code}
          className={`rounded-full px-3 py-1 transition-colors ${
            locale === code
              ? 'bg-gold text-ink font-medium'
              : 'text-ivory-dim hover:text-ivory'
          }`}
        >
          {LABELS[code]}
        </button>
      ))}
    </div>
  );
}
