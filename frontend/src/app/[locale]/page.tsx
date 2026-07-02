import { useTranslations } from 'next-intl';
import type { Locale } from '@/i18n';
import { Hero } from '@/components/Hero';
import { ProductCard } from '@/components/ProductCard';
import { api } from '@/lib/api';

export default async function HomePage({ params: { locale } }: { params: { locale: Locale } }) {
  const products = await api.listProducts().catch(() => []);

  return (
    <>
      <Hero locale={locale} />
      {products.length > 0 ? (
        <FeaturedProducts products={products.slice(0, 3)} locale={locale} />
      ) : null}
    </>
  );
}

function FeaturedProducts({
  products,
  locale,
}: {
  products: Awaited<ReturnType<typeof api.listProducts>>;
  locale: Locale;
}) {
  const t = useTranslations('products');
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="mb-6 font-display text-2xl text-ivory">{t('title')}</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} locale={locale} />
        ))}
      </div>
    </section>
  );
}
