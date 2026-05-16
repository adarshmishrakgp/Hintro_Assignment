import { createContext, useContext, useState, useEffect } from 'react';
import { fetchProfile, fetchDashboard } from '../api/client';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [userId, setUserId] = useState('u1');
  const [profile, setProfile] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    setProfile(null);
    setDashboardData(null);
    setLoadingUser(true);
    Promise.all([fetchProfile(userId), fetchDashboard(userId)])
      .then(([p, d]) => {
        setProfile(p);
        setDashboardData(d);
      })
      .catch(() => {})
      .finally(() => setLoadingUser(false));
  }, [userId]);

  return (
    <UserContext.Provider value={{ userId, setUserId, profile, dashboardData, loadingUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
}
