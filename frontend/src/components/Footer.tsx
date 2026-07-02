import { useTranslations } from 'next-intl';

export function Footer() {
  const t = useTranslations('footer');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-panel-border">
      <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-ivory-dim">
        <div className="gilt-rule mb-6" />
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p>{t('tagline')}</p>
          <p>
            © {year} Trov. {t('rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
