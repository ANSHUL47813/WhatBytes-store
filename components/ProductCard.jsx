'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '../store/cartStore';
import RatingStars from './RatingStars';

export default function ProductCard({ product }) {
  const add = useCartStore(s => s.add);

  return (
    <div className="card overflow-hidden">
      <Link href={`/product/${product.id}`} className="block relative aspect-square">
        <Image src={product.image} alt={product.title} fill className="object-cover" />
      </Link>
      <div className="p-4 space-y-2">
        <Link href={`/product/${product.id}`} className="font-medium line-clamp-1">{product.title}</Link>
        <RatingStars rating={product.rating} />
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold">₹{product.price}</div>
          <button className="btn-primary" onClick={() => add(product, 1)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
