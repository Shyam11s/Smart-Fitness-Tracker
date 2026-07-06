import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fit_user')) || null; }
    catch { return null; }
  });

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('fit_users') || '[]');
    if (users.find(u => u.email === email)) return 'Email already registered';
    const newUser = { id: Date.now(), name, email, password };
    localStorage.setItem('fit_users', JSON.stringify([...users, newUser]));
    const { password: _, ...safe } = newUser;
    localStorage.setItem('fit_user', JSON.stringify(safe));
    setUser(safe);
    return null;
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('fit_users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return 'Invalid email or password';
    const { password: _, ...safe } = found;
    localStorage.setItem('fit_user', JSON.stringify(safe));
    setUser(safe);
    return null;
  };

  const logout = () => {
    localStorage.removeItem('fit_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
