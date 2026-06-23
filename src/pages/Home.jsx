import React, { useEffect, useState } from 'react';

// Fetches /api/summary via fetch(). Feature branch: holiday hero redesign.
export default function Home() {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch('/api/summary')
      .then((r) => r.json())
      .then(setData);
  }, []);
  return (
    <main style={{ padding: 0 }}>
      <section
        style={{
          background: 'linear-gradient(135deg, #0f766e, #115e59)',
          color: 'white',
          padding: '72px 28px',
        }}
      >
        <p style={{ letterSpacing: 2, textTransform: 'uppercase', opacity: 0.8, margin: 0 }}>
          Holiday Collection
        </p>
        <h1 style={{ fontSize: 56, margin: '8px 0' }}>{data ? data.title : 'Northwind Outfitters'}</h1>
        <p style={{ fontSize: 22, maxWidth: 520 }}>
          {data ? data.tagline : ''} Adventure-ready gear, now up to 30% off.
        </p>
        <button
          style={{
            marginTop: 12,
            padding: '12px 24px',
            fontSize: 16,
            fontWeight: 700,
            color: '#0f766e',
            background: 'white',
            border: 'none',
            borderRadius: 999,
          }}
        >
          Shop the sale
        </button>
      </section>
      {data && (
        <p style={{ padding: '24px 28px', color: '#6b7280' }}>
          Trusted by {data.stats.customers.toLocaleString()} customers ·{' '}
          {data.stats.orders.toLocaleString()} orders shipped
        </p>
      )}
    </main>
  );
}
