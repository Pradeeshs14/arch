import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    let errs = {};
    if (!formData.name.trim()) errs.name = "Name profile input parameter required";
    if (!formData.email) {
      errs.email = "Email destination mapping address required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Malformed electronic mail string format parameters detected";
    }
    if (formData.message.length < 10) errs.message = "Message parameters must pass length bounds check (>10 characters)";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      setErrors({});
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div className="bg-contact">
      <div className="container animate-page" style={{ maxWidth: '650px', paddingTop: '5rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '0.5rem' }}>Inquire Instating</h2>
        <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '2.5rem' }}>Submit structural enterprise access scheduling queries below.</p>
        
        {submitted && (
          <div className="animate-page" style={{ background: '#dcfce7', color: '#15803d', padding: '1.25rem', borderRadius: '0.75rem', marginBottom: '1.5rem', textAlign: 'center', fontWeight: '700', border: '1px solid #bbf7d0' }}>
            Data packet verified & pushed successfully.
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="card" style={{ padding: '2.5rem' }}>
          <div className="form-group">
            <label style={{ fontWeight: '600', color: '#334155' }}>Your Name</label>
            <input type="text" className="input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            {errors.name && <span style={{ color: '#dc2626', fontSize: '0.85rem', fontWeight: '500' }}>{errors.name}</span>}
          </div>

          <div className="form-group">
            <label style={{ fontWeight: '600', color: '#334155' }}>Email Address</label>
            <input type="email" className="input" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            {errors.email && <span style={{ color: '#dc2626', fontSize: '0.85rem', fontWeight: '500' }}>{errors.email}</span>}
          </div>

          <div className="form-group">
            <label style={{ fontWeight: '600', color: '#334155' }}>Message Details</label>
            <textarea rows="4" className="input" style={{ resize: 'vertical' }} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
            {errors.message && <span style={{ color: '#dc2626', fontSize: '0.85rem', fontWeight: '500' }}>{errors.message}</span>}
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>Dispatch Ticket</button>
        </form>
      </div>
    </div>
  );
}