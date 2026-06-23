import React from 'react';

// Static page, no API call. CONTROL route — identical across branches.
export default function Contact() {
  return (
    <main style={{ padding: '48px 28px' }}>
      <h1 style={{ fontSize: 32, margin: '0 0 16px' }}>Contact</h1>
      <p style={{ color: '#374151' }}>
        Reach the team at <strong>hello@northwind.test</strong>.
      </p>
    </main>
  );
}
