import React from 'react';

export default function About() {
  return (
    <div className="bg-about">
      <div className="container animate-page" style={{ paddingTop: '5rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <span style={{ textTransform: 'uppercase', color: '#2563eb', fontWeight: '700', letterSpacing: '0.1em' }}>Who We Are</span>
          <h2 style={{ fontSize: '3rem', color: '#0f172a', marginTop: '0.5rem', marginBottom: '2rem' }}>Pioneering Agile Real Estate Architecture</h2>
          <p style={{ color: '#334155', fontSize: '1.25rem', lineHeight: '1.9', marginBottom: '1.5rem' }}>
            Launched with the mission to eliminate rigid commercial long-term contract lock-ins, FlexiSpace treats modern space infrastructure parameters like highly scalable, reliable software deployment cycles.
          </p>
          <p style={{ color: '#475569', fontSize: '1.15rem', lineHeight: '1.8' }}>
            Whether you represent an expanding corporate engineering layout scale configuration team or an independent developer launching products, our dynamically automated spatial frameworks provide flawless enterprise tooling accommodations.
          </p>
        </div>
      </div>
    </div>
  );
}