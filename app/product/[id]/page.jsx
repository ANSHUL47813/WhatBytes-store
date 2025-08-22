'use client';
import Image from 'next/image';
import Link from 'next/link';
import products from '../../../lib/products';
import { useParams } from 'next/navigation';
import { useCartStore } from '../../../store/cartStore';
import RatingStars from '../../../components/RatingStars';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find(p => String(p.id) === String(id));
  const add = useCartStore(s => s.add);
  const [qty, setQty] = React.useState(1);

  if (!product) {
    return <div className="card p-6">Product not found.</div>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="card p-4">
        <div className="relative w-full aspect-square overflow-hidden rounded-xl">
          <Image src={product.image} alt={product.title} fill className="object-cover" />
        </div>
      </div>

      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">{product.title}</h1>
        <RatingStars rating={product.rating} />
        <div className="text-2xl font-bold">₹{product.price}</div>
        <p className="text-gray-500">{product.description}</p>
        <div className="flex items-center gap-2">
          <span className="badge bg-gray-200/60 dark:bg-white/10">{product.category}</span>
          <span className="badge bg-gray-200/60 dark:bg-white/10">{product.brand}</span>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-sm">Qty</label>
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
            className="input w-24"
          />
          <button
            onClick={() => add(product, qty)}
            className="btn-primary"
          >
            Add to Cart
          </button>
          <Link href="/cart" className="btn border border-gray-300 dark:border-white/10">
            Go to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}
