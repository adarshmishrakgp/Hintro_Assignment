import { useState } from 'react';
import { X } from 'lucide-react';

const RATINGS = [
  { value: 'happy', emoji: '😊', label: 'Happy' },
  { value: 'neutral', emoji: '😐', label: 'Neutral' },
  { value: 'sad', emoji: '😞', label: 'Sad' },
];

export default function FeedbackModal({ onClose }) {
  const [rating, setRating] = useState('');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    if (!rating) return;
    const entry = {
      id: Date.now(),
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    };
    const existing = JSON.parse(localStorage.getItem('hintro_feedback') || '[]');
    localStorage.setItem('hintro_feedback', JSON.stringify([entry, ...existing]));
    setSubmitted(true);
    setTimeout(onClose, 1400);
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="fb-title">
        <div className="modal-header">
          <h2 id="fb-title">Share your feedback</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <X />
          </button>
        </div>

        {submitted ? (
          <div className="empty-state" style={{ padding: '24px 0 8px' }}>
            <div style={{ fontSize: 40 }}>🎉</div>
            <h3>Thank you!</h3>
            <p>Your feedback has been saved.</p>
          </div>
        ) : (
          <>
            <p className="feedback-section-label">How would you rate your experience?</p>
            <div className="rating-options">
              {RATINGS.map(({ value, emoji, label }) => (
                <button
                  key={value}
                  className={`rating-btn${rating === value ? ' selected' : ''}`}
                  onClick={() => setRating(value)}
                >
                  <span>{emoji}</span>
                  <span className="label">{label}</span>
                </button>
              ))}
            </div>

            <p className="feedback-section-label">Any additional comments?</p>
            <textarea
              className="feedback-textarea"
              placeholder="Tell us what you think…"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
            />

            <div className="modal-actions">
              <button className="btn-cancel" onClick={onClose}>Cancel</button>
              <button
                className="btn-submit"
                onClick={handleSubmit}
                disabled={!rating}
              >
                Submit Feedback
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
