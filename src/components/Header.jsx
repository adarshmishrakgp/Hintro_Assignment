import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown, LogOut, Play, Menu, Users } from 'lucide-react';
import { useUser } from '../context/UserContext';
import LogoutModal from './LogoutModal';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/call-insights': 'Call Insights',
  '/knowledge-base': 'Knowledge Base',
  '/prompts': 'Prompts',
  '/boxy-controls': 'Boxy Controls',
  '/feedback-history': 'Feedback History',
};

export default function Header({ profile, onMenuToggle }) {
  const { pathname } = useLocation();
  const { userId, setUserId } = useUser();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const dropRef = useRef(null);

  const title = pageTitles[pathname] || 'Dashboard';
  const initials = `${profile?.firstName?.[0] || '?'}${profile?.lastName?.[0] || ''}`;

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function switchUser(id) {
    setUserId(id);
    setDropdownOpen(false);
  }

  function handleLogoutClick() {
    setDropdownOpen(false);
    setLogoutOpen(true);
  }

  function handleLogoutConfirm() {
    setLogoutOpen(false);
    // In a real app this would clear auth tokens / redirect to login
  }

  return (
    <>
      <header className="header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="sidebar-toggle" onClick={onMenuToggle} aria-label="Toggle sidebar">
            <Menu />
          </button>
          <span className="header-title">{title}</span>
        </div>

        <div className="header-actions">
          <button className="btn-tutorial">
            <Play fill="currentColor" />
            Watch Tutorial
          </button>

          <div className="user-menu" ref={dropRef}>
            <button
              className={`user-menu-trigger${dropdownOpen ? ' open' : ''}`}
              onClick={() => setDropdownOpen((v) => !v)}
              aria-haspopup="true"
              aria-expanded={dropdownOpen}
            >
              <div className="user-avatar">{initials.toUpperCase()}</div>
              <ChevronDown />
            </button>

            {dropdownOpen && (
              <div className="user-dropdown" role="menu">
                <div className="dropdown-section">
                  <div className="dropdown-user-name">
                    {profile?.firstName} {profile?.lastName}
                  </div>
                  <div className="dropdown-user-email">{profile?.email}</div>
                </div>

                <div className="user-switch-label">Switch User</div>
                <button
                  className={`dropdown-item${userId === 'u1' ? ' active-user' : ''}`}
                  onClick={() => switchUser('u1')}
                  role="menuitem"
                >
                  <Users size={15} />
                  User u1 (empty state)
                </button>
                <button
                  className={`dropdown-item${userId === 'u2' ? ' active-user' : ''}`}
                  onClick={() => switchUser('u2')}
                  role="menuitem"
                >
                  <Users size={15} />
                  User u2 (with data)
                </button>

                <div className="dropdown-divider" />
                <button className="dropdown-item" onClick={handleLogoutClick} role="menuitem">
                  <LogOut size={15} />
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {logoutOpen && (
        <LogoutModal
          onCancel={() => setLogoutOpen(false)}
          onConfirm={handleLogoutConfirm}
        />
      )}
    </>
  );
}
