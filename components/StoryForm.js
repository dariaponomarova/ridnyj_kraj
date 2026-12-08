'use client';

import { useState } from 'react';
import styles from '@/app/home.module.css';

// Коротка форма «розкажіть історію» внизу головної сторінки.
export default function StoryForm() {
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setDone(true);
    e.target.reset();
  }

  return (
    <form className={styles.storyForm} onSubmit={handleSubmit}>
      <label className={styles.storyLabel}>
        <span className="sr-only">Ваша історія чи пропозиція</span>
        <input
          name="story"
          required
          placeholder="Розкажіть про своє село чи улюблене місце…"
          className={`field field--pill ${styles.storyInput}`}
        />
      </label>
      <button type="submit" className={`btn btn--dark ${styles.storyBtn}`}>Надіслати</button>
      {done && <p className={styles.thanks} role="status">Дякуємо! Ми прочитаємо вашу історію.</p>}
    </form>
  );
}
