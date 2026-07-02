const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}/api${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
    // Product/catalog data changes rarely enough that a short revalidate
    // window is worth the reduced load; comparisons always go through POST
    // and are never cached.
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message ?? `Request to ${path} failed with ${res.status}`);
  }

  return res.json();
}

export const api = {
  listProducts: (params?: { category?: string; search?: string }) => {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    return request<import('@/components/ProductCard').ProductSummary[]>(
      `/products${query ? `?${query}` : ''}`,
    );
  },
  getProduct: (id: string) => request<any>(`/products/${id}`),
  compare: (payload: {
    productA: { type: 'catalog' | 'url'; value: string };
    productB: { type: 'catalog' | 'url'; value: string };
    locale: 'en' | 'km';
  }) =>
    request<any>('/comparisons', {
      method: 'POST',
      body: JSON.stringify(payload),
      next: undefined,
      cache: 'no-store',
    }),
};
