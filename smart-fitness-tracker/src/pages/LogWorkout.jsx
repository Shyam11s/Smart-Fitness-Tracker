import { useState } from 'react';
import { useFitness } from '../context/FitnessContext';
import { estimateCalories } from '../utils/calculations';
import WorkoutCard from '../components/WorkoutCard';
import { PlusCircle, Activity, Dumbbell, Zap, Flame, Circle, CheckCircle2 } from 'lucide-react';

const TYPE_DETAILS = [
  { id: 'cardio', label: 'Cardio', icon: <Activity size={20} /> },
  { id: 'strength', label: 'Strength', icon: <Dumbbell size={20} /> },
  { id: 'hiit', label: 'HIIT', icon: <Flame size={20} /> },
  { id: 'yoga', label: 'Yoga', icon: <Zap size={20} /> },
  { id: 'other', label: 'Other', icon: <Circle size={20} /> }
];

export default function LogWorkout() {
  const { state: { workouts, profile }, dispatch } = useFitness();
  const [form, setForm] = useState({
    name: '', type: 'cardio', duration: '', date: new Date().toISOString().split('T')[0], notes: ''
  });
  const [showToast, setShowToast] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.duration) return;
    const calories = estimateCalories(form.type, +form.duration, profile.weight);
    dispatch({
      type: 'ADD_WORKOUT',
      payload: { ...form, duration: +form.duration, calories, id: Date.now() }
    });
    setForm({ name: '', type: 'cardio', duration: '', date: new Date().toISOString().split('T')[0], notes: '' });
    
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div>
      <div className="page-header">
        <h1>Log Workout</h1>
        <p>Track your exercise sessions</p>
      </div>

      <div className="grid-2">
        <div className="card" style={{ animation: 'fadeUp 0.4s ease-out' }}>
          <div className="card-title" style={{ marginBottom: 16 }}>New Session</div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Workout Name</label>
              <input className="form-input" placeholder="e.g. Morning Run" value={form.name} onChange={e => set('name', e.target.value)} required />
            </div>
            
            <div className="form-group">
              <label className="form-label">Workout Type</label>
              <div className="type-selector">
                {TYPE_DETAILS.map(t => (
                  <div 
                    key={t.id} 
                    className={`type-card ${form.type === t.id ? 'active' : ''}`}
                    onClick={() => set('type', t.id)}
                  >
                    {t.icon}
                    <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>{t.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Duration (min)</label>
                <input className="form-input" type="number" min="1" placeholder="30" value={form.duration} onChange={e => set('duration', e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input className="form-input" type="date" value={form.date} onChange={e => set('date', e.target.value)} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Notes (optional)</label>
              <input className="form-input" placeholder="How did it feel?" value={form.notes} onChange={e => set('notes', e.target.value)} />
            </div>
            
            {form.duration && (
              <div style={{ background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.3)', borderRadius: 10, padding: '12px 16px', marginBottom: 20, fontSize: '0.85rem', color: '#6c63ff', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }}>
                🔥 Estimated Calories: ~{estimateCalories(form.type, +form.duration, profile.weight)} kcal
              </div>
            )}
            <button className="btn btn-primary" type="submit" style={{ width: '100%', padding: '14px' }}>
              <PlusCircle size={18} /> Log Workout
            </button>
          </form>
        </div>

        <div className="card" style={{ animation: 'fadeUp 0.5s ease-out' }}>
          <div className="card-title" style={{ marginBottom: 16 }}>All Workouts ({workouts.length})</div>
          {workouts.length === 0 ? (
            <div className="empty-state"><p>No workouts logged yet.</p></div>
          ) : (
            <div className="workout-list" style={{ maxHeight: 520, overflowY: 'auto' }}>
              {workouts.map(w => <WorkoutCard key={w.id} workout={w} />)}
            </div>
          )}
        </div>
      </div>

      <div className={`toast ${showToast ? 'show' : ''}`}>
        <CheckCircle2 size={18} /> Workout successfully logged!
      </div>
    </div>
  );
}
