'use client';

import { useRouter } from 'next/navigation';
import styles from '@/app/home.module.css';

// Пошук на головній: переводить на сторінку пам'яток з потрібними фільтрами.
export default function FindForm() {
  const router = useRouter();

  function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const params = new URLSearchParams();
    if (form.get('misce') !== 'Усі') params.set('misce', form.get('misce'));
    if (form.get('tema') !== 'Усе') params.set('tema', form.get('tema'));
    const query = params.toString();
    router.push(`/pamyatky/${query ? `?${query}` : ''}`);
  }

  return (
    <form className={styles.find} onSubmit={handleSubmit}>
      <label className={styles.findLabel}>
        Місцевість
        <select name="misce" className={`field ${styles.select}`} defaultValue="Усі">
          <option>Усі</option>
          <option>Грубна</option>
          <option>Сокирянщина</option>
          <option value="Дністер і Хотин">Хотин</option>
          <option>Чернівці</option>
        </select>
      </label>
      <label className={styles.findLabel}>
        Що цікавить
        <select name="tema" className={`field ${styles.select}`} defaultValue="Усе">
          <option>Усе</option>
          <option>Історія</option>
          <option>Природа</option>
          <option>Ремесла</option>
          <option>Музеї</option>
        </select>
      </label>
      <button type="submit" className={`btn btn--dark ${styles.findBtn}`}>Показати</button>
    </form>
  );
}
