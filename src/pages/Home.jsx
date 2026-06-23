import React, { useEffect, useState } from 'react';

// Fetches /api/summary via fetch(). Changed on the feature branch (hero redesign).
export default function Home() {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch('/api/summary')
      .then((r) => r.json())
      .then(setData);
  }, []);
  return (
    <main style={{ padding: '48px 28px' }}>
      <h1 style={{ fontSize: 44, margin: 0 }}>{data ? data.title : 'Northwind Outfitters'}</h1>
      <p style={{ fontSize: 20, color: '#374151' }}>{data ? data.tagline : ''}</p>
      {data && (
        <p style={{ color: '#6b7280' }}>
          {data.stats.customers.toLocaleString()} customers · {data.stats.orders.toLocaleString()}{' '}
          orders shipped
        </p>
      )}
    </main>
  );
}
