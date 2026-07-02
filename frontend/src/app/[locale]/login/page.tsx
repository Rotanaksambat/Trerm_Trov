'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

export default function LoginPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('nav');
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error('Invalid email or password.');
      const { accessToken } = await res.json();
      // A thesis-scope demo: token kept in memory/localStorage is fine here.
      // Swap for httpOnly cookies before anything resembling production.
      localStorage.setItem('trov_token', accessToken);
      router.push(`/${locale}`);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <section className="mx-auto max-w-sm px-6 py-20">
      <h1 className="mb-8 font-display text-2xl text-ivory">{t('login')}</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-md border border-panel-border bg-panel px-3 py-2 text-ivory placeholder:text-ivory-dim focus:border-gold focus:outline-none"
        />
        <input
          type="password"
          required
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-md border border-panel-border bg-panel px-3 py-2 text-ivory placeholder:text-ivory-dim focus:border-gold focus:outline-none"
        />
        {error ? <p className="text-sm text-brick">{error}</p> : null}
        <button
          type="submit"
          className="w-full rounded-md bg-gold py-2.5 font-medium text-ink transition-opacity hover:opacity-90"
        >
          {t('login')}
        </button>
      </form>
    </section>
  );
}
