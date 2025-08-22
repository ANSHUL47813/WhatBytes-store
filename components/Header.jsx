'use client';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ShoppingCart, UserRound, Search } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useEffect, useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const count = useCartStore((s) => s.items.reduce((sum, it) => sum + it.qty, 0));
  const [q, setQ] = useState(searchParams.get('q') || '');

  useEffect(() => {
    setQ(searchParams.get('q') || '');
  }, [searchParams]);

  function submit(e) {
    e.preventDefault();
    const sp = new URLSearchParams(Array.from(searchParams.entries()));
    if (q) sp.set('q', q); else sp.delete('q');
    router.push(`${pathname}?${sp.toString()}`);
  }

  return (
    <header className="border-b border-gray-200/70 dark:border-white/10">
      <div className="container py-3 flex items-center gap-4">
        {/* Logo */}
        <Link href="/" className="font-extrabold text-xl tracking-tight">Whatbytes</Link>

        {/* Search */}
        <form onSubmit={submit} className="flex-1 hidden md:flex">
          <div className="relative w-full">
            <input
              className="input pl-10"
              placeholder="Search products..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-60" />
          </div>
        </form>

        {/* Icons */}
        <nav className="ml-auto flex items-center gap-2">
          <Link href="/cart" className="relative btn border border-gray-300 dark:border-white/10">
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 badge bg-black text-white dark:bg-white dark:text-black">
                {count}
              </span>
            )}
          </Link>
          <button className="btn border border-gray-300 dark:border-white/10">
            <UserRound className="h-5 w-5" />
          </button>
        </nav>
      </div>
    </header>
  );
}
