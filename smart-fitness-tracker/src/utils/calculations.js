export const calcBMI = (weightKg, heightCm) => {
  const h = heightCm / 100;
  return +(weightKg / (h * h)).toFixed(1);
};

export const bmiCategory = (bmi) => {
  if (bmi < 18.5) return { label: 'Underweight', color: '#ff9f43' };
  if (bmi < 25)   return { label: 'Normal', color: '#00d4aa' };
  if (bmi < 30)   return { label: 'Overweight', color: '#ff9f43' };
  return { label: 'Obese', color: '#ff6584' };
};

// MET-based calorie estimation
const MET = { cardio: 7, strength: 5, yoga: 3, hiit: 9, other: 4 };
export const estimateCalories = (type, durationMin, weightKg) =>
  Math.round((MET[type] || 4) * weightKg * (durationMin / 60));

export const calcStreak = (workouts) => {
  if (!workouts.length) return 0;
  const days = [...new Set(workouts.map(w => w.date))].sort().reverse();
  let streak = 0;
  let current = new Date(); current.setHours(0,0,0,0);
  for (const day of days) {
    const d = new Date(day);
    const diff = Math.round((current - d) / 86400000);
    if (diff <= 1) { streak++; current = d; }
    else break;
  }
  return streak;
};

export const weeklyData = (workouts) => {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split('T')[0];
  });
  return days.map(date => ({
    day: new Date(date).toLocaleDateString('en', { weekday: 'short' }),
    calories: workouts.filter(w => w.date === date).reduce((s, w) => s + w.calories, 0),
    duration: workouts.filter(w => w.date === date).reduce((s, w) => s + w.duration, 0),
  }));
};
