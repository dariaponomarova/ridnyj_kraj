'use client';

import { Honeypot, useSendForm } from '@/lib/useSendForm';
import styles from '@/app/home.module.css';

export default function StoryForm() {
  const { status, error, handleSubmit } = useSendForm('story');
  const sending = status === 'sending';

  return (
    <form className={styles.storyForm} onSubmit={handleSubmit}>
      <Honeypot />
      <label className={styles.storyLabel}>
        <span className="sr-only">Ваша історія чи пропозиція</span>
        <input
          name="story"
          required
          maxLength={2000}
          placeholder="Розкажіть про своє село чи улюблене місце…"
          className={`field field--pill ${styles.storyInput}`}
        />
      </label>
      <button type="submit" className={`btn btn--dark ${styles.storyBtn}`} disabled={sending}>
        {sending ? 'Надсилаємо…' : 'Надіслати'}
      </button>
      {status === 'done' && <p className={styles.thanks} role="status">Дякуємо! Ми прочитаємо вашу історію.</p>}
      {status === 'error' && <p className={styles.error} role="alert">{error}</p>}
    </form>
  );
}
