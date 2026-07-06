import { Link } from 'react-router-dom';
import { Activity, Flame, Target, TrendingUp, Dumbbell, Zap, Shield, BarChart2, ArrowRight, CheckCircle } from 'lucide-react';

const features = [
  { icon: <Dumbbell size={26} />, title: 'Workout Logging', desc: 'Log cardio, strength, HIIT, yoga with smart calorie estimation.', color: '#6c63ff' },
  { icon: <BarChart2 size={26} />, title: 'Progress Charts', desc: 'Visualize weekly calories and active minutes with live charts.', color: '#00d4aa' },
  { icon: <Target size={26} />, title: 'Goal Tracking', desc: 'Set weekly targets and watch progress bars fill in real time.', color: '#ff9f43' },
  { icon: <Zap size={26} />, title: 'Streak Counter', desc: 'Daily streak tracker that keeps your motivation high.', color: '#ff6584' },
  { icon: <TrendingUp size={26} />, title: 'BMI Calculator', desc: 'Instant BMI with health category based on your profile.', color: '#6c63ff' },
  { icon: <Shield size={26} />, title: 'Private & Secure', desc: 'All data stays on your device. No cloud, no tracking.', color: '#00d4aa' },
];

const stats = [
  { value: '6+', label: 'Workout Types' },
  { value: '100%', label: 'Free to Use' },
  { value: '∞', label: 'Goals to Set' },
  { value: '0', label: 'Data Shared' },
];

const perks = ['No account required to try', 'Works offline', 'Zero ads, zero tracking', 'Instant calorie estimates'];

