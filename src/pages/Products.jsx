import React, { useEffect, useState } from 'react';
import axios from 'axios';

// Fetches /api/products via axios (XHR). Feature branch: card-grid redesign.
export default function Products() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    axios.get('/api/products').then((r) => setItems(r.data));
  }, []);
  return (
    <main style={{ padding: '48px 28px' }}>
      <h1 style={{ fontSize: 36, margin: '0 0 24px' }}>Shop Products</h1>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
          maxWidth: 720,
        }}
      >
        {items.map((p) => (
          <div
            key={p.id}
            style={{
              padding: 20,
              background: '#f0fdfa',
              border: '1px solid #99f6e4',
              borderRadius: 12,
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 700 }}>{p.name}</div>
            <div style={{ fontSize: 24, color: '#0f766e', margin: '8px 0' }}>${p.price}</div>
            <button
              style={{
                padding: '8px 16px',
                color: 'white',
                background: '#0f766e',
                border: 'none',
                borderRadius: 8,
              }}
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
