import { useEffect, useState } from 'react';
import { PieChart, Clock, Sparkles, CalendarDays, User, MoreVertical, Phone } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { fetchProfile, fetchCallStats, fetchCallHistory } from '../api/client';
import { formatDuration, formatRelativeTime, formatCallTime, groupCallsByDate } from '../utils/formatters';

function StatCard({ iconClass, icon: Icon, label, value, loading }) {
  if (loading) {
    return (
      <div className="stat-card">
        <div className="stat-icon sessions skeleton" style={{ background: 'none' }}>
          <div className="skeleton" style={{ width: 22, height: 22, borderRadius: 4 }} />
        </div>
        <div className="stat-info">
          <div className="skeleton" style={{ height: 12, width: 80, marginBottom: 8 }} />
          <div className="skeleton" style={{ height: 24, width: 60 }} />
        </div>
      </div>
    );
  }
  return (
    <div className="stat-card">
      <div className={`stat-icon ${iconClass}`}>
        <Icon />
      </div>
      <div className="stat-info">
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
      </div>
    </div>
  );
}

function getAvatarColor(client) {
  const idx = ((client?.charCodeAt(0) || 0) % 6) + 1;
  return `var(--avatar-${idx})`;
}

export default function Dashboard() {
  const { userId } = useUser();
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(null);
  const [callHistory, setCallHistory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      fetchProfile(userId),
      fetchCallStats(userId),
      fetchCallHistory(userId, 10),
    ])
      .then(([p, s, h]) => {
        setProfile(p);
        setStats(s);
        setCallHistory(h);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [userId]);

  const firstName = profile?.firstName || '';
  const isEmpty = userId === 'u1';
  const sessions = callHistory?.callSessions || [];
  const grouped = groupCallsByDate(sessions);

  const lastSessionDate = stats?.lastSession?.[0] || null;
  const lastSessionText = lastSessionDate ? formatRelativeTime(lastSessionDate) : 'Never';

  return (
    <div className="page-content">
      {error && (
        <div style={{ color: 'var(--stat-sessions-icon)', background: 'var(--stat-sessions-bg)', padding: '12px 16px', borderRadius: 'var(--border-radius-sm)', marginBottom: 20, fontSize: 14 }}>
          Failed to load data: {error}
        </div>
      )}

      {/* Greeting */}
      <div className="dashboard-greeting">
        <div className="greeting-text">
          <h1>Hi, {firstName} 👋 Welcome to Hintro</h1>
          <p>Ready to make your next call smarter?</p>
        </div>
        <button className="btn-new-call">Start New Call</button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <StatCard
          iconClass="sessions"
          icon={PieChart}
          label="Total Sessions"
          value={loading ? '—' : (stats?.totalSessions ?? 0)}
          loading={loading}
        />
        <StatCard
          iconClass="duration"
          icon={Clock}
          label="Average Duration"
          value={loading ? '—' : formatDuration(stats?.averageDuration ?? 0)}
          loading={loading}
        />
        <StatCard
          iconClass="ai"
          icon={Sparkles}
          label="AI Used"
          value={loading ? '—' : `${stats?.totalAIInteractions ?? 0} times`}
          loading={loading}
        />
        <StatCard
          iconClass="last"
          icon={CalendarDays}
          label="Last Session"
          value={loading ? '—' : lastSessionText}
          loading={loading}
        />
      </div>

      {/* Recent Calls */}
      <div className="recent-calls-section">
        <div className="recent-calls-header">Recent calls</div>

        {loading ? (
          <div style={{ padding: '24px' }}>
            {[1, 2, 3].map((i) => (
              <div key={i} className="call-row">
                <div className="skeleton" style={{ width: 36, height: 36, borderRadius: 8, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div className="skeleton" style={{ height: 14, width: '40%', marginBottom: 6 }} />
                  <div className="skeleton" style={{ height: 12, width: '20%' }} />
                </div>
                <div className="skeleton" style={{ height: 12, width: 60 }} />
              </div>
            ))}
          </div>
        ) : isEmpty || sessions.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Phone />
            </div>
            <h3>No calls yet</h3>
            <p>Start your first call to see your history here.</p>
          </div>
        ) : (
          grouped.map(([dateLabel, calls]) => (
            <div className="calls-date-group" key={dateLabel}>
              <div className="calls-date-label">{dateLabel}</div>
              {calls.map((call) => (
                <div className="call-row" key={call._id}>
                  <div
                    className="call-avatar"
                    style={{ background: getAvatarColor(call.client) }}
                  >
                    {(call.client || call.description || 'C')[0].toUpperCase()}
                  </div>
                  <div className="call-info">
                    <div className="call-name">{call.description || call.client}</div>
                    <div className="call-participants">
                      {(call.participants || []).map((_, idx) => (
                        <User key={idx} size={14} />
                      ))}
                    </div>
                  </div>
                  <div className="call-time">{formatCallTime(call.started_at)}</div>
                  <button className="call-menu-btn" aria-label="More options">
                    <MoreVertical />
                  </button>
                </div>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
