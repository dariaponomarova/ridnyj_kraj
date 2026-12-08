'use client';

import { useCallback, useEffect, useState } from 'react';
import StoryCard from './StoryCard';
import StoryModal from './StoryModal';
import { CloseIcon } from './Icons';
import { sights } from '@/data/sights';

const places = ['Усі', 'Грубна', 'Сокирянщина', 'Дністер і Хотин', 'Чернівці'];

// Теми з форми на головній і типи пам'яток, які до них належать
const topics = {
  'Історія': ['Історія', "Пам'ять", 'Архітектура'],
  'Природа': ['Природа', 'Сучасне'],
  'Ремесла': ['Ремесла'],
  'Музеї': ['Музей'],
};

export default function SightsExplorer() {
  const [place, setPlace] = useState('Усі');
  const [topic, setTopic] = useState(null);
  const [selected, setSelected] = useState(null);

  // Фільтри та відкрита пам'ятка можуть прийти з адреси: /pamyatky/?misce=Грубна&tema=Історія&vidkryty=…
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const misce = params.get('misce');
    const tema = params.get('tema');
    const vidkryty = params.get('vidkryty');
    if (places.includes(misce)) setPlace(misce);
    if (topics[tema]) setTopic(tema);
    if (sights.some((s) => s.n === vidkryty)) setSelected(vidkryty);
  }, []);

  const close = useCallback(() => setSelected(null), []);

  const list = sights.filter(
    (s) => (place === 'Усі' || s.c === place) && (!topic || topics[topic].includes(s.t)),
  );
  const current = sights.find((s) => s.n === selected) || null;

  return (
    <>
      <div className="chips" role="group" aria-label="Місцевість">
        {places.map((name) => (
          <button
            key={name}
            type="button"
            className="chip"
            aria-pressed={name === place}
            onClick={() => setPlace(name)}
          >
            {name}
          </button>
        ))}
        {topic && (
          <button type="button" className="chip chip--remove" onClick={() => setTopic(null)}>
            Тема: {topic} <CloseIcon size={16} />
            <span className="sr-only">(прибрати фільтр)</span>
          </button>
        )}
      </div>

      {list.length > 0 ? (
        <div className="grid-cards">
          {list.map((item) => <StoryCard key={item.n} item={item} onOpen={setSelected} />)}
        </div>
      ) : (
        <p className="empty-note">За цими фільтрами нічого не знайшлося. Спробуйте іншу місцевість.</p>
      )}

      <StoryModal item={current} onClose={close} />
    </>
  );
}
