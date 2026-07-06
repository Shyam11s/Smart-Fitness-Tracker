export default function StatsCard({ icon, value, label, color = '#6c63ff', unit = '' }) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ color }}>{icon}</div>
      <div className="stat-value" style={{ color }}>
        {value}<span style={{ fontSize: '1rem', color: '#8888a0', marginLeft: 4 }}>{unit}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
