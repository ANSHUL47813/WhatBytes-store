'use client';
import PriceRange from './inputs/PriceRange';

export default function Sidebar({
  categories, brands,
  selectedCategories, setSelectedCategories,
  selectedBrands, setSelectedBrands,
  price, setPrice,
  query, setQuery
}) {

  function toggle(array, setArray, value) {
    setArray(array.includes(value) ? array.filter(v => v !== value) : [...array, value]);
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="text-sm font-medium">Search</label>
        <input
          className="input mt-2"
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div>
        <div className="text-sm font-medium mb-2">Categories</div>
        <div className="space-y-2">
          {categories.map((c) => (
            <label key={c} className="flex items-center gap-2">
              <input
                type="checkbox"
                className="checkbox"
                checked={selectedCategories.includes(c)}
                onChange={() => toggle(selectedCategories, setSelectedCategories, c)}
              />
              <span>{c}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <div className="text-sm font-medium mb-2">Brands</div>
        <div className="space-y-2">
          {brands.map((b) => (
            <label key={b} className="flex items-center gap-2">
              <input
                type="checkbox"
                className="checkbox"
                checked={selectedBrands.includes(b)}
                onChange={() => toggle(selectedBrands, setSelectedBrands, b)}
              />
              <span>{b}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <div className="text-sm font-medium mb-2">Price</div>
        <PriceRange value={price} onChange={setPrice} min={0} max={2000} />
        <div className="text-sm text-gray-500 mt-1">₹{price[0]} – ₹{price[1]}</div>
      </div>
    </div>
  );
}
