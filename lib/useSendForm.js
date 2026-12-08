'use client';

import { useState } from 'react';

export function useSendForm(type) {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus('sending');
    setError('');

    let result = {};
    try {
      const res = await fetch('/api/send/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, ...data }),
      });
      result = await res.json();
    } catch {}

    if (result.ok) {
      setStatus('done');
      form.reset();
    } else {
      setStatus('error');
      setError(result.error || 'Не вдалося надіслати. Спробуйте ще раз пізніше.');
    }
  }

  return { status, error, handleSubmit };
}

export function Honeypot() {
  return (
    <input
      type="text"
      name="website"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      style={{ position: 'absolute', left: '-9999px' }}
    />
  );
}
