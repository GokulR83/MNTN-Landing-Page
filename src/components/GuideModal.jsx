/* eslint-disable react/prop-types */
import { useEffect } from 'react';
import './GuideModal.css';

const GuideModal = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close guide"
        >
          ×
        </button>

        <div className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          <span className="eyebrow-text">
            {item.number} · {item.lineTitle}
          </span>
        </div>

        <h3 id="modal-title" className="modal-title">
          {item.title}
        </h3>
        <p className="modal-subtitle">{item.details.subtitle}</p>

        <p className="modal-intro">{item.para}</p>

        <ul className="modal-highlights">
          {item.details.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <div className="modal-tip">
          <span className="modal-tip-label">Trail Tip</span>
          <p>{item.details.tip}</p>
        </div>
      </div>
    </div>
  );
};

export default GuideModal;
