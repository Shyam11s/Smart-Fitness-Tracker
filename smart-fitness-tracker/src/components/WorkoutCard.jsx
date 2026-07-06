import { Trash2, Clock, Flame } from 'lucide-react';
import { useFitness } from '../context/FitnessContext';

const typeEmoji = { cardio: '🏃', strength: '💪', yoga: '🧘', hiit: '⚡', other: '🏅' };

export default function WorkoutCard({ workout }) {
  const { dispatch } = useFitness();
  return (
    <div className="workout-item">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <span style={{ fontSize: '1.6rem' }}>{typeEmoji[workout.type] || '🏅'}</span>
        <div>
          <div style={{ fontWeight: 600 }}>{workout.name}</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
            <span className={`workout-badge badge-${workout.type}`}>{workout.type}</span>
            <span style={{ fontSize: '0.8rem', color: '#8888a0' }}>{workout.date}</span>
          </div>
        </div>
      </div>
      <div className="workout-meta">
        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.85rem', color: '#8888a0' }}>
          <Clock size={13} /> {workout.duration}m
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.85rem', color: '#ff9f43' }}>
          <Flame size={13} /> {workout.calories} kcal
        </span>
        <button className="btn btn-danger btn-sm" onClick={() => dispatch({ type: 'DELETE_WORKOUT', payload: workout.id })}>
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}
