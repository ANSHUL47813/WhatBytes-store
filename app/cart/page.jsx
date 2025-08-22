'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '../../store/cartStore';

export default function CartPage() {
  const { items, remove, updateQty, clear } = useCartStore();

  const total = items.reduce((sum, it) => sum + it.product.price * it.qty, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr,1fr] gap-6">
      <div className="card p-4">
        <h2 className="text-lg font-semibold mb-4">Cart</h2>
        {items.length === 0 ? (
          <div className="text-gray-500">Your cart is empty. <Link href="/" className="underline">Continue shopping</Link></div>
        ) : (
          <ul className="space-y-4">
            {items.map(({ product, qty }) => (
              <li key={product.id} className="flex items-center gap-4">
                <div className="relative h-20 w-20 rounded-lg overflow-hidden">
                  <Image src={product.image} alt={product.title} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{product.title}</div>
                  <div className="text-sm text-gray-500">₹{product.price} ×</div>
                </div>
                <input
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => updateQty(product.id, Math.max(1, Number(e.target.value)))}
                  className="input w-20"
                />
                <div className="w-24 text-right font-semibold">₹{(product.price * qty).toFixed(2)}</div>
                <button onClick={() => remove(product.id)} className="btn border border-gray-300 dark:border-white/10">Remove</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="card p-4 h-fit">
        <h2 className="text-lg font-semibold mb-4">Summary</h2>
        <div className="flex justify-between py-1">
          <span>Subtotal</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between py-1">
          <span>Shipping</span>
          <span>₹0.00</span>
        </div>
        <hr className="my-3 opacity-50" />
        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
        <button className="btn-primary w-full mt-4">Checkout</button>
        <button onClick={clear} className="btn w-full mt-2 border border-gray-300 dark:border-white/10">Clear Cart</button>
      </div>
    </div>
  );
}
