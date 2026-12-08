'use client';

import { useState } from 'react';
import styles from '@/app/kontakty/page.module.css';

// Форма зворотного зв'язку. Сайт статичний, тому лист збирається
// і відкривається в поштовій програмі відвідувача.
export default function ContactForm({ email }) {
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const subject = `Рідний край: ${form.get('topic')}`;
    const body = `${form.get('message')}\n\n${form.get('name')}, ${form.get('contact')}`;
    if (email.includes('@')) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    setDone(true);
    e.target.reset();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.formTitle}>Напишіть нам</h2>
      <label className={styles.label}>
        Ваше ім&apos;я
        <input name="name" autoComplete="name" required className="field" />
      </label>
      <label className={styles.label}>
        Пошта або телефон
        <input name="contact" required className="field" />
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
        <textarea name="message" required className="field" />
      </label>
      <button type="submit" className={`btn btn--teal ${styles.submit}`}>Надіслати</button>
      {done && <p className={styles.thanks} role="status">Дякуємо! Ми отримаємо ваш лист і відповімо.</p>}
    </form>
  );
}
