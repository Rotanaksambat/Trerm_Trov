import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n';
import { ProductCard } from '@/components/ProductCard';
import { api } from '@/lib/api';

export default async function ProductsPage({
  params: { locale },
  searchParams,
}: {
  params: { locale: Locale };
  searchParams: { search?: string; category?: string };
}) {
  const t = await getTranslations('products');
  const products = await api.listProducts(searchParams).catch(() => []);

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="mb-8 font-display text-3xl text-ivory">{t('title')}</h1>

      <form className="mb-8">
        <input
          type="search"
          name="search"
          defaultValue={searchParams.search}
          placeholder={t('searchPlaceholder')}
          className="w-full max-w-md rounded-md border border-panel-border bg-panel px-4 py-2 text-ivory placeholder:text-ivory-dim focus:border-gold focus:outline-none"
        />
      </form>

      {products.length === 0 ? (
        <p className="text-ivory-dim">{t('empty')}</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))}
        </div>
      )}
    </section>
  );
}
