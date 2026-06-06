import React, { useRef } from 'react';

export default function Home() {
  const exploreRef = useRef(null);

  const scrollToExplore = () => {
    exploreRef.current.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-home">
      <div className="container animate-page" style={{ textAlign: 'center', padding: '6rem 2rem' }}>
        <h1 style={{ fontSize: '4rem', color: '#1e3a8a', marginBottom: '1.5rem', fontWeight: '800', letterSpacing: '-0.03em', lineHeight: '1.1' }}>
          Work Space Redefined.
        </h1>
        <p style={{ fontSize: '1.35rem', color: '#475569', marginBottom: '3rem', maxWidth: '650px', margin: '0 auto 3rem auto' }}>
          Access flexible, professional, modern co-working environments customized precisely around your schedule demands.
        </p>
        <button className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }} onClick={scrollToExplore}>
          Explore Available Features
        </button>

        <div ref={exploreRef} style={{ marginTop: '9rem', paddingTop: '3rem' }}>
          <h2 style={{ color: '#0f172a', marginBottom: '3rem', fontSize: '2.25rem' }}>Designed For Modern Creators</h2>
          <div className="grid">
            <div className="card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🚀</div>
              <h3 style={{ margin: '0 0 0.5rem 0' }}>Gigabit Network</h3>
              <p style={{ margin: 0, color: '#475569' }}>Symmetric high-speed redundant structural optical networks routing across all rooms.</p>
            </div>
            <div className="card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>☕</div>
              <h3 style={{ margin: '0 0 0.5rem 0' }}>Artisan Refreshments</h3>
              <p style={{ margin: 0, color: '#475569' }}>Unlimited premium local single-origin micro-brew roasts available on tap layout daily.</p>
            </div>
            <div className="card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🤝</div>
              <h3 style={{ margin: '0 0 0.5rem 0' }}>Ecosystem Network</h3>
              <p style={{ margin: 0, color: '#475569' }}>Collaborate seamlessly with vetted enterprise professionals and modern digital makers.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}