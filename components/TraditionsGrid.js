'use client';

import { useState } from 'react';
import StoryCard from './StoryCard';
import StoryModal from './StoryModal';
import { traditions } from '@/data/traditions';

export default function TraditionsGrid() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className="grid-cards">
        {traditions.map((item) => (
          <StoryCard key={item.name} item={item} onOpen={setSelected} />
        ))}
      </div>
      <StoryModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
}
