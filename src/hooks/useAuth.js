import { useState } from 'react';

export function useAuth() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('citadel_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email) => {
    const userData = { email, name: email.split('@')[0], dimension: 'C-137' };
    localStorage.setItem('citadel_user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('citadel_user');
    setUser(null);
  };

  return { user, login, logout, isAuthenticated: !!user };
}
