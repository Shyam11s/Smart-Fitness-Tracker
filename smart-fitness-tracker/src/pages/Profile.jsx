import { useState } from 'react';
import { useFitness } from '../context/FitnessContext';
import { calcBMI, bmiCategory } from '../utils/calculations';
import { Save } from 'lucide-react';

export default function Profile() {
  const { state: { profile, workouts }, dispatch } = useFitness();
  const [form, setForm] = useState(profile);
  const [saved, setSaved] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = (e) => {
    e.preventDefault();
    dispatch({ type: 'UPDATE_PROFILE', payload: { ...form, weight: +form.weight, height: +form.height, age: +form.age } });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const bmi = calcBMI(+form.weight, +form.height);
  const cat = bmiCategory(bmi);
  const totalWorkouts = workouts.length;
  const totalCalories = workouts.reduce((s, w) => s + w.calories, 0);
  const totalMinutes = workouts.reduce((s, w) => s + w.duration, 0);

  return (
    <div>
      <div className="page-header">
        <h1>Profile</h1>
        <p>Manage your personal information</p>
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
            <div className="avatar">{profile.name.charAt(0).toUpperCase()}</div>
            <div style={{ fontWeight: 700, fontSize: '1.2rem' }}>{profile.name}</div>
            <div style={{ color: '#8888a0', fontSize: '0.85rem' }}>Age {profile.age} · {profile.gender}</div>
            <div>
              <span className="bmi-indicator" style={{ background: `${cat.color}22`, color: cat.color }}>
                BMI {bmi} — {cat.label}
              </span>
            </div>
          </div>

          <form onSubmit={handleSave}>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input className="form-input" value={form.name} onChange={e => set('name', e.target.value)} />
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Age</label>
                <input className="form-input" type="number" min="10" max="100" value={form.age} onChange={e => set('age', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select className="form-select" value={form.gender} onChange={e => set('gender', e.target.value)}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Weight (kg)</label>
                <input className="form-input" type="number" min="30" max="300" value={form.weight} onChange={e => set('weight', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Height (cm)</label>
                <input className="form-input" type="number" min="100" max="250" value={form.height} onChange={e => set('height', e.target.value)} />
              </div>
            </div>
            <button className="btn btn-primary" type="submit" style={{ width: '100%' }}>
              <Save size={16} /> {saved ? 'Saved ✓' : 'Save Profile'}
            </button>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div className="card-title">All-Time Stats</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 12 }}>
              {[
                { label: 'Workouts', value: totalWorkouts, color: '#6c63ff' },
                { label: 'Calories', value: `${totalCalories}`, color: '#ff9f43' },
                { label: 'Minutes', value: totalMinutes, color: '#00d4aa' },
              ].map(s => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: '0.78rem', color: '#8888a0', marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title">BMI Scale</div>
            <div style={{ marginTop: 12 }}>
              {[
                { range: '< 18.5', label: 'Underweight', color: '#ff9f43' },
                { range: '18.5 – 24.9', label: 'Normal weight', color: '#00d4aa' },
                { range: '25 – 29.9', label: 'Overweight', color: '#ff9f43' },
                { range: '≥ 30', label: 'Obese', color: '#ff6584' },
              ].map(b => (
                <div key={b.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #2e2e3e', fontSize: '0.85rem' }}>
                  <span style={{ color: b.color, fontWeight: 600 }}>{b.range}</span>
                  <span style={{ color: '#8888a0' }}>{b.label}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, padding: '10px 14px', background: `${cat.color}15`, borderRadius: 8, textAlign: 'center' }}>
              <span style={{ color: cat.color, fontWeight: 700 }}>Your BMI: {bmi} ({cat.label})</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
