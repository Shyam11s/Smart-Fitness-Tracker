import { NavLink, useNavigate } from 'react-router-dom';
import { Activity, LayoutDashboard, Dumbbell, Target, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="navbar">
      <div className="navbar-brand"><Activity size={22} /> FitTrack</div>
      <div className="navbar-nav">
        {[
          { to: '/dashboard', icon: <LayoutDashboard size={16} />, label: 'Dashboard' },
          { to: '/log',       icon: <Dumbbell size={16} />,        label: 'Log Workout' },
          { to: '/goals',     icon: <Target size={16} />,          label: 'Goals' },
          { to: '/profile',   icon: <User size={16} />,            label: 'Profile' },
        ].map(({ to, icon, label }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            {icon} <span>{label}</span>
          </NavLink>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>👋 {user?.name}</span>
        <button className="btn btn-ghost btn-sm" onClick={handleLogout} title="Logout">
          <LogOut size={15} /> <span>Logout</span>
        </button>
      </div>
    </nav>
  );
}
