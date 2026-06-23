import React from 'react';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';

const linkStyle = { color: '#e5e7eb', textDecoration: 'none', fontWeight: 600 };

function Nav() {
  return (
    <nav
      style={{
        display: 'flex',
        gap: 20,
        alignItems: 'center',
        padding: '14px 28px',
        background: '#111827',
      }}
    >
      <strong style={{ color: 'white', fontSize: 18 }}>Northwind</strong>
      <a href="/" style={linkStyle}>
        Home
      </a>
      <a href="/products" style={linkStyle}>
        Products
      </a>
      <a href="/about" style={linkStyle}>
        About
      </a>
      <a href="/contact" style={linkStyle}>
        Contact
      </a>
    </nav>
  );
}

export default function App() {
  const path = window.location.pathname;
  const Page =
    path === '/products'
      ? Products
      : path === '/about'
        ? About
        : path === '/contact'
          ? Contact
          : Home;
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', color: '#111827' }}>
      <Nav />
      <Page />
    </div>
  );
}
