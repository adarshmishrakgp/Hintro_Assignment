import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Phone,
  FileText,
  MessageSquare,
  Globe,
  Inbox,
  Gift,
  Info,
} from 'lucide-react';

const mainNav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/call-insights', label: 'Call Insights', icon: Phone },
  { to: '/knowledge-base', label: 'Knowledge Base', icon: FileText, info: true },
  { to: '/prompts', label: 'Prompts', icon: MessageSquare, info: true },
  { to: '/boxy-controls', label: 'Boxy Controls', icon: Globe, info: true },
];

export default function Sidebar({ isOpen, onClose, onFeedbackClick, dashboardData }) {
  const navigate = useNavigate();

  const usage = dashboardData?.usage?.kb_files;
  const used = usage?.used ?? 0;
  const limit = usage?.limit ?? 0;
  const pct = usage?.percentage ?? 0;

  function handleFeedbackHistory() {
    navigate('/feedback-history');
    onClose?.();
  }

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar${isOpen ? ' open' : ''}`}>
        <div className="sidebar-logo">Hintro</div>

        <nav className="sidebar-nav">
          {mainNav.map(({ to, label, icon: Icon, info }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
              onClick={onClose}
            >
              <Icon className="nav-icon" />
              <span className="nav-label">{label}</span>
              {info && <Info className="nav-info-icon" />}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item" onClick={handleFeedbackHistory}>
            <Inbox className="nav-icon" />
            <span className="nav-label">Feedback History</span>
          </button>
          <button className="nav-item" onClick={onFeedbackClick}>
            <Gift className="nav-icon" />
            <span className="nav-label">Feedback</span>
          </button>

          {limit > 0 && (
            <div className="usage-meter">
              <div className="usage-meter-label">
                <span className="usage-used">{used} of {limit}</span>
                <span className="usage-unit">KB files used</span>
              </div>
              <div className="usage-bar-track">
                <div
                  className="usage-bar-fill"
                  style={{ width: `${Math.min(pct, 100)}%` }}
                />
              </div>
            </div>
          )}

          <button className="btn-upgrade">Upgrade</button>
        </div>
      </aside>
    </>
  );
}
