import React from 'react';
import { Link, Routes, Route, useParams, useSearchParams } from 'react-router-dom';

const serviceData = [
  { id: 'desks', name: 'Flexible Hot Desks', price: '$25 / Day', desc: 'Instant hot-desk seat configurations located inside common lounge architecture arrays. Includes general amenity permissions.' },
  { id: 'offices', name: 'Dedicated Suite Offices', price: '$450 / Month', desc: 'Secure, sound-insulated private layouts optimized specifically for rapidly developing teams and operations.' },
  { id: 'studios', name: 'Acoustic Broadcast Hubs', price: '$80 / Hour', desc: 'Equipped with sound dampening acoustic barriers alongside production-grade capture mics.' }
];

function ServiceDetail() {
  const { serviceId } = useParams();
  const service = serviceData.find(s => s.id === serviceId);

  if (!service) return <p style={{ color: '#dc2626', fontWeight: '600' }}>Target variant package schema missing.</p>;

  return (
    <div className="card animate-page" style={{ background: '#ffffff', borderLeft: '6px solid #2563eb', padding: '2.5rem' }}>
      <h3 style={{ fontSize: '1.75rem', margin: '0 0 0.5rem 0' }}>{service.name}</h3>
      <p style={{ fontSize: '1.5rem', color: '#2563eb', fontWeight: '800', margin: '0 0 1.5rem 0' }}>{service.price}</p>
      <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '1rem 0' }} />
      <p style={{ color: '#475569', fontSize: '1.1rem', margin: 0 }}>{service.desc}</p>
    </div>
  );
}

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filterType = searchParams.get('tier') || 'all';

  return (
    <div className="bg-services">
      <div className="container animate-page">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Product Allocation Matrices</h2>
        <p style={{ color: '#64748b', marginBottom: '2.5rem' }}>Filter through catalog tiers or inspect specific configuration properties.</p>
        
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
          <button className="btn btn-primary" onClick={() => setSearchParams({})}>Show All Plans</button>
          <button className="btn" style={{ background: '#e2e8f0', color: '#1e293b' }} onClick={() => setSearchParams({ tier: 'premium' })}>Premium Tier Only</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {serviceData
              .filter(s => filterType === 'all' || (filterType === 'premium' && s.id !== 'desks'))
              .map(service => (
                <Link 
                  key={service.id} 
                  to={`${service.id}`} 
                  style={{ textDecoration: 'none', color: '#0f172a' }}
                >
                  <div className="card" style={{ padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: '700' }}>{service.name}</span>
                    <span style={{ color: '#2563eb', fontWeight: 'bold' }}>→</span>
                  </div>
                </Link>
              ))}
          </div>

          <div>
            <Routes>
              <Route path="/" element={<div className="card" style={{ textAlign: 'center', color: '#64748b', padding: '3rem 1rem' }}>Select an active layout model package from the sidebar configuration index.</div>} />
              <Route path=":serviceId" element={<ServiceDetail />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}