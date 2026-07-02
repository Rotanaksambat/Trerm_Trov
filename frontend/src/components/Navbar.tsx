import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Scale } from 'lucide-react';
import type { Locale } from '@/i18n';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navbar({ locale }: { locale: Locale }) {
  const t = useTranslations('nav');

  return (
    <header className="sticky top-0 z-40 border-b border-panel-border bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <Scale className="h-5 w-5 text-gold" strokeWidth={1.75} />
          <span className="font-display text-xl tracking-tight text-ivory">
            Trov <span className="font-display-km text-gold">ត្រូវ</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-ivory-dim md:flex">
          <Link href={`/${locale}/products`} className="transition-colors hover:text-ivory">
            {t('products')}
          </Link>
          <Link href={`/${locale}/compare`} className="transition-colors hover:text-ivory">
            {t('compare')}
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href={`/${locale}/login`}
            className="hidden text-sm text-ivory-dim transition-colors hover:text-ivory sm:inline"
          >
            {t('login')}
          </Link>
          <LanguageSwitcher locale={locale} />
        </div>
      </div>
    </header>
  );
}
