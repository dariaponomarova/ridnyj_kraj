import { ArrowIcon } from './Icons';

export default function StoryCard({ item, onOpen }) {
  return (
    <button type="button" className="story-card" aria-haspopup="dialog" onClick={() => onOpen(item)}>
      <span className="story-card__img">
        <img src={item.img} alt="" loading="lazy" />
      </span>
      <span className="story-card__body">
        <span className="tag">{item.type}</span>
        <span className="story-card__title">{item.name}</span>
        <span className="story-card__desc">{item.short}</span>
        <span className="story-card__foot">
          {item.place && <span className="story-card__place">{item.place}</span>}
          <span className="story-card__more">Читати <ArrowIcon /></span>
        </span>
      </span>
    </button>
  );
}
