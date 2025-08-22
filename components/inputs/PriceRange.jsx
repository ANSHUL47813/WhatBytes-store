'use client';
import { useState, useEffect } from 'react';

export default function PriceRange({ value = [0, 2000], onChange, min = 0, max = 2000 }) {
  const [local, setLocal] = useState(value);
  useEffect(() => setLocal(value), [value]);

  function setMin(v) {
    const nv = [Math.min(Math.max(min, v), local[1]), local[1]];
    setLocal(nv); onChange(nv);
  }
  function setMax(v) {
    const nv = [local[0], Math.max(Math.min(max, v), local[0])];
    setLocal(nv); onChange(nv);
  }

  return (
    <div className="space-y-2">
      <input type="range" min={min} max={max} value={local[0]} onChange={(e) => setMin(Number(e.target.value))} className="range" />
      <input type="range" min={min} max={max} value={local[1]} onChange={(e) => setMax(Number(e.target.value))} className="range" />
      <div className="text-xs text-gray-500">Drag both sliders to set min & max.</div>
    </div>
  );
}
