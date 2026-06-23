import React, { useEffect, useState } from 'react';

// Fetches /api/team via fetch(). CONTROL route — identical across branches.
export default function About() {
  const [team, setTeam] = useState(null);
  useEffect(() => {
    fetch('/api/team')
      .then((r) => r.json())
      .then(setTeam);
  }, []);
  return (
    <main style={{ padding: '48px 28px' }}>
      <h1 style={{ fontSize: 32, margin: '0 0 16px' }}>About us</h1>
      <p style={{ color: '#374151', maxWidth: 480 }}>
        Northwind Outfitters has equipped explorers since 2009.
      </p>
      <ul style={{ paddingLeft: 18 }}>
        {team?.members.map((m) => (
          <li key={m.name}>
            {m.name} — {m.role}
          </li>
        ))}
      </ul>
    </main>
  );
}
