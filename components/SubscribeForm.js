'use client';

import { useState } from 'react';

export default function SubscribeForm() {
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setDone(true);
    e.target.reset();
  }

  return (
    <form className="subscribe" onSubmit={handleSubmit}>
      <label>
        <span className="sr-only">Ваша пошта</span>
        <input type="email" name="email" required placeholder="Ваша пошта" className="field" />
      </label>
      <button type="submit" className="btn">Підписатися</button>
      {done && <p className="form-note" role="status">Дякуємо! Ми повідомимо про нові маршрути.</p>}
    </form>
  );
}
