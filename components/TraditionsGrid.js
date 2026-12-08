'use client';

import { useCallback, useState } from 'react';
import StoryCard from './StoryCard';
import StoryModal from './StoryModal';
import { traditions } from '@/data/traditions';

export default function TraditionsGrid() {
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);
  const current = traditions.find((t) => t.n === selected) || null;

  return (
    <>
      <div className="grid-cards">
        {traditions.map((item) => (
          <StoryCard key={item.n} item={item} onOpen={setSelected} showPlace={false} />
        ))}
      </div>
      <StoryModal item={current} onClose={close} />
    </>
  );
}
