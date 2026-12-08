'use client';

import { useEffect, useRef } from 'react';
import { CloseIcon } from './Icons';

// Спливне вікно з повною розповіддю про пам'ятку чи традицію.
// Закривається кнопкою, кліком по затемненню або клавішею Esc.
export default function StoryModal({ item, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!item) return undefined;
    const previous = document.activeElement;
    closeRef.current?.focus();
    document.body.classList.add('no-scroll');

    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
      previous?.focus?.();
    };
  }, [item, onClose]);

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
          <img src={item.img} alt={item.n} />
        </div>

        <div className="modal__body">
          <div className="modal__meta">
            <span className="tag">{item.t}</span>
            {item.m && <span className="modal__place">{item.m}</span>}
          </div>
          <h2 id="story-title" className="modal__title">{item.n}</h2>

          {item.p.map((text, i) => (
            <p key={i} className="modal__p">{text}</p>
          ))}

          {item.heroes && (
            <div className="hero-names">
              {item.heroes.map((name) => <span key={name}>{name}</span>)}
            </div>
          )}

          {item.quote && (
            <blockquote className="quote">
              {item.quote}
              <cite>— {item.qby}</cite>
            </blockquote>
          )}
        </div>

        <button ref={closeRef} type="button" className="modal__close" aria-label="Закрити" onClick={onClose}>
          <CloseIcon color="#1C2626" />
        </button>
      </div>
    </div>
  );
}
