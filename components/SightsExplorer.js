'use client';

import { useEffect, useState } from 'react';
import StoryCard from './StoryCard';
import StoryModal from './StoryModal';
import { CloseIcon } from './Icons';
import { sights } from '@/data/sights';

const areas = ['Усі', 'Грубна', 'Сокирянщина', 'Дністер і Хотин', 'Чернівці'];

const topics = {
  'Історія': ['Історія', "Пам'ять", 'Архітектура'],
  'Природа': ['Природа', 'Сучасне'],
  'Ремесла': ['Ремесла'],
  'Музеї': ['Музей'],
};

export default function SightsExplorer() {
  const [area, setArea] = useState('Усі');
  const [topic, setTopic] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const misce = params.get('misce');
    const tema = params.get('tema');
    const opened = sights.find((s) => s.name === params.get('vidkryty'));

    if (areas.includes(misce)) setArea(misce);
    if (topics[tema]) setTopic(tema);
    if (opened) setSelected(opened);
  }, []);

  const list = sights.filter((s) => {
    if (area !== 'Усі' && s.area !== area) return false;
    if (topic && !topics[topic].includes(s.type)) return false;
    return true;
  });

  return (
    <>
      <div className="chips" role="group" aria-label="Місцевість">
        {areas.map((name) => (
          <button
            key={name}
            type="button"
            className="chip"
            aria-pressed={name === area}
            onClick={() => setArea(name)}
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
          {list.map((item) => <StoryCard key={item.name} item={item} onOpen={setSelected} />)}
        </div>
      ) : (
        <p className="empty-note">За цими фільтрами нічого не знайшлося. Спробуйте іншу місцевість.</p>
      )}

      <StoryModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
}
