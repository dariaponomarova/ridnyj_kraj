'use client';

import { Honeypot, useSendForm } from '@/lib/useSendForm';
import styles from '@/app/kontakty/page.module.css';

export default function ContactForm() {
  const { status, error, handleSubmit } = useSendForm('contact');
  const sending = status === 'sending';

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.formTitle}>Напишіть нам</h2>
      <Honeypot />
      <label className={styles.label}>
        Ваше ім&apos;я
        <input name="name" autoComplete="name" required maxLength={100} className="field" />
      </label>
      <label className={styles.label}>
        Пошта або телефон
        <input name="contact" required maxLength={200} className="field" />
      </label>
      <label className={styles.label}>
        Тема
        <select name="topic" className="field">
          <option>Історія чи спогади</option>
          <option>Нове місце для сайту</option>
          <option>Старі фото</option>
          <option>Інше</option>
        </select>
      </label>
      <label className={styles.label}>
        Ваша історія чи пропозиція
        <textarea name="message" required maxLength={5000} className="field" />
      </label>
      <button type="submit" className={`btn btn--teal ${styles.submit}`} disabled={sending}>
        {sending ? 'Надсилаємо…' : 'Надіслати'}
      </button>
      {status === 'done' && <p className={styles.thanks} role="status">Дякуємо! Лист надіслано, ми відповімо.</p>}
      {status === 'error' && <p className={styles.error} role="alert">{error}</p>}
    </form>
  );
}
