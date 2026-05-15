import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { UserProvider, useUser } from './context/UserContext';
import { fetchProfile, fetchDashboard } from './api/client';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import FeedbackModal from './components/FeedbackModal';
import Dashboard from './pages/Dashboard';
import FeedbackHistory from './pages/FeedbackHistory';
import PlaceholderPage from './pages/PlaceholderPage';

function AppShell() {
  const { userId } = useUser();
  const [profile, setProfile] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  useEffect(() => {
    setProfile(null);
    setDashboardData(null);
    Promise.all([fetchProfile(userId), fetchDashboard(userId)])
      .then(([p, d]) => {
        setProfile(p);
        setDashboardData(d);
      })
      .catch(() => {});
  }, [userId]);

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onFeedbackClick={() => setFeedbackOpen(true)}
        dashboardData={dashboardData}
      />

      <div className="main-area">
        <Header
          profile={profile}
          onMenuToggle={() => setSidebarOpen((v) => !v)}
        />

        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/call-insights" element={<PlaceholderPage />} />
          <Route path="/knowledge-base" element={<PlaceholderPage />} />
          <Route path="/prompts" element={<PlaceholderPage />} />
          <Route path="/boxy-controls" element={<PlaceholderPage />} />
          <Route path="/feedback-history" element={<FeedbackHistory />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>

      {feedbackOpen && <FeedbackModal onClose={() => setFeedbackOpen(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <AppShell />
      </UserProvider>
    </BrowserRouter>
  );
}
