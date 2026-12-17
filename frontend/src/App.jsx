 import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/medications';

export default function App() {
  const [meds, setMeds] = useState([]);
  const [form, setForm] = useState({
    name: '',
    dosage: '',
    schedule: 'Morning',
    notes: ''
  });

  const fetchMeds = async () => {
    try {
      const res = await axios.get(API_URL);
      setMeds(res.data);
    } catch (error) {
      console.error('Error fetching medications:', error);
    }
  };

  useEffect(() => {
    fetchMeds();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.dosage.trim()) return;
    await axios.post(API_URL, form);
    setForm({ name: '', dosage: '', schedule: 'Morning', notes: '' });
    fetchMeds();
  };

  const toggleTaken = async (id, currentStatus) => {
    await axios.put(`${API_URL}/${id}`, { taken: !currentStatus });
    fetchMeds();
  };

  const deleteMed = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchMeds();
  };

  const takenCount = meds.filter((m) => m.taken).length;
  const pendingCount = meds.length - takenCount;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '24px', fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
      <header style={{ background: '#0f766e', color: 'white', padding: '22px', borderRadius: '12px', marginBottom: '20px' }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>MediTrack — Medication Reminder & Health Tracker</h1>
        <p style={{ margin: '6px 0 0', opacity: 0.9, fontSize: '14px' }}>UN SDG 3: Good Health & Well-Being</p>
      </header>

      {/* Summary Dashboard Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <div style={{ background: 'white', padding: '16px', borderRadius: '10px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <div style={{ color: '#64748b', fontSize: '14px' }}>Total Medications</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#0f172a' }}>{meds.length}</div>
        </div>
        <div style={{ background: 'white', padding: '16px', borderRadius: '10px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <div style={{ color: '#64748b', fontSize: '14px' }}>Taken Today</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#16a34a' }}>{takenCount}</div>
        </div>
        <div style={{ background: 'white', padding: '16px', borderRadius: '10px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <div style={{ color: '#64748b', fontSize: '14px' }}>Pending Doses</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#d97706' }}>{pendingCount}</div>
        </div>
      </div>

      {/* Add Medication Form */}
      <form onSubmit={handleSubmit} style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '24px' }}>
        <h2 style={{ marginTop: 0, fontSize: '18px', color: '#0f172a' }}>Add Daily Medication</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          <input
            type="text"
            placeholder="Medicine Name (e.g., Vitamin D3)"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
          <input
            type="text"
            placeholder="Dosage (e.g., 500mg)"
            value={form.dosage}
            onChange={(e) => setForm({ ...form, dosage: e.target.value })}
            required
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
          <select
            value={form.schedule}
            onChange={(e) => setForm({ ...form, schedule: e.target.value })}
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          >
            <option value="Morning">Morning</option>
            <option value="Afternoon">Afternoon</option>
            <option value="Night">Night</option>
          </select>
          <input
            type="text"
            placeholder="Notes (e.g., After meal)"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
        </div>
        <button type="submit" style={{ marginTop: '12px', background: '#0f766e', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
          + Add Medication
        </button>
      </form>

      {/* Medication List */}
      <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <h2 style={{ marginTop: 0, fontSize: '18px', color: '#0f172a' }}>Today's Medication Schedule</h2>
        {meds.length === 0 ? (
          <p style={{ color: '#64748b' }}>No medications added yet. Add one above to get started.</p>
        ) : (
          meds.map((med) => (
            <div key={med._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px', borderBottom: '1px solid #e2e8f0' }}>
              <div>
                <strong style={{ fontSize: '16px', color: '#0f172a', textDecoration: med.taken ? 'line-through' : 'none' }}>{med.name}</strong>
                <span style={{ marginLeft: '10px', background: '#e0f2fe', color: '#0369a1', padding: '3px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: '600' }}>{med.dosage}</span>
                <span style={{ marginLeft: '8px', background: '#f1f5f9', color: '#334155', padding: '3px 8px', borderRadius: '12px', fontSize: '12px' }}>{med.schedule}</span>
                {med.notes && <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>Note: {med.notes}</div>}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => toggleTaken(med._id, med.taken)}
                  style={{
                    background: med.taken ? '#16a34a' : '#f59e0b',
                    color: 'white',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  {med.taken ? '✓ Taken' : 'Mark Taken'}
                </button>
                <button
                  onClick={() => deleteMed(med._id)}
                  style={{ background: '#ef4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
