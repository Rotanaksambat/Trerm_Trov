import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/i18n';

export interface ProductSummary {
  id: string;
  nameEn: string;
  nameKm: string;
  brand: string | null;
  price: number;
  currency: string;
  rating: number;
  reviewCount: number;
  imageUrl: string | null;
}

export function ProductCard({
  product,
  locale,
}: {
  product: ProductSummary;
  locale: Locale;
}) {
  const t = useTranslations('products');
  const name = locale === 'km' ? product.nameKm : product.nameEn;

  return (
    <div className="group relative overflow-hidden rounded-lg border border-panel-border bg-panel transition-colors hover:border-gold/60">
      {/* Krama-inspired corner accent — quiet unless you look closely */}
      <div className="krama-corner absolute right-0 top-0 h-10 w-10" />

      <div className="relative aspect-square w-full bg-ink">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 300px"
          />
        ) : null}
      </div>

      <div className="p-4">
        {product.brand ? (
          <p className="text-xs uppercase tracking-wide text-ivory-dim">{product.brand}</p>
        ) : null}
        <h3 className="mt-1 font-display text-lg leading-snug text-ivory">{name}</h3>

        <div className="mt-2 flex items-center gap-1 text-sm text-gold-soft">
          <Star className="h-3.5 w-3.5 fill-current" />
          <span>{product.rating.toFixed(1)}</span>
          <span className="text-ivory-dim">({product.reviewCount})</span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <p className="font-mono text-base text-ivory">
            <span className="text-xs text-ivory-dim">{t('priceFrom')} </span>
            {product.currency} {product.price.toFixed(2)}
          </p>
        </div>

        <div className="mt-4 flex gap-2">
          <Link
            href={`/${locale}/products/${product.id}`}
            className="flex-1 rounded-md border border-panel-border py-2 text-center text-sm text-ivory-dim transition-colors hover:border-gold hover:text-ivory"
          >
            {t('viewDetails')}
          </Link>
          <Link
            href={`/${locale}/compare?a=${product.id}`}
            className="flex-1 rounded-md bg-gold py-2 text-center text-sm font-medium text-ink transition-opacity hover:opacity-90"
          >
            {t('compareThis')}
          </Link>
        </div>
      </div>
    </div>
  );
}
