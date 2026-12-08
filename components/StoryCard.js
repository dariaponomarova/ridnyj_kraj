import { ArrowIcon } from './Icons';

// Картка в сітці. Уся картка є кнопкою, що відкриває розповідь.
export default function StoryCard({ item, onOpen, showPlace = true }) {
  return (
    <button type="button" className="story-card" aria-haspopup="dialog" onClick={() => onOpen(item.n)}>
      <span className="story-card__img">
        <img src={item.img} alt="" loading="lazy" />
      </span>
      <span className="story-card__body">
        <span className="tag">{item.t}</span>
        <span className="story-card__title">{item.n}</span>
        <span className="story-card__desc">{item.d}</span>
        <span className="story-card__foot">
          {showPlace && <span className="story-card__place">{item.m}</span>}
          <span className="story-card__more">Читати <ArrowIcon /></span>
        </span>
      </span>
    </button>
  );
}
