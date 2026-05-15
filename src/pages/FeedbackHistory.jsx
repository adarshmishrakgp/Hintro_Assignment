import { useState, useEffect } from 'react';
import { Inbox, Trash2 } from 'lucide-react';

const RATING_META = {
  happy: { emoji: '😊', label: 'Happy' },
  neutral: { emoji: '😐', label: 'Neutral' },
  sad: { emoji: '😞', label: 'Sad' },
};

function formatDate(iso) {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export default function FeedbackHistory() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('hintro_feedback') || '[]');
    setFeedbacks(stored);
  }, []);

  function deleteFeedback(id) {
    const updated = feedbacks.filter((f) => f.id !== id);
    setFeedbacks(updated);
    localStorage.setItem('hintro_feedback', JSON.stringify(updated));
  }

  function clearAll() {
    setFeedbacks([]);
    localStorage.removeItem('hintro_feedback');
  }

  return (
    <div className="page-content">
      <div className="dashboard-greeting">
        <div className="greeting-text">
          <h1>Feedback History</h1>
          <p>All feedback you've submitted is stored here.</p>
        </div>
        {feedbacks.length > 0 && (
          <button
            onClick={clearAll}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 14px', border: '1.5px solid var(--border)',
              borderRadius: 'var(--border-radius-sm)', fontSize: 13,
              color: 'var(--text-secondary)', transition: 'all 0.15s',
            }}
          >
            <Trash2 size={14} /> Clear all
          </button>
        )}
      </div>

      {feedbacks.length === 0 ? (
        <div className="empty-state" style={{ marginTop: 40 }}>
          <div className="empty-state-icon">
            <Inbox />
          </div>
          <h3>No feedback yet</h3>
          <p>Submit feedback from the sidebar and it'll appear here.</p>
        </div>
      ) : (
        <div className="feedback-history-list">
          {feedbacks.map((fb) => {
            const meta = RATING_META[fb.rating] || {};
            return (
              <div className="feedback-card" key={fb.id}>
                <div className="feedback-card-header">
                  <div className="feedback-rating-badge">
                    <span className="emoji">{meta.emoji}</span>
                    <span style={{ fontWeight: 500, fontSize: 14 }}>{meta.label}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span className="feedback-date">{formatDate(fb.createdAt)}</span>
                    <button
                      onClick={() => deleteFeedback(fb.id)}
                      style={{ color: 'var(--text-muted)', padding: 4, borderRadius: 4, transition: 'color 0.1s' }}
                      aria-label="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                {fb.comment && (
                  <p className="feedback-comment">{fb.comment}</p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
