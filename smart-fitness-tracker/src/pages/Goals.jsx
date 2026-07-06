import { useState } from 'react';
import { useFitness } from '../context/FitnessContext';
import { PlusCircle, Trash2, Target } from 'lucide-react';

function getProgress(goal, workouts) {
  const week = workouts.filter(w => (new Date() - new Date(w.date)) / 86400000 <= 7);
  if (goal.type === 'weekly_workouts') return week.length;
  if (goal.type === 'weekly_calories') return week.reduce((s, w) => s + w.calories, 0);
  if (goal.type === 'weekly_duration') return week.reduce((s, w) => s + w.duration, 0);
  return 0;
}

export default function Goals() {
  const { state: { goals, workouts }, dispatch } = useFitness();
  const [form, setForm] = useState({ title: '', target: '', unit: '', type: 'weekly_workouts' });
  const [show, setShow] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleAdd = (e) => {
    e.preventDefault();
    dispatch({ type: 'ADD_GOAL', payload: { ...form, target: +form.target, id: Date.now() } });
    setForm({ title: '', target: '', unit: '', type: 'weekly_workouts' });
    setShow(false);
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1>Goals</h1>
          <p>Set and track your weekly fitness targets</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShow(s => !s)}>
          <PlusCircle size={16} /> Add Goal
        </button>
      </div>

      {show && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-title" style={{ marginBottom: 16 }}>New Goal</div>
          <form onSubmit={handleAdd}>
            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">Goal Title</label>
                <input className="form-input" placeholder="e.g. Run 5K" value={form.title} onChange={e => set('title', e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Target</label>
                <input className="form-input" type="number" min="1" placeholder="5" value={form.target} onChange={e => set('target', e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Unit</label>
                <input className="form-input" placeholder="sessions / kcal / min" value={form.unit} onChange={e => set('unit', e.target.value)} required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-select" value={form.type} onChange={e => set('type', e.target.value)}>
                <option value="weekly_workouts">Weekly Workouts</option>
                <option value="weekly_calories">Weekly Calories</option>
                <option value="weekly_duration">Weekly Duration</option>
              </select>
            </div>
            <button className="btn btn-primary" type="submit"><PlusCircle size={16} /> Save Goal</button>
          </form>
        </div>
      )}

      {goals.length === 0 ? (
        <div className="empty-state card"><Target size={40} /><p style={{ marginTop: 12 }}>No goals set yet.</p></div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {goals.map(goal => {
            const current = getProgress(goal, workouts);
            const pct = Math.min(100, Math.round((current / goal.target) * 100));
            const done = pct >= 100;
            return (
              <div key={goal.id} className="goal-item">
                <div className="goal-header">
                  <div>
                    <span style={{ fontWeight: 600 }}>{goal.title}</span>
                    {done && <span style={{ marginLeft: 8, fontSize: '0.75rem', background: 'rgba(0,212,170,0.15)', color: '#00d4aa', padding: '2px 8px', borderRadius: 20 }}>✓ Achieved</span>}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: '0.85rem', color: '#8888a0' }}>{current} / {goal.target} {goal.unit}</span>
                    <button className="btn btn-danger btn-sm" onClick={() => dispatch({ type: 'DELETE_GOAL', payload: goal.id })}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
                <div className="progress-bar-wrap">
                  <div className="progress-bar-fill" style={{ width: `${pct}%`, background: done ? '#00d4aa' : '#6c63ff' }} />
                </div>
                <div style={{ fontSize: '0.78rem', color: '#8888a0', marginTop: 6 }}>{pct}% complete this week</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
