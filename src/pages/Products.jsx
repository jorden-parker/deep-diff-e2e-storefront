import React, { useEffect, useState } from 'react';
import axios from 'axios';

// Fetches /api/products via axios (XHR). Changed on the feature branch (grid layout).
export default function Products() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    axios.get('/api/products').then((r) => setItems(r.data));
  }, []);
  return (
    <main style={{ padding: '48px 28px' }}>
      <h1 style={{ fontSize: 32, margin: '0 0 16px' }}>Products</h1>
      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8, maxWidth: 360 }}>
        {items.map((p) => (
          <li
            key={p.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '10px 14px',
              border: '1px solid #e5e7eb',
              borderRadius: 8,
            }}
          >
            <span>{p.name}</span>
            <strong>${p.price}</strong>
          </li>
        ))}
      </ul>
    </main>
  );
}
