'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/i18n';
import { api } from '@/lib/api';
import type { ProductSummary } from './ProductCard';

export function ProductPicker({
  locale,
  selectedId,
  onSelect,
}: {
  locale: Locale;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const t = useTranslations('compare');
  const [search, setSearch] = useState('');
  const [results, setResults] = useState<ProductSummary[]>([]);

  useEffect(() => {
    // Small debounce so we're not firing a request on every keystroke.
    const handle = setTimeout(() => {
      api
        .listProducts({ search })
        .then(setResults)
        .catch(() => setResults([]));
    }, 250);
    return () => clearTimeout(handle);
  }, [search]);

  const selected = results.find((p) => p.id === selectedId);

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={t('searchPlaceholder')}
        className="w-full rounded-md border border-panel-border bg-ink px-3 py-2 text-sm text-ivory placeholder:text-ivory-dim focus:border-gold focus:outline-none"
      />

      {selected ? (
        <p className="mt-2 text-xs text-gold-soft">
          {locale === 'km' ? selected.nameKm : selected.nameEn}
        </p>
      ) : null}

      {results.length > 0 ? (
        <ul className="mt-2 max-h-48 space-y-1 overflow-y-auto">
          {results.map((product) => (
            <li key={product.id}>
              <button
                onClick={() => onSelect(product.id)}
                className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                  product.id === selectedId
                    ? 'bg-gold text-ink'
                    : 'text-ivory-dim hover:bg-ink'
                }`}
              >
                {locale === 'km' ? product.nameKm : product.nameEn}
                <span className="ml-2 font-mono text-xs opacity-70">
                  {product.currency} {product.price.toFixed(2)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
