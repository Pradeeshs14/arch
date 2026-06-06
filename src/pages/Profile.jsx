import React, { useContext, useState } from 'react';
import { BookingContext } from '../context/BookingContext';

export default function Profile() {
  const { state, dispatch } = useContext(BookingContext);
  const [newSpace, setNewSpace] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newHours, setNewHours] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newSpace || !newDate || !newHours) return;

    dispatch({
      type: 'ADD_BOOKING',
      payload: { id: Date.now(), space: newSpace, date: newDate, hours: Number(newHours) }
    });
    setNewSpace(''); setNewDate(''); setNewHours('');
  };

  return (
    <div className="bg-profile">
      <div className="container animate-page">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Management Desk</h2>
        <p style={{ color: '#64748b', marginBottom: '3rem' }}>Review or append your active spatial physical facility leasing configuration array indices.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.75fr', gap: '3rem' }}>
          
          <form onSubmit={handleAdd} className="card" style={{ height: 'fit-content', padding: '2rem' }}>
            <h3 style={{ marginTop: '0', marginBottom: '1.5rem' }}>Append Allocation</h3>
            <div className="form-group">
              <label style={{ fontWeight: '600' }}>Target Venue</label>
              <input type="text" className="input" placeholder="e.g. Workspace Alpha" value={newSpace} onChange={e => setNewSpace(e.target.value)} />
            </div>
            <div className="form-group">
              <label style={{ fontWeight: '600' }}>Allocation Date</label>
              <input type="date" className="input" value={newDate} onChange={e => setNewDate(e.target.value)} />
            </div>
            <div className="form-group">
              <label style={{ fontWeight: '600' }}>Lease Run (Hours)</label>
              <input type="number" className="input" value={newHours} onChange={e => setNewHours(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>Commit Block</button>
          </form>

          <div>
            <h3 style={{ marginTop: '0', marginBottom: '1.5rem' }}>Active Workspace Assignments</h3>
            {state.bookings.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', color: '#64748b' }}>No dynamic scheduling elements recorded inside memory matrices.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {state.bookings.map(booking => (
                  <div key={booking.id} className="card animate-page" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.9)' }}>
                    <div>
                      <h4 style={{ margin: '0 0 0.5rem 0', color: '#1e3a8a', fontSize: '1.2rem' }}>{booking.space}</h4>
                      <p style={{ margin: 0, color: '#475569', fontSize: '0.95rem' }}>Scheduled: <strong>{booking.date}</strong> | Duration: {booking.hours} Hours</p>
                    </div>
                    <button className="btn btn-danger" onClick={() => dispatch({ type: 'DELETE_BOOKING', payload: booking.id })}>
                      Purge
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}