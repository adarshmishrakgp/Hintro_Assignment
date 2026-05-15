export default function LogoutModal({ onCancel, onConfirm }) {
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="logout-modal" role="dialog" aria-modal="true" aria-labelledby="logout-title">
        <h2 id="logout-title">Leaving already?</h2>
        <hr className="logout-divider" />
        <p className="logout-body">
          You can log back in anytime to continue your meetings with Hintro.
        </p>
        <div className="logout-actions">
          <button className="logout-btn-cancel" onClick={onCancel}>Cancel</button>
          <button className="logout-btn-confirm" onClick={onConfirm}>Log out</button>
        </div>
      </div>
    </div>
  );
}