function MockDashboard() {
  return (
    <div className="mock-dashboard">
      {/* Title bar */}
      <div className="mock-titlebar">
        <div style={{ display: 'flex', gap: 6 }}>
          <span className="mock-dot" style={{ background: '#ff6584' }} />
          <span className="mock-dot" style={{ background: '#ff9f43' }} />
          <span className="mock-dot" style={{ background: '#00d4aa' }} />
        </div>
        <span style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>fittrack — dashboard</span>
        <div />
      </div>

      {/* Stat cards row */}
      <div className="mock-stats-row">
        {[['🔥','1,840','kcal'],['⏱️','185','min'],['💪','6','workouts'],['⚡','5d','streak']].map(([e,v,l]) => (
          <div key={l} className="mock-stat-card">
            <span style={{ fontSize: '1.3rem' }}>{e}</span>
            <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)' }}>{v}</span>
            <span style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>{l}</span>
          </div>
        ))}
      </div>

      {/* Chart + recent row */}
      <div className="mock-body-row">
        {/* Bar chart */}
        <div className="mock-chart-box">
          <div style={{ fontSize: '0.65rem', color: 'var(--muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Weekly Calories</div>
          <div className="mock-bars">
            {[['M',55],['T',30],['W',80],['T',45],['F',70],['S',25],['S',95]].map(([d,h],i) => (
              <div key={i} className="mock-bar-col">
                <div className="mock-bar-fill" style={{ height: `${h}%`, background: i === 6 ? '#6c63ff' : 'rgba(108,99,255,0.3)' }} />
                <span style={{ fontSize: '0.6rem', color: 'var(--muted)', marginTop: 4 }}>{d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent workouts */}
        <div className="mock-recent-box">
          <div style={{ fontSize: '0.65rem', color: 'var(--muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Recent</div>
          {[['🏃','Morning Run','cardio','320 kcal'],['💪','Chest Day','strength','280 kcal'],['⚡','HIIT Blast','hiit','410 kcal']].map(([e,n,t,c]) => (
            <div key={n} className="mock-workout-row">
              <span style={{ fontSize: '1rem' }}>{e}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 600 }}>{n}</div>
                <div style={{ fontSize: '0.62rem', color: 'var(--muted)' }}>{t}</div>
              </div>
              <span style={{ fontSize: '0.65rem', color: '#ff9f43' }}>{c}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Goal progress */}
      <div className="mock-goal-box">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: '0.68rem', color: 'var(--muted)' }}>Weekly Goal — 4/5 sessions</span>
          <span style={{ fontSize: '0.68rem', color: '#6c63ff' }}>80%</span>
        </div>
        <div style={{ background: 'var(--border)', borderRadius: 4, height: 6, overflow: 'hidden' }}>
          <div style={{ width: '80%', height: '100%', background: 'linear-gradient(90deg,#6c63ff,#00d4aa)', borderRadius: 4 }} />
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  return (
    <div className="landing">

      {/* ── Navbar ── */}
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <div className="navbar-brand"><Activity size={22} /> FitTrack</div>
          <nav style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
            <a href="#features" className="landing-link">Features</a>
            <a href="#stats" className="landing-link">Stats</a>
            <Link to="/login" className="btn btn-ghost">Log In</Link>
            <Link to="/signup" className="btn btn-primary">Get Started</Link>
          </nav>
        </div>
      </header>

      {/* ── Hero — two columns ── */}
      <section className="hero-wide">
        <div className="hero-wide-inner">

          {/* Left: text */}
          <div className="hero-left">
            <div className="hero-badge"><Flame size={13} /> Smart Fitness Tracking</div>
            <h1 className="hero-title-wide">
              Track Every Rep.<br />
              <span className="gradient-text">Crush Every Goal.</span>
            </h1>
            <p className="hero-sub-wide">
              FitTrack gives you a sleek personal dashboard to log workouts,
              monitor weekly progress, and smash your fitness goals — all stored privately on your device.
            </p>
            <div className="hero-perks">
              {perks.map(p => (
                <span key={p} className="hero-perk"><CheckCircle size={14} color="#00d4aa" /> {p}</span>
              ))}
            </div>
            <div className="hero-ctas">
              <Link to="/signup" className="btn btn-primary btn-lg">Start for Free <ArrowRight size={16} /></Link>
              <Link to="/login" className="btn btn-outline btn-lg">Log In</Link>
            </div>
          </div>

          {/* Right: mock dashboard */}
          <div className="hero-right">
            <MockDashboard />
          </div>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section className="stats-strip" id="stats">
        {stats.map(s => (
          <div key={s.label} className="strip-stat">
            <div className="strip-value">{s.value}</div>
            <div className="strip-label">{s.label}</div>
          </div>
        ))}
      </section>

      {/* ── Features ── */}
      <section className="features-section" id="features">
        <div className="section-label">Features</div>
        <h2 className="section-title">Everything you need to stay fit</h2>
        <div className="features-grid">
          {features.map(f => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon" style={{ color: f.color, background: `${f.color}18` }}>{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="how-section">
        <div className="how-inner">
          <div className="how-text">
            <div className="section-label" style={{ textAlign: 'left' }}>How it works</div>
            <h2 style={{ fontSize: 'clamp(1.5rem,2.5vw,2rem)', fontWeight: 800, margin: '12px 0 20px' }}>
              From zero to fit in 3 steps
            </h2>
            {[
              { n: '01', t: 'Create your profile', d: 'Set your weight, height, and goals. FitTrack calculates your BMI instantly.' },
              { n: '02', t: 'Log your workouts', d: 'Pick a workout type, enter duration, and get automatic calorie estimates.' },
              { n: '03', t: 'Track your progress', d: 'Watch your charts grow, hit your weekly goals, and build your streak.' },
            ].map(s => (
              <div key={s.n} className="how-step">
                <div className="how-num">{s.n}</div>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>{s.t}</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--muted)', lineHeight: 1.6 }}>{s.d}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="how-visual">
            <div className="how-card-stack">
              <div className="how-card how-card-back" />
              <div className="how-card how-card-mid" />
              <div className="how-card how-card-front">
                <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>🏋️</div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: 6 }}>Chest Day</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: 16 }}>Strength · 45 min</div>
                <div style={{ background: 'var(--border)', borderRadius: 4, height: 6, overflow: 'hidden', marginBottom: 8 }}>
                  <div style={{ width: '72%', height: '100%', background: '#6c63ff', borderRadius: 4 }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--muted)' }}>
                  <span>🔥 315 kcal</span><span>72% of goal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="cta-box">
          <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 800, marginBottom: 12 }}>
            Ready to start your journey?
          </h2>
          <p style={{ color: 'var(--muted)', marginBottom: 28, fontSize: '1rem' }}>
            Join FitTrack today — free, private, and built for results.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/signup" className="btn btn-primary btn-lg">Create Free Account <ArrowRight size={16} /></Link>
            <Link to="/login" className="btn btn-outline btn-lg">Log In</Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="landing-footer">
        <div className="navbar-brand"><Activity size={16} /> FitTrack</div>
        <div style={{ display: 'flex', gap: 24 }}>
          <a href="#features" className="landing-link" style={{ fontSize: '0.8rem' }}>Features</a>
          <Link to="/login" className="landing-link" style={{ fontSize: '0.8rem' }}>Login</Link>
          <Link to="/signup" className="landing-link" style={{ fontSize: '0.8rem' }}>Sign Up</Link>
        </div>
        <span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>© 2025 FitTrack. All rights reserved.</span>
      </footer>
    </div>
  );
}
