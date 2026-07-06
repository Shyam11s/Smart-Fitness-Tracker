import { useFitness } from '../context/FitnessContext';
import { calcStreak, weeklyData } from '../utils/calculations';
import StatsCard from '../components/StatsCard';
import WorkoutCard from '../components/WorkoutCard';
import { CaloriesChart, DurationChart } from '../components/ProgressChart';
import { Flame, Clock, Dumbbell, Zap } from 'lucide-react';

export default function Dashboard() {
  const { state: { workouts, profile } } = useFitness();

  const today = new Date().toISOString().split('T')[0];
  const thisWeek = workouts.filter(w => {
    const d = new Date(w.date), now = new Date();
    return (now - d) / 86400000 <= 7;
  });

  const totalCalories = thisWeek.reduce((s, w) => s + w.calories, 0);
  const totalDuration = thisWeek.reduce((s, w) => s + w.duration, 0);
  const streak = calcStreak(workouts);
  const chartData = weeklyData(workouts);

  return (
    <div style={{ animation: 'fadeUp 0.3s ease-out' }}>
      <div className="page-header">
        <h1>Welcome back, {profile.name} 👋</h1>
        <p>Here's your fitness summary for this week</p>
      </div>

      <div className="stats-grid" style={{ animation: 'fadeUp 0.4s ease-out both' }}>
        <StatsCard icon={<Flame size={22} />} value={totalCalories} unit="kcal" label="Calories This Week" color="#ff9f43" />
        <StatsCard icon={<Clock size={22} />} value={totalDuration} unit="min" label="Active Minutes" color="#6c63ff" />
        <StatsCard icon={<Dumbbell size={22} />} value={thisWeek.length} label="Workouts This Week" color="#00e6b8" />
        <StatsCard icon={<Zap size={22} />} value={streak} unit="days" label="Current Streak 🔥" color="#ff6584" />
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card" style={{ animation: 'fadeUp 0.5s ease-out both' }}>
          <div className="card-title">Weekly Calories Burned</div>
          <CaloriesChart data={chartData} />
        </div>
        <div className="card" style={{ animation: 'fadeUp 0.5s ease-out 0.1s both' }}>
          <div className="card-title">Daily Active Minutes</div>
          <DurationChart data={chartData} />
        </div>
      </div>

      <div className="card" style={{ animation: 'fadeUp 0.6s ease-out both' }}>
        <div className="card-title" style={{ marginBottom: 16 }}>Recent Workouts</div>
        {workouts.length === 0 ? (
          <div className="empty-state">
            <Dumbbell size={40} />
            <p>No workouts yet. Start logging!</p>
          </div>
        ) : (
          <div className="workout-list">
            {workouts.slice(0, 5).map(w => <WorkoutCard key={w.id} workout={w} />)}
          </div>
        )}
      </div>
    </div>
  );
}
