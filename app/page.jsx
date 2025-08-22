'use client';
import { useEffect, useMemo, useState } from 'react';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';
import productsData from '../lib/products';
import { useSearchParams, useRouter } from 'next/navigation';

export default function HomePage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [selectedCategories, setSelectedCategories] = useState(() => {
    const c = searchParams.get('category');
    return c ? c.split(',') : [];
  });
  const [selectedBrands, setSelectedBrands] = useState(() => {
    const b = searchParams.get('brand');
    return b ? b.split(',') : [];
  });
  const [price, setPrice] = useState(() => {
    const p = searchParams.get('price');
    if (!p) return [0, 2000];
    const [min, max] = p.split('-').map(Number);
    return [min || 0, max || 2000];
  });
  const [query, setQuery] = useState(searchParams.get('q') || '');

  // Keep URL in sync
  useEffect(() => {
    const sp = new URLSearchParams();
    if (selectedCategories.length) sp.set('category', selectedCategories.join(','));
    if (selectedBrands.length) sp.set('brand', selectedBrands.join(','));
    if (query) sp.set('q', query);
    if (price) sp.set('price', `${price[0]}-${price[1]}`);
    const qs = sp.toString();
    router.replace(qs ? `/?${qs}` : '/');
  }, [selectedCategories, selectedBrands, price, query, router]);

  // Filtering logic
  const filtered = useMemo(() => {
    return productsData.filter((p) => {
      const inCategory = selectedCategories.length ? selectedCategories.includes(p.category) : true;
      const inBrand = selectedBrands.length ? selectedBrands.includes(p.brand) : true;
      const inPrice = p.price >= price[0] && p.price <= price[1];
      const inSearch = query
        ? (p.title + ' ' + p.description + ' ' + p.brand + ' ' + p.category).toLowerCase().includes(query.toLowerCase())
        : true;
      return inCategory && inBrand && inPrice && inSearch;
    });
  }, [selectedCategories, selectedBrands, price, query]);

  const categories = [...new Set(productsData.map(p => p.category))];
  const brands = [...new Set(productsData.map(p => p.brand))];

  return (
    <div className="grid grid-cols-1 md:grid-cols-[260px,1fr] gap-6">
      <aside className="card p-4 h-fit sticky top-4">
        <Sidebar
          categories={categories}
          brands={brands}
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          selectedBrands={selectedBrands}
          setSelectedBrands={setSelectedBrands}
          price={price}
          setPrice={setPrice}
          query={query}
          setQuery={setQuery}
        />
      </aside>

      <section className="space-y-4">
        {filtered.length === 0 ? (
          <div className="card p-8 text-center text-gray-500">No products found. Try adjusting filters.</div>
        ) : (
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
