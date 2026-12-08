'use client';

import { useEffect, useRef } from 'react';
import { CloseIcon } from './Icons';

export default function StoryModal({ item, onClose }) {
  const closeBtn = useRef(null);

  useEffect(() => {
    if (!item) return;

    const lastFocused = document.activeElement;
    closeBtn.current.focus();
    document.body.classList.add('no-scroll');

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('no-scroll');
      lastFocused?.focus();
    };
  }, [item]);

  if (!item) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="story-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__img">
          <img src={item.img} alt={item.name} />
        </div>

        <div className="modal__body">
          <div className="modal__meta">
            <span className="tag">{item.type}</span>
            {item.place && <span className="modal__place">{item.place}</span>}
          </div>
          <h2 id="story-title" className="modal__title">{item.name}</h2>

          {item.text.map((p, i) => (
            <p key={i} className="modal__p">{p}</p>
          ))}

          {item.heroes && (
            <div className="hero-names">
              {item.heroes.map((name) => <span key={name}>{name}</span>)}
            </div>
          )}

          {item.quote && (
            <blockquote className="quote">
              {item.quote}
              <cite>— {item.quoteBy}</cite>
            </blockquote>
          )}
        </div>

        <button ref={closeBtn} type="button" className="modal__close" aria-label="Закрити" onClick={onClose}>
          <CloseIcon color="#1C2626" />
        </button>
      </div>
    </div>
  );
}
