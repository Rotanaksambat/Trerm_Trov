import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Star } from 'lucide-react';
import type { Locale } from '@/i18n';
import { api } from '@/lib/api';

export default async function ProductDetailPage({
  params: { locale, id },
}: {
  params: { locale: Locale; id: string };
}) {
  const [product, t] = await Promise.all([api.getProduct(id), getTranslations('products')]);
  const name = locale === 'km' ? product.nameKm : product.nameEn;
  const description = locale === 'km' ? product.descriptionKm : product.descriptionEn;

  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-2">
      <div className="relative aspect-square overflow-hidden rounded-lg border border-panel-border bg-panel">
        {product.imageUrl ? (
          <Image src={product.imageUrl} alt={name} fill className="object-cover" />
        ) : null}
      </div>

      <div>
        {product.brand ? (
          <p className="text-sm uppercase tracking-wide text-ivory-dim">{product.brand}</p>
        ) : null}
        <h1 className="mt-1 font-display text-3xl text-ivory">{name}</h1>

        <div className="mt-3 flex items-center gap-1 text-gold-soft">
          <Star className="h-4 w-4 fill-current" />
          <span>{product.rating.toFixed(1)}</span>
          <span className="text-ivory-dim">({product.reviewCount} reviews)</span>
        </div>

        <p className="mt-4 font-mono text-2xl text-ivory">
          {product.currency} {Number(product.price).toFixed(2)}
        </p>

        {description ? <p className="mt-6 text-ivory-dim">{description}</p> : null}

        <div className="gilt-rule my-8" />

        <h2 className="mb-4 font-display text-lg text-ivory">Specs</h2>
        <dl className="space-y-3">
          {product.specs?.map((spec: any) => (
            <div key={spec.key} className="flex justify-between border-b border-panel-border pb-2 text-sm">
              <dt className="text-ivory-dim">{locale === 'km' ? spec.labelKm : spec.labelEn}</dt>
              <dd className="font-mono text-ivory">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <Link
          href={`/${locale}/compare?a=${product.id}`}
          className="mt-8 inline-block rounded-md bg-gold px-6 py-3 font-medium text-ink transition-opacity hover:opacity-90"
        >
          {t('compareThis')}
        </Link>
      </div>
    </section>
  );
}
